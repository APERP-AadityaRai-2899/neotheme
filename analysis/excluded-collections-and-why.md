# Collections Excluded from New MongoDB & Why

> **Source Audit:** All `102` collections in `neo-db-5oct` cross-referenced against `NEOHOMEPAGE` (`app/`, `lib/`, `scripts/`) and `NEO-V2-ARCHITECTURE.pdf`.  
> **Result:** **41 collections** from `neo-db-5oct` will **NOT** be created or used in the new MongoDB database. The remaining **61 existing collections** keep their **exact original collection names**, alongside 6 v2 / code-first collections (`home_designs`, `brokerages`, `brokerage_memberships`, `brokerage_activity_events`, `builder_enterprise_invoices`, and `outbox_events`) (**67 collections total**).

---

## 1. Ad-Hoc Backup & Stray Collections (8 Collections — Do Not Use)

| Collection in `neo-db-5oct` | Docs | Why We Will NOT Use It |
| :--- | ---: | :--- |
| `newprojects_backup_20260702` | 9,052 | One-off July 2026 manual backup snapshot; never queried by code. |
| `newprojects_backup_202607022130` | 9,057 | One-off July 2026 manual backup snapshot. |
| `newprojects_backup_202607102218` | 9,060 | One-off July 2026 manual backup snapshot. |
| `newprojects_backup_202607102221` | 9,065 | One-off July 2026 manual backup snapshot. |
| `newprojects_backup_pre_neo1_merge_202608092204` | 9,063 | Pre-merge August 2026 backup snapshot. |
| `searchprojectinfos_backup_pre_neo1_merge_202608092210` | 77,457 | Pre-merge August 2026 backup of legacy search cache. |
| `users_30may2024` | 11,765 | Point-in-time 2024 backup of `users`. |
| `collectionName` | 1 | Stray test document (`title: "Bonita Spings duplicate"`). |

---

## 2. Search Read-Model Collections Replaced by Elasticsearch (9 Collections)

Per `NEO-V2-ARCHITECTURE.pdf`, **`neo-web` reads catalog, search, map, and PDP data exclusively from Elasticsearch + Redis—never from MongoDB**. These 9 denormalized read-model collections (~152,772 docs) were MongoDB workarounds and will **NOT** exist in the new MongoDB:

| Collection in `neo-db-5oct` | Docs | Replaced By in v2 |
| :--- | ---: | :--- |
| `searchprojectinfos` | 80,223 | Elasticsearch (`es_listings` / `es_projects`) projected via Outbox → BullMQ |
| `search_listings_catalog` | 38,287 | Elasticsearch (`es_listings`) |
| `searchprojects` | 12,946 | Elasticsearch (`es_projects`) |
| `searchmainprojects` | 7,904 | Elasticsearch (`es_projects`) |
| `search_projects_catalog` | 7,031 | Elasticsearch (`es_projects`) |
| `search_pdp_inventory_catalog` | 6,045 | Elasticsearch (`es_projects` / `es_listings`) + Redis hot cache |
| `search_state_pagination` | 2 | Elasticsearch `count` / `search` aggregations + Redis cache |
| `search_catalog_meta` | 1 | Elasticsearch index metadata / BullMQ sync telemetry |
| `search_qmi_freshness` | 1 | Standalone Cron Worker + Elasticsearch freshness checks |

---

## 3. Ephemeral Cache Collections Replaced by Redis (2 Collections)

Per `NEO-V2-ARCHITECTURE.pdf`, regenerable TTL caches belong in **Redis**, not MongoDB:

| Collection in `neo-db-5oct` | Docs | Replaced By in v2 |
| :--- | ---: | :--- |
| `area_insights_cache` | 8,525 | Redis keyspace (`area_insights:{lat}:{lng}`) with TTL |
| `agent_service_area_template_caches` | 350 | Redis keyspace (`service_area:{templateKey}`) invalidated by BullMQ ES/Catalog worker |

---

## 4. Fragmented Legacy Analytics Replaced by `analytics_events` (9 Collections)

NEO-2 already unified telemetry into **`analytics_events`** (`482,675` docs, `64` file refs in `NEOHOMEPAGE`). Retaining 9 separate legacy view/search/iframe analytics collections causes double-counting and multi-collection query overhead:

| Collection in `neo-db-5oct` | Docs | Last Write | Why Excluded |
| :--- | ---: | :--- | :--- |
| `newprojectviews` | 1,370,475 | 2026-11-18 | Legacy NEO-1 view counter dual-written alongside `analytics_events` (`page.view`). |
| `projectviews` | 8,395 | 2026-06-28 | Legacy NEO-1 aggregate project view counter; stopped June 2026. |
| `projectsearchanalytics` | 275,173 | 2026-11-18 | Replaced by `analytics_events` (`event_type: "search.executed"`). |
| `search_events` | 66,952 | 2026-11-18 | Duplicate search telemetry table mirroring `projectsearchanalytics` / `analytics_events`. |
| `search_ai_parse_events` | 3,629 | 2026-11-18 | AI search parse telemetry; folded into `analytics_events` (`event_type: "search.ai_parse"`). |
| `iframeprojectanalytics` | 32,251 | 2026-08-11 | Replaced by `analytics_events` (`source: "iframe"`). |
| `iframeprojectanalyticstimeperiods` | 29,601 | 2026-08-11 | Legacy time-bucket rollup of `iframeprojectanalytics`. |
| `iframesearchanalytics` | 60,532 | 2026-10-05 | Replaced by `analytics_events` (`event_type: "search.executed"`, `source: "iframe"`). |
| `search_monetization_events` | 89,685 | 2026-06-25 | Stopped June 2026; superseded by `monetization_events` & `analytics_events`. |

---

## 5. Retired, Dead & Superseded NEO-1 Collections (13 Collections)

| Collection in `neo-db-5oct` | Docs | Last Write | Why We Will NOT Use It |
| :--- | ---: | :--- | :--- |
| `projectupdatedetails` | 6,670 | 2026-06-24 | Legacy NEO-1 update log with **0 references** in `NEOHOMEPAGE`; replaced by `newprojects.changeHistory[]` + `outbox_events`. |
| `carts` | 1,352 | 2026-06-26 | Legacy Authorize.Net checkout cart; Zoho Checkout replaced it. |
| `userprofilepayments` | 60 | 2026-06-24 | Legacy Authorize.Net CIM payment profile tokens (`customerProfileId`). |
| `billingaddresses` | 8 | 2025-06-04 | Unused legacy Authorize.Net billing address table. |
| `webhooks` | 46 | Authorize.Net | Old Authorize.Net webhooks (`net.authorize.*`); Zoho uses `webhook_events`. |
| `assistances` | 7 | 2025-10-23 | Legacy NEO-1 support tickets; replaced by Zoho Desk + `contactus`. |
| `dbbackups` | 517 | Legacy | Old `mongodump` filename log from NEO-1 server cron. |
| `cookies` | 12,400 | 2026-06-28 | Legacy IP cookie consent logger; stopped June 2026. |
| `defaultlanguages` | 1,917 | 2026-06-26 | Legacy userAgent language logger; stopped June 2026. |
| `specialofferproperties` | 0 | Empty | Empty NEO-1 denormalized table; replaced by Elasticsearch queries on `home_designs`. |
| `sponsorbanners` | 0 | Empty | Empty NEO-1 banner table; replaced by `ad_placements` / `search_monetization_ads`. |
| `renewalpremiumsubscriptions` | 0 | Empty | Unused NEO-1 renewal queue; replaced by BullMQ Cron Worker + `adminsubscriptions`. |
| `renewalpremiumsubscriptionreminders` | 0 | Empty | Unused NEO-1 reminder queue; replaced by BullMQ Cron Worker. |
