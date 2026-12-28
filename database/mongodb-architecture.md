# MongoDB Architecture & Design Standards (NEO v2)

> **Database Engine:** MongoDB (Native Node.js Driver `mongodb`, **no Mongoose**)  
> **Validation Layer:** TypeScript interfaces + **Zod** schemas in `models/*.ts`  
> **Collection Naming Rule:** Preserves **exact existing NEO-2 collection names** (`newprojects`, `users`, `contactus`, `usersubscriptions`, `adminsubscriptions`, etc.) so application references stay familiar, while adding 6 v2 / code-first collections (`home_designs`, `brokerages`, `brokerage_memberships`, `brokerage_activity_events`, `builder_enterprise_invoices`, `outbox_events`).

---

## 1. Core Design Philosophy

1. **Pure Source-of-Truth MongoDB (`67` Collections):**
   - Excludes `8` backup/stray collections, `9` MongoDB search read-models (moved to **Elasticsearch**), `2` API/template caches (moved to **Redis**), `9` redundant legacy analytics tables (unified into `analytics_events`), and `13` retired/empty NEO-1 collections.
2. **Schema-Flexible Where Needed, Strict at Write Boundaries (`models/*.ts`):**
   - Uses native `mongodb` `Db` / `Collection<T>` without Mongoose middleware or `__v`.
   - Every retained collection has a dedicated TypeScript + Zod definition in `neotheme/models/<collection>.ts` that strips obsolete legacy keys (like `neo_admin_payload`, `isProjectVisiable`, 24 flat locale keys, 25 flat SSO keys, 30 boolean amenity flags) so new writes follow a clean, minimal structure.
3. **Referencing vs. Embedding:**
   - **Embed** small, tightly-owned arrays read/saved atomically with their parent: `newprojects.phases[]`, `newprojects.collections[]`, `newprojects.developmentAmenities[]`, `newprojects.documentSections[]`, `newprojects.changeHistory[]` (capped at 50), and `home_designs.availableUnits[]`.
   - **Reference via `ObjectId`** when entities grow independently or are targeted by scrapers/billing/campaigns: `home_designs.projectId → newprojects._id`, `newprojects.builderId → users._id`, `usersubscriptions.userId → users._id`, `adminsubscriptions.projectId → newprojects._id`.

---

## 2. Outbox Pattern for Elasticsearch & Async Sync

1. Every catalog, geo, or monetization mutation in `neo-admin` inserts an event into **`outbox_events`** (`status: 'pending'`).
2. BullMQ pushes the job to the **ES Sync Worker**, which reads `newprojects` + `home_designs` + builder logo/name from MongoDB, projects a lean public ES document, upserts Elasticsearch, invalidates Redis cache keys, and marks `outbox_events.status = 'processed'`.

---

## 3. Field Standards in Redesigned Models

- **Timestamps:** Native BSON `Date` `createdAt` & `updatedAt` (replacing dual `created_at` + `createdAt` duplication; `analytics_events` keeps `created_at` for beacon compatibility).
- **Soft Deletes:** `isDeleted: boolean` (default `false`, replacing `digitalDelete`).
- **Canonical URLs:** `canonicalSlug: string` and `redirectSlugs: string[]` stored directly on `newprojects`, `home_designs`, `cities`, and `areas`—eliminating regex URL scans.
- **Zip Codes & Phones:** Always `string` (preserving leading zeroes like `"02138"`).
