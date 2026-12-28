# Existing NEO-2 Architecture Analysis

> **Scope:** Empirical analysis of the existing NEO-2 codebase (`NEOHOMEPAGE`) and live database backup (`neo-db-5oct`, 102 collections, read-only audit).  
> **Goal:** Trace how data actually flows today across admin, scrapers, public website, and MongoDB—identifying technical debt that the v2 redesign resolves.

---

## 1. High-Level Current State (`NEOHOMEPAGE`)

Today, NEO-2 operates as a **single monolithic Next.js App Router application** (`NEOHOMEPAGE`) that mixes:
1. **Public Consumer Portal:** Homepage, Search & Map (`/search`), AI natural-language search (`/api/listing-assistant`), Project/Floor-Plan/Listing PDPs (`/new-construction-phase/[slug]`, `/project/[slug]`, `/floor-plan/[slug]`, `/listing/[id]`), Compare & PDF brochures, Geo-Silo SEO pages (`/[state]/...`), Agent/NHC landing pages, and Embed Iframes (`/i/...`).
2. **Admin & Partner Control Plane:** Super-Admin, Builder, Project Manager (PM), Broker, Agent, and NHC dashboards under `/dashboard` and `/api/admin/*`, `/api/builder/*`, `/api/broker/*`, `/api/agent/*`.
3. **Ingestion & Sync Pipelines:** D.R. Horton BDX XML scraper ingest (`lib/drhorton/*`), generic builder XML feeds (`lib/builder-xml/*`), broker roster XML imports (`lib/broker-roster-xml/*`), and Zoho Billing / CRM / Desk webhooks (`/api/zoho/*`, `/api/webhooks/*`).
4. **Search Read-Model Materialization in MongoDB:** Because MongoDB queries across nested `newprojects` documents were too slow for public search, NEO-2 introduced Mongo-hosted catalog tables (`search_projects_catalog`, `search_listings_catalog`, `search_pdp_inventory_catalog`) alongside legacy NEO-1 denormalized tables (`searchprojectinfos`, `searchprojects`, `searchmainprojects`).

---

## 2. Actual Data Lifecycle in Existing NEO-2

### A. Catalog Lifecycle (Creation → Update → Scraping → Publication → Public Display)
1. **Creation & Admin Edits (`app/api/admin/projects/mongo-projects-store.ts`):**
   - Projects live in `newprojects` (**9,125 total docs**, **7,023 non-deleted**, **3,311 `isProjectVisiable: true`**).
   - **Dual-Layer Storage Problem:** Legacy NEO-1 fields sit at the root (`homedesign[]`, `level2Buildings[]`, `level2Residences[]`, `zone[]`, `isProjectVisiable`, `slugTitle`), while NEO-2 admin edits write into a nested JSON blob **`neo_admin_payload`** (`5,735` projects have it), duplicating fields like `homeDesigns[]`, `collections[]`, `projectPhases[]`, `visibleOnSite`, `status`, `slugTitle`, `builderName`, and `changeHistory[]`.
   - On every read (`mongoDocToAdminProject`), complex merge code reconciles root fields with `neo_admin_payload` (`ADMIN_PROJECT_JSON_MERGE_KEYS`, legacy sentinels, rich-text locale overrides).
2. **Scraper & XML Ingestion (`lib/drhorton/runner.ts`, `lib/builder-xml/*`):**
   - **D.R. Horton v3 Pipeline:** DigitalOcean VPS Playwright crawler → Nginx Basic-Auth BDX XML/JSON drop-box → `runner.ts` (`resolveHortonBuilderIds` → `loadHortonProjects` → `guards.ts` feed degradation protection → `matcher.ts` → `allowlist.ts` → `write-executor.ts`).
   - **Side-effect Sync Burden:** Because NEO-2 has no event outbox or queue worker, every scraper or admin write must synchronously call companion sync functions (`syncSearchProjectInfosFromAdminHomeDesigns`, `refreshSearchCatalogForProject`, `clearPdpInventoryMemoryCaches`, `invalidateSearchResponseCaches`).
3. **Publication & Visibility:**
   - Visibility requires checking **both** `digitalDelete !== true`, `isProjectVisiable === true` (legacy typo), and `neo_admin_payload.visibleOnSite !== false`.
   - URL resolution (`lib/ncp-canonical-slug.ts`) still performs up to 4 concurrent regex scans on `newprojects.slugTitle` / `title` when an incoming slug does not match exactly.
4. **Public Display:**
   - Public `/search` and PDPs read from **two competing MongoDB read layers**:
     - Legacy NEO-1 collections: `searchprojectinfos` (80,223 docs), `searchprojects` (12,946 docs), `searchmainprojects` (7,904 docs).
     - NEO-2 catalog collections: `search_projects_catalog` (7,031 docs), `search_listings_catalog` (38,287 docs), `search_pdp_inventory_catalog` (6,045 docs), `search_catalog_meta`, `search_state_pagination`.

### B. User, Auth, Brokerage & MLS SSO Lifecycle
- All user types live in `users` (**31,013 total docs**, **30,732 active**) with **149 top-level keys**:
  - Role is fragmented across `userType` (`1, 2, 3, 5`), `adminType` (`1..5, null`), `role` (`agent, homebuyer, 3`), and `role_type` (`agent, client, project_manager`).
  - MLS SSO (ORRA, Miami Realtors, Stellar) stamped **25+ flat root keys** (`orraSub`, `orraIat`, `orraExp`, `hasLoggedInAsMiami`, `hasLoggedInAsO`, `hasLoggedInAsU`) onto nearly every user doc alongside `users.settings.sso`.
  - **Brokerages Gap:** `lib/brokerage/brokerage-types.ts` defines `brokerages`, `brokerage_memberships`, and `brokerage_activity_events`, which currently run in-memory/contract mode and do **not** exist in `neo-db-5oct` yet.

### C. Leads, Billing & Analytics Lifecycle
- **Leads & Inquiries:** Split across `contactus` (1,714 docs — mixes Contact Us tickets, Project leads, and Agent/Iframe leads), `whatsappcontacts` (7,891 docs), `downloadavailabilities` (1,817 docs), `projectnewsletters` (2,321 docs), `agentEmbedVisitors` (116 docs), and `agentcrm` (109 docs containing 134 leads & 70 clients).
- **Billing & Subscriptions:** Transitioned from Authorize.Net (`userprofilepayments`, `webhooks`, `carts`) to **Zoho Billing** (`zoho_pending_subscriptions`, `webhook_events`, `redeem_codes`, `redeem_usages`, `agentplanentitlementoverrides`), while still carrying 41,949 `usersubscriptions`, 8,649 `adminsubscriptions`, 61,191 `transactions`, and 43,191 `usagecoupons`.
- **Analytics Fragmentation:** Analytics Hub (`SCRAPPER.md` Layer 1) must reconcile NEO-2's unified `analytics_events` (482,675 docs) against legacy `newprojectviews` (1,370,475 docs), `projectviews` (8,395 docs), `projectsearchanalytics` (275,173 docs), `search_events` (66,952 docs), `iframeprojectanalytics` (32,251 docs), `iframeprojectanalyticstimeperiods` (29,601 docs), `iframesearchanalytics` (60,532 docs), and `search_monetization_events` (89,685 docs).

---

## 3. Core Architectural Pain Points Solved by v2

1. **Eliminating `neo_admin_payload` Dual-Layer Complexity:** Flatten canonical project/phase/collection fields into `projects` and normalize floor plans + units into `home_designs`.
2. **Moving Search Read Models Out of MongoDB:** Retire all 9 MongoDB search-cache collections (`searchprojectinfos`, `search_projects_catalog`, etc.) in favor of **Outbox Events → BullMQ → Elasticsearch**.
3. **Fixing Schema Bloat & Typos:** Replace 30+ feature booleans, 24 flat locale strings, 25 SSO root columns, and `isProjectVisiable` / `outdoorLingingRoom` typos with clean typed structures.
4. **Cleaning Backup & Dead Collections:** Exclude 7 backup snapshots (`newprojects_backup_*`, `users_30may2024`, `searchprojectinfos_backup_*`), stray test collections (`collectionName`), and retired NEO-1 tables (`carts`, `assistances`, `dbbackups`, `userprofilepayments`).
