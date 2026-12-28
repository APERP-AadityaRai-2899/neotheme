# NEO Platform v2 — Phase 1 Database Architecture & Schema Models

> **Status:** Phase 1 DB Design Complete (No migration scripts yet — awaiting team review of collection & model design)  
> **Collection Naming:** Keeps **exact existing NEO-2 collection names** (`newprojects`, `users`, `contactus`, `usersubscriptions`, `adminsubscriptions`, etc.), adding `home_designs`, `brokerages`, `brokerage_memberships`, `brokerage_activity_events`, `builder_enterprise_invoices`, and `outbox_events` (**67 collections total**).

---

## Directory Structure

```text
neotheme/
├── analysis/
│   ├── existing-architecture.md            # NEO-2 data lifecycle & architectural findings
│   ├── existing-collections.md               # Full 102-collection inventory from neo-db-5oct
│   ├── entity-relationships.md             # Verified ObjectId/slug integrity findings
│   ├── collection-usage-analysis.md          # Codebase-to-collection cross-reference (NEOHOMEPAGE)
│   ├── excluded-collections-and-why.md       # All 41 excluded collections & exact reasons
│   └── removed-fields-per-collection.md      # Field-level audit of obsolete keys removed
│
├── database/
│   ├── collection-classification.md          # MongoDB (67) vs. Elasticsearch vs. Redis vs. Excluded
│   ├── mongodb-architecture.md               # Native driver + Zod + Outbox → BullMQ → ES principles
│   ├── entity-relationship-diagram.md        # v2 Mermaid ER diagram & foreign-key map
│   └── indexes.md                            # Production, unique, partial, 2dsphere & TTL indexes
│
└── models/                                   # Strict TypeScript + Zod schemas + indexes (Native Driver)
    ├── common.ts                             # Shared Zod primitives & ModelIndexDef
    ├── index.ts                              # Barrel export & ALL_V2_INDEXES
    └── <collection>.ts                       # One dedicated schema file per MongoDB collection (67 files)
```
