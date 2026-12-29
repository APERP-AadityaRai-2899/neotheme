import { z } from 'zod';
import { LocalizedTextSchema, NamedImageSchema, ObjectIdSchema, type ModelIndexDef } from './common';
import { ProjectStatusSchema } from './newprojects';

export const COLLECTION = 'home_designs' as const;

export const AvailableUnitSchema = z.object({
  id: z.string(),
  unitLabel: z.string().optional(),
  propertyType: z.string().optional(),
  beds: z.number().optional(),
  baths: z.number().optional(),
  garage: z.number().optional(),
  areaSqft: z.number().optional(),
  price: z.number().optional(),
  newPrice: z.number().optional(),
  status: z.enum(['quick_move_in', 'under_construction']).optional(),
  availableCount: z.number().optional(),
  moveInDate: z.string().optional(),
  description: z.string().optional(),
  photoUrl: z.string().optional(),
  sourceSpecId: z.number().optional(),
  additionalInfo: z.string().optional(),
  sourceBuilder: z.string().optional(),
  sourceFingerprint: z.string().optional(),
  sourceStatus: z.string().optional(),
  sourceUrl: z.string().optional(),
  externalSpecNumber: z.string().optional(),
});

export const HomeDesignSchema = z.object({
  _id: ObjectIdSchema,
  legacyEntryId: z.string().optional(),
  projectId: ObjectIdSchema,
  entityKind: z.enum(['home_design', 'building', 'residence']),
  phaseId: z.string().nullable().optional(),
  collectionIds: z.array(z.string()),
  collectionLabels: z.array(z.string()),
  title: z.string().min(1),
  canonicalSlug: z.string().min(1),
  redirectSlugs: z.array(z.string()),
  status: ProjectStatusSchema,
  propertyType: z.string().optional(),
  showOnProjectPage: z.boolean(),
  isSoldOut: z.boolean(),
  soldOutViaCollection: z.string().nullable().optional(),
  isQuickMoveIn: z.boolean(),
  isUnderConstruction: z.boolean(),

  specs: z.object({
    bedsMin: z.number().optional(),
    bedsMax: z.number().optional(),
    bathsMin: z.number().optional(),
    bathsMax: z.number().optional(),
    halfBaths: z.number().optional(),
    garageMin: z.number().optional(),
    garageMax: z.number().optional(),
    sqftMin: z.number().optional(),
    stories: z.number().optional(),
    masterBedLocation: z.string().optional(),
    totalUnits: z.number().optional(),
    unitsAvailable: z.number().optional(),
    unitsSold: z.number().optional(),
    side: z.union([z.literal(1), z.literal(2), z.literal(3)]).nullable().optional(),
  }),
  pricing: z.object({
    price: z.number().optional(),
    specialOfferAmount: z.number().optional(),
    specialOfferEndDate: z.date().nullable().optional(),
  }),
  features: z.array(z.string()),
  amenities: z.array(z.record(z.string(), z.unknown())),
  descriptions: LocalizedTextSchema,
  media: z.object({
    heroImageUrl: z.string().optional(),
    galleryImageUrls: z.array(z.string()),
    floorPlanImages: z.array(NamedImageSchema),
    exteriorImages: z.array(NamedImageSchema),
    videoEmbedUrl: z.string().optional(),
    videoUrls: z.array(z.string()),
    virtualTourType: z.enum(['matterport', 'generic']).nullable().optional(),
    virtualTourCode: z.string().optional(),
    interactiveFloorplanUrl: z.string().optional(),
    interactiveSitePlanEmbedUrl: z.string().optional(),
  }),
  availableHomesSectionTitle: z.string().optional(),
  availableUnits: z.array(AvailableUnitSchema),
  hortonSource: z.record(z.string(), z.unknown()).optional(),
  sourcePlanId: z.number().optional(),
  externalIds: z.object({ pnum: z.string().optional(), cnum: z.string().optional() }).optional(),
  isDeleted: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type HomeDesignDoc = z.infer<typeof HomeDesignSchema>;

export const HOME_DESIGNS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { projectId: 1, isDeleted: 1, isSoldOut: 1 }, options: { name: 'idx_project_plans' } },
  { collection: COLLECTION, spec: { canonicalSlug: 1 }, options: { sparse: true, name: 'idx_plan_slug' } },
  { collection: COLLECTION, spec: { projectId: 1, 'hortonSource.planNumber': 1 }, options: { sparse: true, name: 'idx_horton_plan' } },
  { collection: COLLECTION, spec: { isQuickMoveIn: 1, isDeleted: 1, 'pricing.price': 1 }, options: { name: 'idx_qmi_price' } },
];
