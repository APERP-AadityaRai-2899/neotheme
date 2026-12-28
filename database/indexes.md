# Production Index Specification (Exact Collection Names)

> **Principle:** Index every active write/admin/worker/S2S query path; remove the 37 bloated legacy indexes on `newprojects` and all indexes belonging to retired search-cache collections. Every index below is defined directly in `neotheme/models/*.ts` (`ALL_V2_INDEXES`).

---

## 1. Catalog & Geo
- **`newprojects`**:
  - `{ canonicalSlug: 1 }` (`unique: true`, partial `{ isDeleted: false, canonicalSlug: { $type: "string" } }`)
  - `{ redirectSlugs: 1 }`
  - `{ isDeleted: 1, isVisible: 1, "location.stateCode": 1, updatedAt: -1 }`
  - `{ builderId: 1, isDeleted: 1 }`
  - `{ managerIds: 1, isDeleted: 1 }`
  - `{ "location.coordinates": "2dsphere" }`
- **`home_designs`**:
  - `{ projectId: 1, isDeleted: 1, isSoldOut: 1 }`
  - `{ canonicalSlug: 1 }` (`sparse: true`)
  - `{ projectId: 1, "hortonSource.planNumber": 1 }` (`sparse: true`)
  - `{ isQuickMoveIn: 1, isDeleted: 1, "pricing.price": 1 }`
- **`areas`**: `{ canonicalSlug: 1 }` (`unique`), `{ isDeleted: 1, visibleToAgents: 1 }`
- **`cities`**: `{ canonicalSlug: 1 }` (`unique`), `{ isDeleted: 1, stateCode: 1, title: 1 }`
- **`seodatageolocations`**: `{ cityOrState: 1, propertyType: 1 }`, `{ zipCode: 1 }`
- **`seocategorylocalitycities`**: `{ state: 1, categoryType: 1 }`

## 2. Users, Auth, Brokerages & Legal
- **`users`**:
  - `{ emailLower: 1 }` (`unique: true`, partial `{ isDeleted: false, emailLower: { $gt: "" } }`)
  - `{ role: 1, isDeleted: 1, createdAt: -1 }`
  - `{ "agentProfile.landingUniqueCode": 1 }` (`sparse: true`)
  - `{ "sso.provider": 1, "sso.loginId": 1 }` (`sparse: true`)
  - `{ "nhcProfile.builderId": 1 }` (`sparse: true`)
- **`email_verification_tokens`**, **`password_reset_tokens`**, **`embedAuthCodes`**: `{ tokenHash: 1 }` / `{ codeHash: 1 }` (`unique`), `{ expiresAt: 1 }` (TTL `0s`)
- **`neo2_sessions`**: `{ tokenHash: 1 }` (`unique`), `{ userId: 1 }`, `{ expiresAt: 1 }` (TTL `0s`)
- **`brokerages`**: `{ status: 1 }`, `{ codeId: 1 }` (`sparse: true`)
- **`brokerage_memberships`**:
  - `{ userId: 1 }` (`unique`, partial `{ status: "active" }`)
  - `{ brokerageId: 1, invitedEmail: 1 }` (`unique`, partial `{ status: "pending" }`)
  - `{ inviteTokenHash: 1 }` (`unique`, `sparse: true`)
- **`brokerage_activity_events`**: `{ brokerageId: 1, createdAt: -1 }`
- **`legalTermsDocuments`**: `{ role: 1 }` (`unique`)
- **`legalTermsHistory`**: `{ role: 1, publishedAt: -1 }`
- **`agentstcs`**, **`builderstcs`**: `{ isDeleted: 1 }`

## 3. Leads, CRM, Notifications & Saved Searches
- **`contactus`**: `{ messageType: 1, createdAt: -1 }`, `{ agentId: 1, createdAt: -1 }`, `{ email: 1 }`
- **`whatsappcontacts`**: `{ createdAt: -1 }`, `{ email: 1 }`
- **`downloadavailabilities`**, **`projectnewsletters`**: `{ projectId: 1, createdAt: -1 }`, `{ email: 1 }` (`downloadavailabilities` also indexes `{ agentId: 1, createdAt: -1 }`)
- **`agentcrm`**: `{ agentId: 1 }` (`unique`), `{ email: 1 }`
- **`agentnotifications`**: `{ agentId: 1, createdAt: -1 }`, `{ sourceEventId: 1 }` (`sparse: true`)
- **`communicationhubthreads`**: `{ channel: 1, last_activity_at: -1 }`, `{ agent_user_id: 1, unread_by_agent: 1 }`
- **`savedsearches`**: `{ userId: 1, updatedAt: -1 }`, `{ agentId: 1, updatedAt: -1 }`
- **`agentEmbedVisitors`**: `{ agentId: 1, email: 1 }`, `{ lastSeenAt: -1 }`
- **`propertyfollowsubscriptions`**: `{ user_email: 1, property_id: 1 }` (`unique`), `{ property_id: 1 }`

## 4. Billing, Subscriptions, Coupons & Zoho
- **`usersubscriptions`**: `{ userId: 1, status: 1, endDate: -1 }`, `{ zohoSubscriptionId: 1 }` (`sparse: true`), `{ subscriptionId: 1 }` (`sparse: true`)
- **`adminsubscriptions`**: `{ projectId: 1, status: 1, endDate: -1 }`, `{ userId: 1 }`
- **`builder_project_billing`**: `{ projectId: 1 }` (`unique`), `{ builderEmail: 1, isActive: 1 }`, `{ builderUserId: 1 }` (`sparse: true`)
- **`builder_enterprise_invoices`**: `{ builderEmail: 1, paymentStatus: 1 }`
- **`agent_billing_invoices`**: `{ email: 1, invoiceId: 1 }` (`unique`), `{ email: 1, invoiceDate: -1 }`
- **`transactions`**: `{ userId: 1, createdAt: -1 }`, `{ transactionId: 1 }` (`sparse: true`), `{ zohoInvoiceId: 1 }` (`sparse: true`)
- **`buildertransactions`**: `{ userId: 1, createdAt: -1 }`, `{ projectId: 1, createdAt: -1 }`, `{ transactionId: 1 }` (`sparse: true`)
- **`subscriptions`**: `{ isDeleted: 1, status: 1 }`
- **`packagepricings`**, **`buildersettings`**: `{ isDeleted: 1 }`
- **`defaultprices`**: `{ type: 1 }`
- **`agentplanentitlementoverrides`**: `{ key: 1 }` (`unique`)
- **`coupons`**: `{ code: 1 }`, `{ isEnabled: 1, isDeleted: 1 }`
- **`usagecoupons`**: `{ couponId: 1, userId: 1 }`
- **`redeem_codes`**: `{ code: 1 }` (`unique`), `{ disabled: 1 }`
- **`redeem_usages`**: `{ code: 1, email: 1 }`, `{ usedAt: -1 }`
- **`zoho_pending_subscriptions`**: `{ email: 1, applied_at: 1 }`
- **`webhook_events`**: `{ id: 1 }`, `{ created_at: -1 }`

## 5. Feeds, Monetization, Iframes, CMS, Analytics & Outbox
- **`buildersxmls`**: `{ createdAt: -1 }`, `{ builderId: 1, isDeleted: 1 }`
- **`agentsxmls`**: `{ createdAt: -1 }`, `{ userId: 1, isDeleted: 1 }`
- **`usersxmls`**: `{ createdAt: -1 }`, `{ userId: 1 }`, `{ email: 1 }`
- **`agentbrokerimports`**: `{ createdAt: -1 }`, `{ adminUserId: 1 }`
- **`aperp_community_collector`**: `{ builderName: 1, state: 1, communityId: 1 }` (`unique`), `{ projectId: 1 }`
- **`buildertemplates`**: `{ userName: 1 }`, `{ defaultAreaSlug: 1 }`
- **`buildertemplateprojectgroups`**: `{ name: 1, isDeleted: 1 }`
- **`ad_placements`**: `{ status: 1, toDate: 1 }`, `{ creativeId: 1 }`
- **`featured_config`**: `{ updatedAt: -1 }`
- **`featured_slots`**: `{ status: 1, toDate: 1 }`, `{ projectId: 1 }`
- **`search_monetization_ads`**: `{ status: 1, endDate: 1, displayOrder: 1 }`
- **`search_monetization_featured`**: `{ status: 1, endDate: 1 }`, `{ projectId: 1 }`
- **`monetization_events`**: `{ eventType: 1, timestamp: -1 }`, `{ creativeId: 1, timestamp: -1 }`
- **`iframewhitelists`**: `{ domain: 1 }`, `{ agent_id: 1, isDeleted: 1 }`
- **`iframelanguagepreferences`**: `{ agent_id: 1 }` (`unique`)
- **`iframepromocodes`**: `{ code: 1 }` (`unique`)
- **`carousellogos`**, **`youtubelogos`**: `{ isDeleted: 1, order: 1 }`
- **`videotutorials`**: `{ active: 1, displayOrder: 1 }`
- **`analytics_events`**: `{ created_at: -1 }`, `{ event_type: 1, created_at: -1 }`, `{ project_id: 1, event_type: 1, created_at: -1 }`, `{ "attribution.agent_id": 1, created_at: -1 }`
- **`outbox_events`**: `{ status: 1, createdAt: 1 }`, `{ processedAt: 1 }` (`expireAfterSeconds: 2592000` TTL)
