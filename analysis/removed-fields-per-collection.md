# Fields Removed Within Retained Collections & Why

> **Purpose:** Field-level audit of every major retained collection (keeping original collection names) showing **which legacy fields are NOT included in the new v2 MongoDB schemas** (`models/*.ts`) and why.

---

## 1. `newprojects` (114 root keys + `neo_admin_payload` → Clean `newprojects` + `home_designs`)

| Removed Field(s) | Reason for Removal | Replacement in v2 |
| :--- | :--- | :--- |
| `neo_admin_payload` (entire nested blob) | Violates v2 "No Catch-All JSON Blobs" rule; caused dual-layer read/merge bugs across 3,190 lines of `mongo-project-map.ts`. | First-class typed fields directly on `newprojects` + normalized `home_designs`. |
| `homedesign[]`, `level2Buildings[]`, `zone[].buildings[]`, `neo_admin_payload.homeDesigns[]` | Verified in `mongo-project-map.ts`: `homedesign[]`, `level2Buildings[]` (Building L2 floor plans), and `zone[].buildings[]` (Building L3 floor-level units/lines) are all `HomeDesignEntry` records with beds/baths/sqft/images/`planimetry`/`units[]`. Embedding them bloated `newprojects` and prevented atomic plan updates. | Extracted into **`home_designs`** collection (`entityKind: 'home_design' \| 'building'`, referencing `newprojects._id`). |
| `level2Residences[]`, `zone[].residences[]` | Verified in `mongo-project-map.ts` (`legacyLevel2ResidencesToCollections`, `legacyZonesToProjectPhases`) & `types.ts`: these are **collection / series groupings** (`ProjectCollection`), not individual floor plans (`level2Residences[].planimetry[]` holds collection site plans; `zone[].residences[]` holds series like *The Classic Series* that match `homedesign[].properties[]`). | Normalized directly into **`newprojects.collections[]`** (with `linkedPhaseId` pointing to `newprojects.phases[].id` for `zone[].residences[]`). |
| `isProjectVisiable` | Legacy typo causing split-brain visibility checks (`isProjectVisiable` AND `visibleOnSite`). | Single canonical `isVisible: boolean`. |
| `description`, `descriptionEN`, `descriptionES`, `descriptionPT`, `descriptionIT`, `descriptionDE`, `descriptionFR`, `descriptionHI`, `descriptionZH` (plus `seoDescription*`, `agentDescription*`, and the same 9 flat description fields repeated on every `zone[]` and `zone[].residences[]`) | Rigid flat multi-language columns duplicated across root projects, phases (`zone[]`), collections/residences (`zone[].residences[]`), and floor plans (`homedesign[]`), with `description` often `""` while `descriptionEN..ZH` hold HTML. | Consolidated into clean `LocalizedTextSchema` locale maps (`{ en, es, pt, it, de, fr, hi, zh }`): `newprojects.descriptions`, `newprojects.seoDescriptions`, `newprojects.agentDescriptions`, `newprojects.phases[].descriptions`, `newprojects.collections[].descriptions`, and `home_designs.descriptions`. |
| `projectType` + `type` | Redundant numeric (`1|2|3`) + string (`Residential|Building|Scattered Lots`) representation. | `category: 'Community' | 'Building' | 'Scattered Lots'` + `externalIds.legacyNeo1ProjectType` (if needed). |
| `supportedLanguage1` (`{ name, isChecked }[]`) | Redundant mirror of `supportedLanguage: string[]`. | `supportLanguages: string[]`. |
| `aboutCity` (embedded object with `title`, `images[]`, `description`, `descriptionEN..ZH`) | Full city overview HTML duplicated inside thousands of `newprojects` documents (e.g., identical Orlando copy embedded per community). | Normalized reference `cityId → cities._id` where city copy lives once in `cities.descriptions` (`LocalizedTextSchema`). |
| `defaultSortValue`, `followers` (raw array), `building`, `residence`, `__v` | Unused legacy Mongoose/sorting fields (`building[]` & `residence[]` had 0 docs). | Clean ES sort rank + `propertyfollowsubscriptions` / `users.buyerProfile.savedProjectIds`. |

---

## 2. `home_designs` (Extracted from `newprojects`)

| Removed Field(s) | Reason for Removal | Replacement in v2 |
| :--- | :--- | :--- |
| **30+ Boolean Feature Columns** (`privateElevator`, `ceiling`, `outdoorLingingRoom` [typo], `laundryRoom`, `convertibleDen`, `lockOutStudio`, `privatePool`, `homeAutomation`, `terraceBalcony`, `panoramicView`, `oceanView`, `lakeView`, `waterView`, `coveredGarage`, `gameRoom`, `spaTubs`, `rainShowers`, `privateGarden`, `bbqArea`, `isAmenity`, `infinityPool`, `washer`, `dryer`, `gym`, `assignedParking`, `staffRoom`, `fullyFurnished`, `mediaRoom`, `trayCeiling`) | Schema bloat repeated across every floor plan, building, and residence; forced code changes for new amenities. | Single `features: string[]` enum/key array. |
| `numberOfBeds: string`, `bath: string`, `maxNumberOfBeds: string`, `maxBath: string` | String types broke numeric range queries (`2–4 beds`). | Numeric `specs: { bedsMin, bedsMax, bathsMin, bathsMax, halfBaths, garageMin, garageMax, sqftMin, stories }`. |
| `descriptionEN..ZH` (8 flat fields) | Redundant flat columns. | `descriptions: Record<Locale, string>`. |
| `isShowProject` | Ambiguous legacy boolean name. | `showOnProjectPage: boolean`. |
| `properties: [{ _id, title }]` | Untyped reference wrapper. | `collectionIds: string[]` + `collectionLabels: string[]`. |

---

## 3. `users` (149 root keys → Clean Role-Scoped `users`)

| Removed Field(s) | Reason for Removal | Replacement in v2 |
| :--- | :--- | :--- |
| **25+ Flat SSO Columns** (`orraAssociationId`, `orraMemberMlsId`, `orraSub`, `orraIat`, `orraExp`, `orraAud`, `orraIss`, `orraOfficeId`, `orraMlsId`, `orraCompanyName`, `orraMemberOf`, `orraMemberNationalAssociationId`, `orraMemberLoginId`, `orraBrokerName`, `orraPicture`, `orraFirstTimeLogin`, `maimiFirstTimeLogin`, `hasLoggedInAsU`, `hasLoggedInAsMiami`, `hasLoggedInAsO`, `isRALSC`, `sub`, `aud`, `iss`, `associationId`, `loginId`, `officeId`) | Stamped 25+ ORRA/Miami JWT claims onto all 31,013 user documents regardless of whether they used SSO. | Optional `sso: { provider, loginId, associationId, officeId, memberMlsId, ... }` subdocument (present only for SSO users). |
| **Legacy Mobile/Social/Push & Unused Junk** (`fbId`, `fbPicture`, `googleId`, `googlePicture`, `socialType`, `activePicture`, `signupMode`, `sockets`, `loginDeviceId`, `loginDeviceToken`, `loginDeviceType`, `registerDeviceId`, `registerDeviceToken`, `registerDeviceType`, `pushNotification`, `emailVerifyToken`, `registerIp`, `loginIp`, `isChangedPassword`, `mobilePrefix`, `mobile`, `referentMobile`, `phoneCountryName`, `officeCountryName`, `vatNumber`, `dob`, `gender`, `currency`, `lat`, `lng`, `DMGID`, `subOwner`, `lennarIframeLanguage`, `builderNewsletter`, `group`, `manager`, `__v`) | Verified `0` active code refs in `NEOHOMEPAGE` (legacy mobile app, socket.io, unused demographics, or superseded by `userType`/`email_verification_tokens`/`referentPhone`). | Removed (`emailVerifyToken` lives in `email_verification_tokens`). |
| `settings` (untyped catch-all bag) + `neoAnalyticsEvents` inside `settings` | Dumping ground mixing agent iframe preferences, PM flags, buyer saved items, and unbounded embedded `neoAnalyticsEvents` arrays. | Active fields promoted flat as optional keys on `users` (`companyName`, `landingUniqueCode`, `isViewAll`, `isUnlockPro`, `savedProjectIds[]`, `iframeLandingConfig`, etc.); analytics removed (`analytics_events`). |
| `userType` + `adminType` + `role` + `role_type` | 18 conflicting combinations across `users` (`userType: 2` used for both Builders and PMs; `role: 3` vs `"agent"`). | Single canonical `userType` enum (`super_admin`, `admin`, `project_manager`, `builder`, `nhc`, `broker`, `agent`, `buyer`). |
| `favourites`, `favouriteSnapshots`, `projectFollow` | Split saved homes/follows across 3 fields. | Consolidated into `savedProjectIds[]` + `savedListingIds[]` (alongside `propertyfollowsubscriptions`). |

---

## 4. `areas`, `cities`, `seocategorylocalitycities`, `agentstcs`, `builderstcs`

| Collection | Removed / Fixed Fields | Reason |
| :--- | :--- | :--- |
| `areas` | `locations[].zipCode: number` → **`string`**; drop `areaSlug` ambiguity | Numeric `zipCode` corrupted Northeast US zip codes with leading zeroes (`02138`). Added `canonicalSlug`. |
| `cities` | `descriptionEN..DE` (8 flat fields), `__v` | Replaced by `descriptions` map; added `canonicalSlug` and `stateCode`. |
| `seocategorylocalitycities` | `descriptionEN..DE` (8 flat fields), `__v` | Replaced by `descriptions` map. |
| `agentstcs`, `builderstcs` | `descriptionEN..ZH` (8 flat fields), `__v` | Replaced by `descriptions` map. |

---

## 5. Lead, Billing, XML & CMS Collections (Standard Cleanup Across All Retained Collections)

Across `contactus`, `whatsappcontacts`, `downloadavailabilities`, `projectnewsletters`, `usersubscriptions`, `adminsubscriptions`, `transactions`, `buildertransactions`, `coupons`, `usagecoupons`, `buildersxmls`, `agentsxmls`, `usersxmls`, `buildertemplates`, `carousellogos`, `youtubelogos`, `iframewhitelists`:
1. **Removed `__v`:** Mongoose version key is obsolete with the native MongoDB driver.
2. **Unified Dual Timestamps (`created_at` + `createdAt`, `updated_at` + `updatedAt`):** Standardized on native BSON `Date` `createdAt` & `updatedAt` (keeping `created_at` only on `analytics_events` for beacon compatibility).
3. **Unified Soft-Delete Flag (`digitalDelete` → `isDeleted`):** Clear boolean `isDeleted` (default `false`), except `analytics_events` (`digital_delete`).
4. **Removed Unused Payment/Auth Legacy Fields:** `transactions.transactionResponse` (raw Authorize.Net dump), `usersxmls.password` (plaintext/legacy XML import password field—never store raw passwords in import logs!).
