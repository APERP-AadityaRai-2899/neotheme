import { z } from 'zod';
import {
  DevelopmentAmenitySchema,
  GeoLocationSchema,
  LocalizedTextSchema,
  NamedImageSchema,
  ObjectIdSchema,
  type ModelIndexDef,
} from './common';

export const COLLECTION = 'newprojects' as const;

export const ProjectCategorySchema = z.enum(['Community', 'Building', 'Single Home', 'Scattered Lots']);
export const ProjectStatusSchema = z.enum(['pre_construction', 'under_construction', 'available_now']);
export const ProjectReviewStatusSchema = z.enum(['default', 'pending', 'approved']);

export const ProjectPhaseSchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string().optional(),
  status: z.string().optional(),
  descriptions: LocalizedTextSchema,
  isSoldOut: z.boolean().default(false),
  isAmenity: z.boolean().default(false),
  hideHomeDesigns: z.boolean().default(false),
  heroImageUrl: z.string().optional(),
  galleryImageUrls: z.array(z.string()).default([]),
  sitePlanUrl: z.string().optional(),
  sitePlanFileName: z.string().optional(),
  homeDesignsSectionName: z.string().optional(),
  floorPlanLineNames: z.array(z.string()).optional(),
  developmentAmenities: z.array(DevelopmentAmenitySchema).optional(),
  virtualTourType: z.string().optional(),
  virtualTourCode: z.string().optional(),
  videoEmbedUrl: z.string().optional(),
  interactiveSitePlanEmbedUrl: z.string().optional(),
});

export const ProjectCollectionSchema = z.object({
  id: z.string(),
  name: z.string(),
  linkedPhaseId: z.string().optional(),
  descriptions: LocalizedTextSchema,
  status: ProjectStatusSchema.optional(),
  propertyType: z.string().optional(),
  totalUnits: z.number().optional(),
  soldUnits: z.number().optional(),
  bedsMin: z.number().optional(),
  bedsMax: z.number().optional(),
  bathMin: z.number().optional(),
  bathMax: z.number().optional(),
  garageMin: z.number().optional(),
  garageMax: z.number().optional(),
  price: z.number().optional(),
  areaFrom: z.number().optional(),
  soldOut: z.boolean().optional(),
  showOnProjectPage: z.boolean().optional(),
  quickMoveIn: z.boolean().optional(),
  manualOverride: z.boolean().optional(),
  homeFeatures: z.array(z.string()).optional(),
  heroImageUrl: z.string().optional(),
  galleryImageUrls: z.array(z.string()).optional(),
  sitePlanUrl: z.string().optional(),
  sitePlanFileName: z.string().optional(),
  sitePlanImages: z.array(NamedImageSchema).optional(),
  floorPlanImages: z.array(NamedImageSchema).optional(),
  exteriorImages: z.array(NamedImageSchema).optional(),
  availableUnits: z.array(z.record(z.string(), z.unknown())).optional(),
  videoEmbedUrl: z.string().optional(),
  virtualTourType: z.string().optional(),
  virtualTourCode: z.string().optional(),
});

export const NewProjectSchema = z.object({
  _id: ObjectIdSchema,
  title: z.string().min(1),
  canonicalSlug: z.string().min(1),
  redirectSlugs: z.array(z.string()),
  category: ProjectCategorySchema,
  status: ProjectStatusSchema,
  reviewStatus: ProjectReviewStatusSchema,
  isVisible: z.boolean(),
  isOnline: z.boolean(),
  isDeleted: z.boolean(),

  builderId: ObjectIdSchema.nullable().optional(),
  builderName: z.string(),
  ownerId: ObjectIdSchema.nullable().optional(),
  createdByProjectManagerId: ObjectIdSchema.nullable().optional(),
  managerIds: z.array(ObjectIdSchema),
  cityId: ObjectIdSchema.nullable().optional(),
  areaId: ObjectIdSchema.nullable().optional(),

  location: GeoLocationSchema.extend({ area: z.string().optional() }),
  mapConfig: z
    .object({
      lat: z.number().optional(),
      lng: z.number().optional(),
      zoom: z.number().optional(),
      embedUrl: z.string().optional(),
    })
    .optional(),

  specsSummary: z
    .object({
      startingPrice: z.number().optional(),
      floors: z.number().optional(),
      totalAreaSqft: z.number().optional(),
      totalUnits: z.number().optional(),
      soldUnits: z.number().optional(),
      availableUnits: z.number().optional(),
      hideSoldUnits: z.boolean(),
      showSalesProgress: z.boolean(),
      expectedCompletion: z.string().optional(),
    })
    .optional(),
  isShortTerm: z.boolean(),
  isEb5Approved: z.boolean(),
  propertyDisplayMethod: z.enum(['marker', 'grid']),
  homeDesignsSectionName: z.string().optional(),

  usesPhases: z.boolean(),
  phases: z.array(ProjectPhaseSchema),
  collections: z.array(ProjectCollectionSchema),

  descriptions: LocalizedTextSchema,
  seoDescriptions: LocalizedTextSchema,
  agentDescriptions: LocalizedTextSchema,
  richTextLocaleOverrides: z.record(z.string(), z.record(z.string(), z.string())).optional(),
  supportLanguages: z.array(z.string()),

  media: z.object({
    heroImageUrl: z.string().optional(),
    logoUrl: z.string().optional(),
    galleryImageUrls: z.array(z.string()),
    planimetryUrl: z.string().optional(),
    sitePlanUrl: z.string().optional(),
    sitePlanFileName: z.string().optional(),
    buildingFloorPlans: z.array(NamedImageSchema).optional(),
    videoBannerUrl: z.string().optional(),
    videoEmbedUrl: z.string().optional(),
    videoUrls: z.array(z.string()),
    virtualTourType: z.enum(['matterport', 'panoramic_map', 'generic']).optional(),
    virtualTourCode: z.string().optional(),
    virtualTourMatterport: z.string().optional(),
    virtualTourPanoramicMap: z.string().optional(),
    virtualTourGeneric: z.string().optional(),
  }),

  developmentAmenities: z.array(DevelopmentAmenitySchema),
  documentSections: z.array(z.record(z.string(), z.unknown())),
  agentDocuments: z.array(z.record(z.string(), z.unknown())),

  salesContact: z.object({
    contactPersonName: z.string().optional(),
    email: z.string().optional(),
    phone: z.string().optional(),
    phoneCountryCode: z.string().optional(),
    whatsapp: z.string().optional(),
    whatsappCountryCode: z.string().optional(),
    hours: z.string().optional(),
  }),
  salesCenter: z.record(z.string(), z.unknown()).optional(),
  forAgentsOnly: z.record(z.string(), z.unknown()).optional(),
  promotions: z.array(z.record(z.string(), z.unknown())),
  phaseFinancingPromo: z.record(z.string(), z.unknown()).optional(),
  xmlFeeds: z
    .object({
      offersEventsUrl: z.string().optional(),
      specialAnnouncementsUrl: z.string().optional(),
      offersEventsItems: z.array(z.record(z.string(), z.unknown())).optional(),
      specialAnnouncementsItems: z.array(z.record(z.string(), z.unknown())).optional(),
    })
    .optional(),

  subscription: z.object({
    tier: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
    previousTier: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]).optional(),
    planLabel: z.string().optional(),
    phaseLeadActive: z.boolean(),
    subscriptionBrought: z.boolean(),
    adminProEndDate: z.date().nullable().optional(),
    activateBuilderClaimBanner: z.boolean(),
  }),

  sourceUrl: z.string().optional(),
  officialWebsiteUrl: z.string().optional(),
  publicProjectUrl: z.string().optional(),
  publicFloorPlanUrl: z.string().optional(),
  lastSaveCollectionsUpdatedCount: z.number().nullable().optional(),
  lastSaveHomeDesignsUpdatedCount: z.number().nullable().optional(),
  externalIds: z.object({
    legacyNeo1ProjectType: z.number().optional(),
    dnum: z.string().optional(),
    snum: z.string().optional(),
    cnumForNoCollection: z.string().optional(),
    sourceCommunityId: z.string().optional(),
  }),
  changeHistory: z.array(z.record(z.string(), z.unknown())),
  lastUpdatedBy: ObjectIdSchema.nullable().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type NewProjectDoc = z.infer<typeof NewProjectSchema>;

export const NEWPROJECTS_INDEXES: ModelIndexDef[] = [
  {
    collection: COLLECTION,
    spec: { canonicalSlug: 1 },
    options: {
      unique: true,
      partialFilterExpression: { isDeleted: false, canonicalSlug: { $type: 'string' } },
      name: 'uniq_active_canonicalSlug',
    },
  },
  { collection: COLLECTION, spec: { redirectSlugs: 1 }, options: { name: 'idx_redirectSlugs' } },
  { collection: COLLECTION, spec: { isDeleted: 1, isVisible: 1, 'location.stateCode': 1, updatedAt: -1 }, options: { name: 'idx_admin_scope_state' } },
  { collection: COLLECTION, spec: { builderId: 1, isDeleted: 1 }, options: { name: 'idx_builder' } },
  { collection: COLLECTION, spec: { managerIds: 1, isDeleted: 1 }, options: { name: 'idx_managers' } },
  { collection: COLLECTION, spec: { 'location.coordinates': '2dsphere' }, options: { name: 'geo_coordinates_2dsphere' } },
];
