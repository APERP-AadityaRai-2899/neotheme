# Existing Collections Inventory (`neo-db-5oct`)

> **Source:** Read-only inspection of `mongodb://127.0.0.1:27017/neo-db-5oct` (102 collections total) cross-referenced against `NEOHOMEPAGE` codebase.  
> **Note:** No production credentials or PII values are included. Counts reflect `estimatedDocumentCount()` / `countDocuments()` as of inspection.

---

## 1. Summary Breakdown (102 Collections)

| Classification | Count | Disposition in v2 |
| :--- | :---: | :--- |
| **Active Core & Operational Collections** | 61 | Retain with **exact original collection names** (+ `home_designs` extracted from `newprojects`, `brokerages`, `brokerage_memberships`, `brokerage_activity_events`, `builder_enterprise_invoices`, and `outbox_events` = **67 collections**) |
| **MongoDB Search/Cache Read Models** | 11 | **Exclude from MongoDB** — 9 replaced by Elasticsearch + 2 moved to Redis (Phase 3) |
| **Legacy Analytics Collections** | 9 | **Exclude from MongoDB** — consolidated into unified `analytics_events` (61 active retained collections include `analytics_events`) |
| **Backup & Stray Collections** | 8 | **Drop / Do not migrate** (`*_backup_*`, `users_30may2024`, `collectionName`) |
| **Retired / Empty / Obsolete NEO-1 Collections** | 13 | **Drop / Do not migrate** (`projectupdatedetails`, `carts`, `assistances`, `dbbackups`, `specialofferproperties`, etc.) |

---

## 2. Full Collection Inventory

### A. Catalog, Geo & SEO
| Collection | Docs | Indexes | Active in NEO-2? | Notes & Actual Structure |
| :--- | ---: | ---: | :---: | :--- |
| `newprojects` | 9,125 | 37 | Yes (194 files) | Master projects (`7,023` non-deleted, `3,311` visible). Mixes NEO-1 root fields (`homedesign[]`, `level2Residences[]`, `level2Buildings[]`, `zone[]`) with NEO-2 `neo_admin_payload` (`5,735` docs). |
| `areas` | 11 | 1 | Yes (21 files) | Service area county groups (`title`, `price`, `homes`, `locations[]`, `visibleToAgents`, `counter`, `picture`). |
| `cities` | 19 | 1 | Yes (3 files) | City editorial hubs (`title`, `state`, `descriptionEN..DE`, `images[]`, `digitalDelete`). Missing slug & coordinates. |
| `seodatageolocations` | 3,542 | 1 | Yes (1 file) | SEO geo landing coordinates (`cityOrState`, `zipCode`, `address`, `lat`, `lng`, `distance`, `propertyType`). |
| `seocategorylocalitycities` | 15 | 1 | Legacy SEO | Category + locality descriptions (`type`, `categoryType`, `state`, `title`, `descriptionEN..DE`, `image`). |
| `area_insights_cache` | 8,525 | 1 | Yes (1 file) | Cached Google Places/Schools insights (`_id` key, `payload`, `fetchedAt`, `expiresAt`). |
| `projectupdatedetails` | 6,670 | 2 | Legacy log | Tracks price/availability changes per project (`projectId`, `homedesign[]`, `building[]`, `residence[]`, `availablityChanged[]`). |
| `specialofferproperties` | 0 | 1 | No | Empty NEO-1 collection. |

### B. Users, Auth & Legal
| Collection | Docs | Indexes | Active in NEO-2? | Notes & Actual Structure |
| :--- | ---: | ---: | :---: | :--- |
| `users` | 31,013 | 14 | Yes (206 files) | All user roles (`30,732` active). 149 top-level keys including 25+ ORRA/Miami SSO columns + `settings` subdocument (`agentProfile`, `neoIframeLanding`, `sso`). |
| `email_verification_tokens` | 390 | 1 | Yes (1 file) | `email`, `userId`, `tokenHash`, `used`, `usedAt`, `expiresAt`. |
| `password_reset_tokens` | 13 | 1 | Yes (2 files) | `email`, `userId`, `tokenHash`, `used`, `expiresAt`. |
| `neo2_sessions` | 6* | 2 | Yes (2 files) | Ephemeral NEO-2 auth sessions (`estimatedDocumentCount` = 6, active = 0 via TTL). |
| `embedAuthCodes` | 114 | 1 | Yes (1 file) | OTP codes for embed/landing visitors (`surfaceKey`, `agentId`, `email`, `codeHash`, `expiresAt`). |
| `legalTermsDocuments` | 3 | 1 | Yes (5 files) | Active ToS documents by `role`, `version`, `htmlContent`, `publishedAt`. |
| `legalTermsHistory` | 5 | 1 | Yes (1 file) | Historical ToS versions. |
| `agentstcs` | 1 | 1 | Yes (6 files) | Legacy localized Agent T&Cs (`descriptionEN..ZH`). |
| `builderstcs` | 1 | 1 | Yes (5 files) | Legacy localized Builder T&Cs (`descriptionEN..ZH`, `version`). |

### C. Leads, CRM, Notifications & Saved Searches
| Collection | Docs | Indexes | Active in NEO-2? | Notes & Actual Structure |
| :--- | ---: | ---: | :---: | :--- |
| `contactus` | 1,714 | 1 | Yes (15 files) | Overloaded: stores Contact Us forms, Project inquiries, Agent/Iframe leads, Zoho Desk ticket refs (`deskTicketId`). |
| `whatsappcontacts` | 7,891 | 1 | Yes (1 file) | Project WhatsApp / inquiry leads (`firstName`, `lastName`, `dnum`, `cnum`, `pnum`, `isLennarProject`). |
| `downloadavailabilities` | 1,817 | 1 | Yes (14 files) | Brochure / floorplan availability download leads (`projectId`, `builderId`, `agentId`, `isIframe`, `isLanding`). |
| `projectnewsletters` | 2,321 | 1 | Yes (2 files) | Project newsletter subscriber leads. |
| `agentcrm` | 109 | 7 | Yes (14 files) | Per-agent CRM arrays (`agentId`, `email`, `leads[]` [134 total], `clients[]` [70 total]). |
| `agentnotifications` | 23,228 | 5 | Yes (5 files) | Agent activity bell notifications (`agentId`, `category`, `activityType`, `title`, `href`, `readAt`, `sourceEventId`). |
| `communicationhubthreads` | 1 | 1 | Yes (2 files) | Unified admin/agent/builder/PM/NHC messaging threads (`channel`, `meta.messages[]`). |
| `savedsearches` | 133 | 2 | Yes (8 files) | Buyer/agent saved search filters (`userId`, `agentId`, `filters`, `url`, `notify`, `openCount`). |
| `agentEmbedVisitors` | 116 | 1 | Yes (7 files) | Verified embed/landing visitors (`agentId`, `crmLeadId`, `savedSearches[]`, `savedListingIds[]`). |
| `propertyfollowsubscriptions` | 0 | 1 | Yes (1 file) | Empty; `users.projectFollow[]` currently holds 715 users' followed projects. |
| `assistances` | 7 | 1 | No | Legacy NEO-1 support tickets (last write Oct 2025). |

### D. Billing, Subscriptions, Zoho & Coupons
| Collection | Docs | Indexes | Active in NEO-2? | Notes & Actual Structure |
| :--- | ---: | ---: | :---: | :--- |
| `usersubscriptions` | 41,949 | 3 | Yes (43 files) | Agent iframe/landing subscriptions (`user`, `price`, `months`, `status`, `domain`, `landingUniqueCode`, `use_old_iframe`). |
| `adminsubscriptions` | 8,649 | 2 | Yes (2 files) | Project-level Premium/Pro subscriptions (`project`, `user`, `subscriptionType`, `subscriptionStatus`, `startDate`, `endDate`). |
| `transactions` | 61,191 | 4 | Yes (17 files) | Agent payment transactions (`user`, `transactionId`, `zohoInvoiceId`, `finalPrice`, `couponCode`, `status`). |
| `buildertransactions` | 18 | 4 | Yes (3 files) | Builder project subscription transactions (`project`, `user`, `invoiceNumber`, `planType`, `price`). |
| `builder_project_billing` | 0 | 4 | Yes (2 files) | New NEO-2 builder project billing table (empty in Oct backup). |
| `agent_billing_invoices` | 0 | 3 | Yes (3 files) | New NEO-2 Zoho invoice mirror table (empty in Oct backup). |
| `zoho_pending_subscriptions` | 16 | 1 | Yes (1 file) | Unmatched Zoho checkout webhooks awaiting user signup (`email`, `agent_plan_id`, `billing`). |
| `subscriptions` | 3 | 1 | Yes (9 files) | Agent plan definitions (`name`, `price`, `months`). |
| `packagepricings` | 4 | 1 | Yes (1 file) | Package discount tiers (`title`, `discount`, `status`). |
| `defaultprices` | 2 | 1 | Yes (1 file) | Default pricing config (`price`, `type`). |
| `buildersettings` | 1 | 1 | Yes (2 files) | Global builder plan/special-offer/free-tier limits. |
| `agentplanentitlementoverrides` | 1 | 1 | Yes (6 files) | Plan catalog & entitlement overrides (`key`, `overrides`, `planCatalog`). |
| `coupons` | 161 | 1 | Yes (54 files) | Discount & partnership coupons (`code`, `type`, `discount`, `months`, `ssoAssociation`, `brokerFeed`). |
| `usagecoupons` | 43,191 | 2 | Yes (10 files) | Join log of `user` ↔ `coupon`. |
| `redeem_codes` | 2 | 3 | Yes (31 files) | NEO-2 partnership/brokerage redeem codes (`code`, `planId`, `addons`, `perks`, `isPartnership`). |
| `redeem_usages` | 522 | 5 | Yes (16 files) | Redemption audit log (`email`, `code`, `planBefore`, `planAfter`, `benefitExpiresAt`). |
| `webhook_events` | 141 | 1 | Yes (2 files) | Zoho webhook idempotency log (`id`, `created_at`). |
| `webhooks` | 46 | 1 | Legacy | Old Authorize.Net webhook logs (`eventType: net.authorize.*`). |
| `billingaddresses` | 8 | 1 | No | Legacy NEO-1 billing addresses (last write June 2025). |
| `userprofilepayments` | 60 | 1 | No | Legacy Authorize.Net CIM tokens (stopped June 2026). |
| `carts` | 1,352 | 1 | No | Legacy NEO-1 checkout carts (stopped June 2026). |
| `renewalpremiumsubscriptions` | 0 | 1 | No | Empty NEO-1 collection. |
| `renewalpremiumsubscriptionreminders` | 0 | 1 | No | Empty NEO-1 collection. |

### E. XML Feeds, Scraper, Templates & Monetization
| Collection | Docs | Indexes | Active in NEO-2? | Notes & Actual Structure |
| :--- | ---: | ---: | :---: | :--- |
| `buildersxmls` | 4,951 | 1 | Yes (12 files) | Builder XML feed import runs (`builderId`, `builderName`, `state`, `xmlLink`, `project[]`, `status`). |
| `agentsxmls` | 2,171 | 1 | Yes (4 files) | Agent group XML roster imports (`agentGroup`, `xmlLink`, `user`, `status`). |
| `usersxmls` | 32,425 | 1 | Yes (7 files) | Per-agent rows parsed from broker XML feeds (`user`, `group`, `email`, `xmlLink`). |
| `agentbrokerimports` | 4 | 1 | Yes (3 files) | Broker roster CSV/API import jobs (`importConfig`, `importedAgents[]`, `couponId`). |
| `aperp_community_collector` | 45 | 5 | Scraper | Scraper community snapshots (`communityId`, `builderName`, `mongoProjectId`, `priceLow/High`, `floorPlansCount`). |
| `buildertemplates` | 15 | 3 | Yes (14 files) | NHC/Builder landing templates (`name`, `colors`, `logo`, `banner`, `visibleProjectIds[]`, `defaultAreaSlug`). |
| `buildertemplateprojectgroups` | 3 | 1 | Yes (1 file) | Named project groups for builder templates (`name`, `projectIds[]`). |
| `agent_service_area_template_caches` | 350 | 3 | Yes (1 file) | Precomputed service-area entitlement caches (`templateKey`, `projectIds[]`, `pins`). |
| `ad_placements` | 1 | 1 | Yes (1 file) | Platform ad banner placement. |
| `featured_config` | 1 | 1 | Yes (1 file) | Max featured slots config (`maxFeaturedCommunities/Plans/QMI`). |
| `featured_slots` | 1 | 1 | Yes (1 file) | Featured community/plan campaigns (`projectId`, `homeDesignId`, `counties[]`, `state`, `fromDate`, `toDate`). |
| `search_monetization_ads` | 2 | 1 | Admin UI | Search ad creatives (`title`, `creativeUrl`, `clickUrl`, `target`, `status`). |
| `search_monetization_featured` | 2 | 1 | Admin UI | Search featured placements (`kind`, `projectId`, `homeDesignId`, `counties[]`). |
| `monetization_events` | 0 | 1 | Yes (1 file) | Empty monetization event log. |
| `sponsorbanners` | 0 | 1 | No | Empty NEO-1 sponsor banner collection. |

### F. Iframes, CMS Media & Miscellaneous
| Collection | Docs | Indexes | Active in NEO-2? | Notes & Actual Structure |
| :--- | ---: | ---: | :---: | :--- |
| `iframewhitelists` | 9 | 1 | Yes (9 files) | Allowed iframe embed domains (`domain`, `agent_id`). |
| `iframelanguagepreferences` | 1 | 1 | Yes (1 file) | Agent iframe auto-detect / default language. |
| `iframepromocodes` | 1 | 1 | Yes (1 file) | Iframe promo codes (`code`, `duration_days`, `max_uses`). |
| `carousellogos` | 109 | 1 | Yes (1 file) | Homepage partner/builder carousel logos (`url`, `image`, `order`). |
| `youtubelogos` | 23 | 1 | Yes (1 file) | Video showcase items (`url`, `image`, `title`, `order`). |
| `videotutorials` | 4 | 1 | Yes (1 file) | Dashboard video tutorials (`title`, `url`, `category`, `audience`). |
| `cookies` | 12,400 | 1 | Yes (2 files) | Legacy cookie consent logs (stopped June 2026). |
| `defaultlanguages` | 1,917 | 1 | Yes (1 file) | Legacy browser language logs (stopped June 2026). |
| `dbbackups` | 517 | 1 | No | Legacy NEO-1 backup filename log. |
| `collectionName` | 1 | 1 | No | Stray test document (`title: "Bonita Spings duplicate"`). |

### G. Search Read-Models & Analytics Collections (19 collections)
- **MongoDB Search Caches (11 collections — ~145K docs, replaced by Elasticsearch in v2):**
  `searchprojectinfos` (80,223), `search_listings_catalog` (38,287), `searchprojects` (12,946), `searchmainprojects` (7,904), `search_projects_catalog` (7,031), `search_pdp_inventory_catalog` (6,045), `search_state_pagination` (2), `search_catalog_meta` (1), `search_qmi_freshness` (1).
- **Analytics Collections (8 collections — ~2.33M docs):**
  `analytics_events` (482,675 — active NEO-2 unified store), `newprojectviews` (1,370,475), `projectsearchanalytics` (275,173), `search_monetization_events` (89,685), `search_events` (66,952), `iframesearchanalytics` (60,532), `iframeprojectanalytics` (32,251), `iframeprojectanalyticstimeperiods` (29,601), `projectviews` (8,395), `search_ai_parse_events` (3,629).

### H. Backup Snapshots (6 collections — Do Not Migrate)
- `newprojects_backup_20260702` (9,052), `newprojects_backup_202607022130` (9,057), `newprojects_backup_202607102218` (9,060), `newprojects_backup_202607102221` (9,065), `newprojects_backup_pre_neo1_merge_202608092204` (9,063), `searchprojectinfos_backup_pre_neo1_merge_202608092210` (77,457), `users_30may2024` (11,765).
