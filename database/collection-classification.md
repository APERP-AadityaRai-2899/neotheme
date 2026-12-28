# Collection Classification Across NEO v2 Data Stores

> **Rules Followed:**  
> 1. **Exact Collection Names Preserved:** Every retained active collection keeps its exact original NEO-2 MongoDB name (`newprojects`, `users`, `contactus`, `usersubscriptions`, `adminsubscriptions`, etc.).  
> 2. **Architecture Aligned (`NEO-V2-ARCHITECTURE.pdf`):** MongoDB (`neo-admin` only) holds authoritative source-of-truth collections (**67 total**: 61 existing exact-name + 6 code-first/v2 collections); Elasticsearch serves all public reads/search/PDPs; Redis holds hot caches + BullMQ queues; 41 backup/cache/retired/fragmented collections are excluded.

---

## 1. Retained & New MongoDB Collections (67 Source-of-Truth Collections)

### A. Catalog, Geo & SEO (6 Collections)
| Collection Name | Origin in NEO-2 | Role in v2 |
| :--- | :--- | :--- |
| `newprojects` | Existing (`9,125`) | Master projects, phases & collections (without `neo_admin_payload`). Synced to ES via `outbox_events`. |
| `home_designs` | **New** *(extracted from `newprojects`)* | Normalized floor plans (`homedesign[]`), Building L2 plans (`level2Buildings[]`), Building L3 floor lines (`zone[].buildings[]`) & `availableUnits[]`. Synced to ES via `outbox_events`. |
| `areas` | Existing (`11`) | Service area county groups & agent pricing. |
| `cities` | Existing (`19`) | City editorial descriptions & images (synced to ES). |
| `seodatageolocations` | Existing (`3,542`) | Curated SEO geo landing coordinates & radii (synced to ES). |
| `seocategorylocalitycities` | Existing (`15`) | Category + locality SEO descriptions (synced to ES). |

### B. Users, Auth, Brokerages & Legal (12 Collections)
| Collection Name | Origin in NEO-2 | Role in v2 |
| :--- | :--- | :--- |
| `users` | Existing (`31,013`) | All user roles (`super_admin`, `admin`, `project_manager`, `builder`, `nhc`, `broker`, `agent`, `buyer`), RBAC & SSO. |
| `email_verification_tokens` | Existing (`390`) | Email verification token hashes (TTL). |
| `password_reset_tokens` | Existing (`13`) | Password reset token hashes (TTL). |
| `embedAuthCodes` | Existing (`114`) | Embed/landing visitor OTP codes (TTL). |
| `neo2_sessions` | Existing (`6`) | Persistent auth sessions for SSO/admin revocation (TTL). |
| `brokerages` | **New** *(from `NEOHOMEPAGE` contracts)* | Brokerage workspace, branding, license cap & Zoho seat billing. |
| `brokerage_memberships` | **New** *(from `NEOHOMEPAGE` contracts)* | Brokerage seat invites, active memberships & ownership audit. |
| `brokerage_activity_events` | **New** *(from `NEOHOMEPAGE` contracts)* | Append-only brokerage audit log. |
| `legalTermsDocuments` | Existing (`3`) | Active ToS documents per role. |
| `legalTermsHistory` | Existing (`5`) | Historical ToS versions. |
| `agentstcs` | Existing (`1`) | Legacy Agent T&Cs referenced by admin contracts viewer. |
| `builderstcs` | Existing (`1`) | Legacy Builder T&Cs referenced by admin contracts viewer. |

### C. Leads, CRM, Notifications & Saved Searches (10 Collections)
| Collection Name | Origin in NEO-2 | Role in v2 |
| :--- | :--- | :--- |
| `contactus` | Existing (`1,714`) | Contact Us, Project inquiry & Agent/Iframe leads + Zoho Desk ticket refs. |
| `whatsappcontacts` | Existing (`7,891`) | WhatsApp / legacy project inquiry leads. |
| `downloadavailabilities` | Existing (`1,817`) | Brochure / floor-plan download leads. |
| `projectnewsletters` | Existing (`2,321`) | Project newsletter subscriber leads. |
| `agentcrm` | Existing (`109`) | Per-agent CRM `leads[]` & `clients[]`. |
| `agentnotifications` | Existing (`23,228`) | Agent notification bell feed. |
| `communicationhubthreads` | Existing (`1`) | Admin/Agent/Builder/PM/NHC communication threads. |
| `savedsearches` | Existing (`133`) | Buyer/agent saved search filters & alert flags. |
| `agentEmbedVisitors` | Existing (`116`) | Verified embed/landing visitors & saved items. |
| `propertyfollowsubscriptions` | Existing (`0`) | Property price/status drop follow alerts. |

### D. Billing, Subscriptions, Zoho & Coupons (18 Collections)
| Collection Name | Origin in NEO-2 | Role in v2 |
| :--- | :--- | :--- |
| `usersubscriptions` | Existing (`41,949`) | Agent iframe/landing & Zoho Billing subscriptions. |
| `adminsubscriptions` | Existing (`8,649`) | Project-level Premium/Pro/Contact-sales entitlements. |
| `builder_project_billing` | Existing (`0`) | Builder project billing & seat linkage. |
| `builder_enterprise_invoices` | **New** *(from `NEOHOMEPAGE` contracts)* | Consolidated enterprise builder invoices across multi-project schedules. |
| `agent_billing_invoices` | Existing (`0`) | Zoho Billing invoice mirror for agents. |
| `transactions` | Existing (`61,191`) | Agent payment transactions & invoices. |
| `buildertransactions` | Existing (`18`) | Builder project subscription transactions. |
| `subscriptions` | Existing (`3`) | Agent subscription plan definitions. |
| `packagepricings` | Existing (`4`) | Package discount tiers. |
| `defaultprices` | Existing (`2`) | Default pricing config. |
| `buildersettings` | Existing (`1`) | Global builder plan/special-offer/free-tier limits. |
| `agentplanentitlementoverrides` | Existing (`1`) | Agent plan catalog & entitlement overrides. |
| `coupons` | Existing (`161`) | Discount & partnership coupons. |
| `usagecoupons` | Existing (`43,191`) | User ↔ Coupon redemption log. |
| `redeem_codes` | Existing (`2`) | Partnership/brokerage redeem codes. |
| `redeem_usages` | Existing (`522`) | Redeem code usage audit log. |
| `zoho_pending_subscriptions` | Existing (`16`) | Unmatched Zoho checkout webhooks awaiting signup. |
| `webhook_events` | Existing (`141`) | Zoho webhook idempotency log. |

### E. XML Feeds, Scraper, Templates, Monetization, Iframes & CMS (19 Collections)
| Collection Name | Origin in NEO-2 | Role in v2 |
| :--- | :--- | :--- |
| `buildersxmls` | Existing (`4,951`) | Builder XML feed import runs. |
| `agentsxmls` | Existing (`2,171`) | Agent group XML roster imports. |
| `usersxmls` | Existing (`32,425`) | Per-agent XML roster import rows (password field stripped). |
| `agentbrokerimports` | Existing (`4`) | Broker roster CSV/API import jobs. |
| `aperp_community_collector` | Existing (`45`) | Crawler/scraper community snapshots & feed guards. |
| `buildertemplates` | Existing (`15`) | NHC/Builder landing templates. |
| `buildertemplateprojectgroups` | Existing (`3`) | Named project groups for builder templates. |
| `ad_placements` | Existing (`1`) | Platform ad banner placement (synced to ES). |
| `featured_config` | Existing (`1`) | Max featured slots config. |
| `featured_slots` | Existing (`1`) | Featured community/plan/QMI campaigns (synced to ES). |
| `search_monetization_ads` | Existing (`2`) | Search ad creatives (synced to ES). |
| `search_monetization_featured` | Existing (`2`) | Search featured placements (synced to ES). |
| `monetization_events` | Existing (`0`) | Ad impression & click telemetry events. |
| `iframewhitelists` | Existing (`9`) | Approved embed domains. |
| `iframelanguagepreferences` | Existing (`1`) | Agent iframe auto-detect / default language. |
| `iframepromocodes` | Existing (`1`) | Iframe promo codes. |
| `carousellogos` | Existing (`109`) | Homepage partner/builder logos (synced to ES). |
| `youtubelogos` | Existing (`23`) | Video showcase clips (synced to ES). |
| `videotutorials` | Existing (`4`) | Dashboard video tutorials. |

### F. Analytics & Event Outbox (2 Collections)
| Collection Name | Origin in NEO-2 | Role in v2 |
| :--- | :--- | :--- |
| `analytics_events` | Existing (`482,675`) | Unified analytics event store (views, searches, dwell, clicks, AI parses). |
| `outbox_events` | **New** *(v2 Outbox Pattern)* | Guarantees reliable **MongoDB → Outbox → BullMQ → Elasticsearch** sync. |

---

## 2. Non-MongoDB Layers & Excluded Collections (41 Excluded from MongoDB)
- **Moved to Elasticsearch (9 collections):** `searchprojectinfos`, `search_listings_catalog`, `search_projects_catalog`, `search_pdp_inventory_catalog`, `searchprojects`, `searchmainprojects`, `search_catalog_meta`, `search_qmi_freshness`, `search_state_pagination`.
- **Moved to Redis (2 collections):** `area_insights_cache`, `agent_service_area_template_caches`.
- **Consolidated into `analytics_events` (9 collections):** `newprojectviews`, `projectviews`, `projectsearchanalytics`, `search_events`, `search_ai_parse_events`, `iframeprojectanalytics`, `iframeprojectanalyticstimeperiods`, `iframesearchanalytics`, `search_monetization_events`.
- **Dropped Backups & Retired NEO-1 (21 collections):** 7 backup snapshots (`newprojects_backup_*`, `searchprojectinfos_backup_*`, `users_30may2024`), `collectionName`, `projectupdatedetails`, `carts`, `userprofilepayments`, `billingaddresses`, `webhooks`, `assistances`, `dbbackups`, `cookies`, `defaultlanguages`, `specialofferproperties`, `sponsorbanners`, `renewalpremiumsubscriptions`, `renewalpremiumsubscriptionreminders`.
