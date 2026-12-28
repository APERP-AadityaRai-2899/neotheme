# Existing Entity Relationships & Integrity Findings (`neo-db-5oct`)

> **Source:** Read-only aggregation & foreign-key checks on `neo-db-5oct` combined with `NEOHOMEPAGE` stores.

---

## 1. Current Entity Relationship Overview

```mermaid
erDiagram
  USERS ||--o{ NEWPROJECTS : "builder / owner / manager"
  USERS ||--o{ USERSUBSCRIPTIONS : "agent subscription"
  USERS ||--o{ TRANSACTIONS : "agent payments"
  USERS ||--o{ AGENTCRM : "agent CRM doc"
  USERS ||--o{ AGENTNOTIFICATIONS : "notifications"
  USERS ||--o{ SAVEDSEARCHES : "buyer/agent searches"
  USERS ||--o{ USAGECOUPONS : "coupon redemptions"
  NEWPROJECTS ||--o{ ADMINSUBSCRIPTIONS : "project plan"
  NEWPROJECTS ||--o{ BUILDERTRANSACTIONS : "builder payments"
  NEWPROJECTS ||--o{ PROJECTUPDATEDETAILS : "change history"
  NEWPROJECTS ||--o{ SEARCHPROJECTINFOS : "legacy denorm"
  CITIES ||--o{ NEWPROJECTS : "city ObjectId"
  AREAS ||--o{ NEWPROJECTS : "cityArea ObjectId"
  COUPONS ||--o{ USAGECOUPONS : "coupon ObjectId"
```

---

## 2. Verified Reference & Integrity Audit (`neo-db-5oct`)

| Relationship | Storage Mechanism in Legacy | Verified Count / Orphan Check | Finding |
| :--- | :--- | :--- | :--- |
| `newprojects.builder` → `users._id` | `ObjectId` (sometimes string in `neo_admin_payload.builderId`) | 7,023 active projects; **5 missing `builder` refs** | Migration must preserve `builderId` as `ObjectId \| null` and flag orphaned refs rather than crashing. |
| `newprojects.owner` → `users._id` | `ObjectId` | 7,023 active projects; **93 missing `owner` refs** | Migration must allow nullable `ownerId` and log missing user links. |
| `newprojects.city` → `cities._id` | `ObjectId` | 7,023 active projects; **18 missing `city` refs** | `location.city` string is always present as fallback; `cityId` must be optional. |
| `newprojects.cityArea` → `areas._id` | `ObjectId` (only 292/9,125 docs set) | **0 missing `area` refs** | Keep optional `areaId`. |
| `newprojects` → Floor Plans / Buildings / Residences | Embedded arrays in **5 places**: `homedesign[]` (7,854 docs), `level2Residences[]` (1,915), `level2Buildings[]` (156), `zone[].buildings[]` (75), `zone[].residences[]` (67), **PLUS** `neo_admin_payload.homeDesigns[]` (5,264), `neo_admin_payload.collections[]` (19), `neo_admin_payload.projectPhases[]` (8) | `building[]` = 0, `residence[]` = 0 | Old `neotheme` migration looked for `building[]` & `residence[]` (0 docs!) instead of `level2Buildings[]`, `level2Residences[]`, `zone[].buildings[]`, and `neo_admin_payload`. |
| `users` email uniqueness | Mixed-case `email` string | **0 duplicate active emails** (after excluding `digitalDelete: true`) | Safe to enforce unique case-insensitive index on active `users.email` (or `emailLower`). |
| `newprojects.slugTitle` uniqueness | String `slugTitle` | **0 duplicate active `slugTitle`s** (`9,100` populated) | Safe to enforce unique index on `canonicalSlug` for non-deleted projects (generating fallback slugs for the ~25 docs missing `slugTitle`). |
| `users` roles | Split across `userType`, `adminType`, `role`, `role_type` | 18 distinct combinations across 31,013 docs | Must normalize deterministically into a single `role` enum while preserving `legacyRoleMeta` for audit. |
| `brokerages` ↔ `users` | In-memory / contract only (`lib/brokerage/brokerage-types.ts`) | **0 collections in `neo-db-5oct`** | Must be created as real collections in v2 (`brokerages`, `brokerage_memberships`, `brokerage_activity_events`). |
| `analytics_events` ↔ `newprojects` | `project_id` string (128/500 sampled) + `properties.projectId` + `project_ref` | 482,675 docs | Unified NEO-2 event stream; `newprojectviews` (1.37M) still dual-written for legacy overlap. |

---

## 3. Key Relationship Pain Points in Legacy NEO-2

1. **Nested vs. Relational Split on `newprojects`:**
   - Floor plans (`homedesign[]`) have `_id`s referenced by `searchprojectinfos.propertyId` and `featured_slots.homeDesignId`, yet live embedded inside `newprojects` AND shadowed inside `neo_admin_payload.homeDesigns[]`.
   - Extracting `home_designs` into its own collection with `projectId` + `phaseId` + `collectionIds[]` eliminates 16MB document growth, removes dual-layer merging, and gives `featured_slots` / `analytics_events` / D.R. Horton QMI sync a clean `ObjectId` target.
2. **Embedded Arrays Growing Unbounded in `agentcrm` and `users`:**
   - `users.projectFollow[]` (715 users) and `users.favourites[]` (11 users) live on the user document, while `propertyfollowsubscriptions` sits empty (0 docs).
   - `agentcrm` embeds `leads[]` and `clients[]` inside one doc per agent (109 docs, 134 leads, 70 clients)—manageable today, but cleaner as structured subdocuments or dedicated collection if CRM grows.
3. **Mixed `ObjectId` vs. String IDs:**
   - Legacy `usersubscriptions.user`, `adminsubscriptions.project`, `transactions.user`, and `buildersxmls.builderId` mostly use `ObjectId`, whereas NEO-2 additions (`agentnotifications.agentId`, `savedsearches.userId`, `featured_slots.projectId`) often store stringified IDs. v2 standardizes internal references as `ObjectId` (with string fallback during migration).
