# Collection Usage Analysis (`NEOHOMEPAGE` Codebase)

> **Source:** Static scan of `NEOHOMEPAGE/app`, `NEOHOMEPAGE/lib`, and `NEOHOMEPAGE/scripts` cross-referenced with `neo-db-5oct`.

---

## 1. Usage by Product Domain

| Domain | Collections Actively Read/Written in `NEOHOMEPAGE` | Key Entrypoints in Codebase |
| :--- | :--- | :--- |
| **Catalog & Projects** | `newprojects` (194 files), `areas` (21), `cities` (3), `seodatageolocations` (1), `area_insights_cache` (1) | `app/api/admin/projects/mongo-projects-store.ts`, `app/api/admin/areas/mongo-areas-store.ts`, `lib/area-insights-cache-store.ts` |
| **Public Search & PDPs** | `searchprojectinfos` (65 files), `search_listings_catalog` (20), `search_pdp_inventory_catalog` (18), `search_projects_catalog` (17), `searchmainprojects` (11), `searchprojects` (7), `search_state_pagination` (6), `search_catalog_meta` (4), `search_qmi_freshness` (1) | `lib/search-read-model.ts`, `lib/search-catalog-read.ts`, `lib/pdp-inventory-catalog.ts`, `lib/ncp-canonical-slug.ts` |
| **Users, Auth & SSO** | `users` (206 files), `neo2_sessions` (2), `email_verification_tokens` (1), `password_reset_tokens` (2), `legalTermsDocuments` (5), `legalTermsHistory` (1), `agentstcs` (6), `builderstcs` (5) | `app/api/auth/*`, `lib/auth/*`, `lib/sso/*`, `lib/admin/terms-compliance.ts` |
| **Brokerages** | `brokerages`, `brokerage_memberships`, `brokerage_activity_events` (contracts only in `NEOHOMEPAGE`; not yet in `neo-db-5oct`) | `lib/brokerage/brokerage-store.ts`, `lib/brokerage/brokerage-types.ts` |
| **Leads, CRM & Saved Data** | `contactus` (15 files), `agentcrm` (14), `downloadavailabilities` (14), `savedsearches` (8), `agentEmbedVisitors` (7), `agentnotifications` (5), `projectnewsletters` (2), `communicationhubthreads` (2), `whatsappcontacts` (1), `propertyfollowsubscriptions` (1), `embedAuthCodes` (1) | `app/api/public/project-contact/*`, `app/api/agent/*`, `app/api/saved-searches/*`, `app/api/admin/communications/*` |
| **Billing, Zoho & Coupons** | `coupons` (54), `usersubscriptions` (43), `redeem_codes` (31), `transactions` (17), `redeem_usages` (16), `usagecoupons` (10), `subscriptions` (9), `agentplanentitlementoverrides` (6), `buildertransactions` (3), `agent_billing_invoices` (3), `adminsubscriptions` (2), `builder_project_billing` (2), `buildersettings` (2), `webhook_events` (2), `webhooks` (19 refs — mostly legacy/Zoho routing), `zoho_pending_subscriptions` (1), `packagepricings` (1), `defaultprices` (1) | `lib/zoho/*`, `lib/agent/*`, `app/api/webhooks/*`, `app/api/admin/payment-hub/*` |
| **Scrapers & XML Feeds** | `buildersxmls` (12), `buildertemplates` (14), `usersxmls` (7), `agentsxmls` (4), `agentbrokerimports` (3), `buildertemplateprojectgroups` (1), `agent_service_area_template_caches` (1) | `lib/drhorton/runner.ts`, `lib/builder-xml/*`, `lib/broker-roster-xml/*` |
| **Monetization, Ads & Iframes** | `iframewhitelists` (9), `ad_placements` (1), `featured_config` (1), `featured_slots` (1), `monetization_events` (1), `iframelanguagepreferences` (1), `iframepromocodes` (1), `carousellogos` (1), `youtubelogos` (1), `videotutorials` (1) | `lib/ads/*`, `lib/featured/*`, `lib/iframe/*`, `lib/dashboard/admin/admin-menu-registry.ts` |
| **Analytics** | `analytics_events` (64), `newprojectviews` (25), `iframeprojectanalytics` (25), `iframesearchanalytics` (8), `projectviews` (5), `iframeprojectanalyticstimeperiods` (2), `projectsearchanalytics` (1), `search_events` (1), `search_ai_parse_events` (1) | `lib/analytics/analytics-events-store.ts`, `lib/analytics/project-scope.server.ts`, `lib/analytics/traffic-categories.ts` |

---

## 2. Critical Code-to-DB Observations

1. **`newprojects` + `users` account for 400+ file references combined** — every admin, scraper, and public PDP module depends on them.
2. **Legacy `searchprojectinfos` (65 files) & `search_projects_catalog` / `search_listings_catalog` (37 files)** exist solely because MongoDB lacked a dedicated search engine. In v2, **all 9 search-cache collections move to Elasticsearch**.
3. **`scraper` (`lib/drhorton/runner.ts`)** currently reads `users` (to find builder ObjectIds) + `newprojects` (including `neo_admin_payload.homeDesigns[]`) and writes back into `newprojects` + `searchprojectinfos` + `search_projects_catalog`. In v2, it will cleanly update `projects` + `home_designs` and emit an **`outbox_events`** record for BullMQ → Elasticsearch!
4. **Dangling / Legacy References:** `cookies` (2 files), `defaultlanguages` (1 file), `webhooks` (Authorize.Net legacy), and `userprofilepayments` are no longer actively written in NEO-2 (stopped June 2026 in `neo-db-5oct`).
