# Entity Relationship Diagram (NEO v2 MongoDB)

```mermaid
erDiagram
  users ||--o{ newprojects : "builderId / ownerId / managerIds"
  newprojects ||--o{ home_designs : "projectId"
  cities ||--o{ newprojects : "cityId"
  areas ||--o{ newprojects : "areaId"

  users ||--o{ brokerage_memberships : "userId"
  brokerages ||--o{ brokerage_memberships : "brokerageId"
  brokerages ||--o{ brokerage_activity_events : "brokerageId"
  coupons ||--o{ brokerages : "codeId"

  users ||--o{ usersubscriptions : "userId"
  users ||--o{ transactions : "userId"
  users ||--o{ agentcrm : "agentId"
  users ||--o{ agentnotifications : "agentId"
  users ||--o{ savedsearches : "userId / agentId"
  users ||--o{ agentEmbedVisitors : "agentId"
  users ||--o{ usagecoupons : "userId"

  newprojects ||--o{ adminsubscriptions : "projectId"
  newprojects ||--o{ buildertransactions : "projectId"
  newprojects ||--o{ builder_project_billing : "projectId"
  newprojects ||--o{ contactus : "projectId"
  newprojects ||--o{ downloadavailabilities : "projectId"
  newprojects ||--o{ featured_slots : "projectId"
  newprojects ||--o{ analytics_events : "project_id"
  newprojects ||--o{ outbox_events : "aggregateId"
  home_designs ||--o{ outbox_events : "aggregateId"
```

---

## Collection Relationship Summary (67 MongoDB Collections)

| Domain | Collections (Exact Names) | Primary Foreign Keys (`ObjectId`) |
| :--- | :--- | :--- |
| **Catalog & Geo (6)** | `newprojects`, `home_designs`, `areas`, `cities`, `seodatageolocations`, `seocategorylocalitycities` | `newprojects.builderId → users._id`; `newprojects.cityId → cities._id`; `newprojects.areaId → areas._id`; `home_designs.projectId → newprojects._id` |
| **Users, Auth, Brokerages & Legal (12)** | `users`, `email_verification_tokens`, `password_reset_tokens`, `embedAuthCodes`, `neo2_sessions`, `brokerages`, `brokerage_memberships`, `brokerage_activity_events`, `legalTermsDocuments`, `legalTermsHistory`, `agentstcs`, `builderstcs` | `brokerage_memberships.brokerageId → brokerages._id`; `brokerage_memberships.userId → users._id`; `email_verification_tokens.userId → users._id` |
| **Leads, CRM & Saved Searches (10)** | `contactus`, `whatsappcontacts`, `downloadavailabilities`, `projectnewsletters`, `agentcrm`, `agentnotifications`, `communicationhubthreads`, `savedsearches`, `agentEmbedVisitors`, `propertyfollowsubscriptions` | `contactus.agentId → users._id`; `downloadavailabilities.projectId → newprojects._id`; `agentcrm.agentId → users._id`; `savedsearches.userId → users._id` |
| **Billing, Subscriptions & Coupons (18)** | `usersubscriptions`, `adminsubscriptions`, `builder_project_billing`, `builder_enterprise_invoices`, `agent_billing_invoices`, `transactions`, `buildertransactions`, `subscriptions`, `packagepricings`, `defaultprices`, `buildersettings`, `agentplanentitlementoverrides`, `coupons`, `usagecoupons`, `redeem_codes`, `redeem_usages`, `zoho_pending_subscriptions`, `webhook_events` | `usersubscriptions.userId → users._id`; `adminsubscriptions.projectId → newprojects._id`; `builder_project_billing.enterpriseInvoiceId → builder_enterprise_invoices._id`; `transactions.userId → users._id`; `usagecoupons.couponId → coupons._id` |
| **Feeds, Scraper, Monetization & CMS (19)** | `buildersxmls`, `agentsxmls`, `usersxmls`, `agentbrokerimports`, `aperp_community_collector`, `buildertemplates`, `buildertemplateprojectgroups`, `ad_placements`, `featured_config`, `featured_slots`, `search_monetization_ads`, `search_monetization_featured`, `monetization_events`, `iframewhitelists`, `iframelanguagepreferences`, `iframepromocodes`, `carousellogos`, `youtubelogos`, `videotutorials` | `buildersxmls.builderId → users._id`; `aperp_community_collector.projectId → newprojects._id`; `featured_slots.projectId → newprojects._id`; `iframewhitelists.agentId → users._id` |
| **Analytics & Outbox (2)** | `analytics_events`, `outbox_events` | `analytics_events.project_id → newprojects._id`; `outbox_events.aggregateId → newprojects/home_designs._id` |
