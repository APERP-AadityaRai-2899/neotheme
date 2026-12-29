import { Schema, model, models, type Model, type Types } from 'mongoose';
import {
  DevelopmentAmenitySchema,
  GeoLocationSchema,
  LocalizedTextSchema,
  NamedImageSchema,
  PROJECT_STATUSES,
  type DevelopmentAmenity,
  type GeoLocation,
  type LocalizedText,
  type NamedImage,
  type ProjectStatus,
} from './common';

export const COLLECTION = 'newprojects' as const;

export const PROJECT_CATEGORIES = ['Community', 'Building', 'SingleHome', 'ScatteredLots'] as const;
export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export const PROJECT_REVIEW_STATUSES = ['Default', 'Pending', 'Approved'] as const;
export type ProjectReviewStatus = (typeof PROJECT_REVIEW_STATUSES)[number];

export const PROPERTY_DISPLAY_METHODS = ['Marker', 'Grid'] as const;
export type PropertyDisplayMethod = (typeof PROPERTY_DISPLAY_METHODS)[number];

export const VIRTUAL_TOUR_TYPES = ['Matterport', 'PanoramicMap', 'Generic'] as const;
export type VirtualTourType = (typeof VIRTUAL_TOUR_TYPES)[number];

export const AVAILABLE_UNIT_STATUSES = ['QuickMoveIn', 'UnderConstruction'] as const;
export type AvailableUnitStatus = (typeof AVAILABLE_UNIT_STATUSES)[number];

export const SALES_CENTER_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;
export type SalesCenterDay = (typeof SALES_CENTER_DAYS)[number];

export interface ProjectPhase {
  id: string;
  name: string;
  slug?: string;
  status?: ProjectStatus;
  descriptions: LocalizedText;
  isSoldOut: boolean;
  isAmenity: boolean;
  hideHomeDesigns: boolean;
  heroImageUrl?: string;
  galleryImageUrls: string[];
  sitePlanUrl?: string;
  sitePlanFileName?: string;
  homeDesignsSectionName?: string;
  floorPlanLineNames?: string[];
  developmentAmenities?: DevelopmentAmenity[];
  virtualTourType?: VirtualTourType;
  virtualTourCode?: string;
  videoEmbedUrl?: string;
  interactiveSitePlanEmbedUrl?: string;
}

export interface ProjectCollectionAvailableUnit {
  id: string;
  unitLabel?: string;
  propertyType?: string;
  beds?: number;
  baths?: number;
  garage?: number;
  areaSqft?: number;
  price?: number;
  newPrice?: number;
  status?: AvailableUnitStatus;
  availableCount?: number;
  moveInDate?: string;
  description?: string;
  photoUrl?: string;
  additionalInfo?: string;
  sourceBuilder?: string;
  sourceFingerprint?: string;
  sourceStatus?: string;
  sourceUrl?: string;
  externalSpecNumber?: string;
}

export interface ProjectCollection {
  id: string;
  name: string;
  linkedPhaseId?: string;
  descriptions: LocalizedText;
  status?: ProjectStatus;
  propertyType?: string;
  totalUnits?: number;
  soldUnits?: number;
  bedsMin?: number;
  bedsMax?: number;
  bathMin?: number;
  bathMax?: number;
  garageMin?: number;
  garageMax?: number;
  price?: number;
  areaFrom?: number;
  soldOut?: boolean;
  showOnProjectPage?: boolean;
  quickMoveIn?: boolean;
  manualOverride?: boolean;
  homeFeatures?: string[];
  heroImageUrl?: string;
  galleryImageUrls?: string[];
  sitePlanUrl?: string;
  sitePlanFileName?: string;
  sitePlanImages?: NamedImage[];
  floorPlanImages?: NamedImage[];
  exteriorImages?: NamedImage[];
  availableUnits?: ProjectCollectionAvailableUnit[];
  videoEmbedUrl?: string;
  virtualTourType?: VirtualTourType;
  virtualTourCode?: string;
}

export interface ProjectDocumentFile {
  id: string;
  fileName: string;
  url: string;
  uploadedAt?: Date;
}

export interface ProjectDocumentSection {
  id: string;
  name: string;
  files: ProjectDocumentFile[];
}

export interface ProjectAgentDocument {
  url: string;
  name: string;
  fileType?: string;
  tabTitle?: string;
}

export interface SalesCenterDayRow {
  day: SalesCenterDay;
  startHour?: number | null;
  endHour?: number | null;
  breakStartHour?: number | null;
  breakEndHour?: number | null;
  closed: boolean;
}

export interface SalesCenter {
  addressLine: string;
  lat?: number | null;
  lng?: number | null;
  timezoneId?: string | null;
  timezoneLabel?: string | null;
  weekly: SalesCenterDayRow[];
}

export interface ForAgentsOnly {
  usAgentCommissionPercent?: number | null;
  internationalAgentCommissionPercent?: number | null;
  notesForAgentsHtml?: string | null;
}

export interface ProjectPromotion {
  promoType?: string;
  promoHeadline?: string;
  promoDescription?: string;
  promoStartDate?: Date;
  promoEndDate?: Date;
  promoURL?: string;
}

export interface PhaseFinancingPromo {
  eyebrow?: string | null;
  headline: string;
  body?: string | null;
  primaryCtaLabel?: string | null;
  primaryCtaHref?: string | null;
  secondaryCtaLabel?: string | null;
  secondaryCtaHref?: string | null;
}

export interface XmlFeedAnnouncementItem {
  date?: string | null;
  title: string;
  description?: string | null;
}

export interface ProjectChangeHistoryEntry {
  id: string;
  at: Date;
  by?: string | null;
  summary?: string | null;
}

export interface NewProject {
  _id: Types.ObjectId;
  title: string;
  canonicalSlug: string;
  redirectSlugs: string[];
  category: ProjectCategory;
  status: ProjectStatus;
  reviewStatus: ProjectReviewStatus;
  isVisible: boolean;
  isOnline: boolean;
  digitalDelete: boolean;

  builder?: Types.ObjectId | null;
  builderName: string;
  owner?: Types.ObjectId | null;
  createdByProjectManager?: Types.ObjectId | null;
  managers: Types.ObjectId[];
  city?: Types.ObjectId | null;
  area?: Types.ObjectId | null;

  location: GeoLocation & { area?: string };
  mapConfig?: {
    lat?: number;
    lng?: number;
    zoom?: number;
    embedUrl?: string;
  };

  specsSummary?: {
    startingPrice?: number;
    floors?: number;
    totalAreaSqft?: number;
    totalUnits?: number;
    soldUnits?: number;
    availableUnits?: number;
    hideSoldUnits: boolean;
    showSalesProgress: boolean;
    expectedCompletion?: string;
  };
  isShortTerm: boolean;
  isEb5Approved: boolean;
  propertyDisplayMethod: PropertyDisplayMethod;
  homeDesignsSectionName?: string;

  usesPhases: boolean;
  phases: ProjectPhase[];
  collections: ProjectCollection[];

  descriptions: LocalizedText;
  seoDescriptions: LocalizedText;
  agentDescriptions: LocalizedText;
  richTextLocaleOverrides?: Map<string, LocalizedText>;
  supportLanguages: string[];

  media: {
    heroImageUrl?: string;
    logoUrl?: string;
    galleryImageUrls: string[];
    planimetryUrl?: string;
    sitePlanUrl?: string;
    sitePlanFileName?: string;
    buildingFloorPlans?: NamedImage[];
    videoBannerUrl?: string;
    videoEmbedUrl?: string;
    videoUrls: string[];
    virtualTourType?: VirtualTourType;
    virtualTourCode?: string;
    virtualTourMatterport?: string;
    virtualTourPanoramicMap?: string;
    virtualTourGeneric?: string;
  };

  developmentAmenities: DevelopmentAmenity[];
  documentSections: ProjectDocumentSection[];
  agentDocuments: ProjectAgentDocument[];

  salesContact: {
    contactPersonName?: string;
    email?: string;
    phone?: string;
    phoneCountryCode?: string;
    whatsapp?: string;
    whatsappCountryCode?: string;
    hours?: string;
  };
  salesCenter?: SalesCenter;
  forAgentsOnly?: ForAgentsOnly;
  promotions: ProjectPromotion[];
  phaseFinancingPromo?: PhaseFinancingPromo;
  xmlFeeds?: {
    offersEventsUrl?: string;
    specialAnnouncementsUrl?: string;
    offersEventsItems?: XmlFeedAnnouncementItem[];
    specialAnnouncementsItems?: XmlFeedAnnouncementItem[];
  };

  subscription: {
    tier: 1 | 2 | 3 | 4;
    previousTier?: 1 | 2 | 3 | 4;
    planLabel?: string;
    phaseLeadActive: boolean;
    subscriptionBrought: boolean;
    adminProEndDate?: Date | null;
    activateBuilderClaimBanner: boolean;
  };

  sourceUrl?: string;
  officialWebsiteUrl?: string;
  publicProjectUrl?: string;
  publicFloorPlanUrl?: string;
  lastSaveCollectionsUpdatedCount?: number | null;
  lastSaveHomeDesignsUpdatedCount?: number | null;
  externalIds: {
    legacyNeo1ProjectType?: number;
    dnum?: string;
    snum?: string;
    cnumForNoCollection?: string;
    sourceCommunityId?: string;
  };
  changeHistory: ProjectChangeHistoryEntry[];
  lastUpdatedBy?: Types.ObjectId | null;
  createdAt: Date;
  updatedAt: Date;
}

const ProjectCollectionAvailableUnitSchema = new Schema<ProjectCollectionAvailableUnit>(
  {
    id: { type: String, required: true },
    unitLabel: { type: String },
    propertyType: { type: String },
    beds: { type: Number },
    baths: { type: Number },
    garage: { type: Number },
    areaSqft: { type: Number },
    price: { type: Number },
    newPrice: { type: Number },
    status: { type: String, enum: AVAILABLE_UNIT_STATUSES },
    availableCount: { type: Number },
    moveInDate: { type: String },
    description: { type: String },
    photoUrl: { type: String },
    additionalInfo: { type: String },
    sourceBuilder: { type: String },
    sourceFingerprint: { type: String },
    sourceStatus: { type: String },
    sourceUrl: { type: String },
    externalSpecNumber: { type: String },
  },
  { _id: false },
);

const ProjectPhaseSchema = new Schema<ProjectPhase>(
  {
    id: { type: String, required: true },
    name: { type: String, required: true },
    slug: { type: String },
    status: { type: String, enum: PROJECT_STATUSES },
    descriptions: { type: LocalizedTextSchema, default: () => ({}) },
    isSoldOut: { type: Boolean, default: false },
    isAmenity: { type: Boolean, default: false },
    hideHomeDesigns: { type: Boolean, default: false },
    heroImageUrl: { type: String },
    galleryImageUrls: { type: [String], default: [] },
    sitePlanUrl: { type: String },
    sitePlanFileName: { type: String },
    homeDesignsSectionName: { type: String },
    floorPlanLineNames: { type: [String] },
    developmentAmenities: { type: [DevelopmentAmenitySchema] },
    virtualTourType: { type: String, enum: VIRTUAL_TOUR_TYPES },
    virtualTourCode: { type: String },
    videoEmbedUrl: { type: String },
    interactiveSitePlanEmbedUrl: { type: String },
  },
  { _id: false },
);

const ProjectCollectionSchema = new Schema<ProjectCollection>(
  {
    id: { type: String, required: true },
    name: { type: String, required: true },
    linkedPhaseId: { type: String },
    descriptions: { type: LocalizedTextSchema, default: () => ({}) },
    status: { type: String, enum: PROJECT_STATUSES },
    propertyType: { type: String },
    totalUnits: { type: Number },
    soldUnits: { type: Number },
    bedsMin: { type: Number },
    bedsMax: { type: Number },
    bathMin: { type: Number },
    bathMax: { type: Number },
    garageMin: { type: Number },
    garageMax: { type: Number },
    price: { type: Number },
    areaFrom: { type: Number },
    soldOut: { type: Boolean },
    showOnProjectPage: { type: Boolean },
    quickMoveIn: { type: Boolean },
    manualOverride: { type: Boolean },
    homeFeatures: { type: [String] },
    heroImageUrl: { type: String },
    galleryImageUrls: { type: [String] },
    sitePlanUrl: { type: String },
    sitePlanFileName: { type: String },
    sitePlanImages: { type: [NamedImageSchema] },
    floorPlanImages: { type: [NamedImageSchema] },
    exteriorImages: { type: [NamedImageSchema] },
    availableUnits: { type: [ProjectCollectionAvailableUnitSchema] },
    videoEmbedUrl: { type: String },
    virtualTourType: { type: String, enum: VIRTUAL_TOUR_TYPES },
    virtualTourCode: { type: String },
  },
  { _id: false },
);

const ProjectDocumentFileSchema = new Schema<ProjectDocumentFile>(
  {
    id: { type: String, required: true },
    fileName: { type: String, required: true },
    url: { type: String, required: true },
    uploadedAt: { type: Date },
  },
  { _id: false },
);

const ProjectDocumentSectionSchema = new Schema<ProjectDocumentSection>(
  {
    id: { type: String, required: true },
    name: { type: String, required: true },
    files: { type: [ProjectDocumentFileSchema], default: [] },
  },
  { _id: false },
);

const ProjectAgentDocumentSchema = new Schema<ProjectAgentDocument>(
  {
    url: { type: String, required: true },
    name: { type: String, required: true },
    fileType: { type: String },
    tabTitle: { type: String },
  },
  { _id: false },
);

const SalesCenterDayRowSchema = new Schema<SalesCenterDayRow>(
  {
    day: { type: String, enum: SALES_CENTER_DAYS, required: true },
    startHour: { type: Number, default: null },
    endHour: { type: Number, default: null },
    breakStartHour: { type: Number, default: null },
    breakEndHour: { type: Number, default: null },
    closed: { type: Boolean, default: false },
  },
  { _id: false },
);

const SalesCenterSchema = new Schema<SalesCenter>(
  {
    addressLine: { type: String, required: true },
    lat: { type: Number, default: null },
    lng: { type: Number, default: null },
    timezoneId: { type: String, default: null },
    timezoneLabel: { type: String, default: null },
    weekly: { type: [SalesCenterDayRowSchema], default: [] },
  },
  { _id: false },
);

const ForAgentsOnlySchema = new Schema<ForAgentsOnly>(
  {
    usAgentCommissionPercent: { type: Number, default: null },
    internationalAgentCommissionPercent: { type: Number, default: null },
    notesForAgentsHtml: { type: String, default: null },
  },
  { _id: false },
);

const ProjectPromotionSchema = new Schema<ProjectPromotion>(
  {
    promoType: { type: String },
    promoHeadline: { type: String },
    promoDescription: { type: String },
    promoStartDate: { type: Date },
    promoEndDate: { type: Date },
    promoURL: { type: String },
  },
  { _id: false },
);

const PhaseFinancingPromoSchema = new Schema<PhaseFinancingPromo>(
  {
    eyebrow: { type: String, default: null },
    headline: { type: String, required: true },
    body: { type: String, default: null },
    primaryCtaLabel: { type: String, default: null },
    primaryCtaHref: { type: String, default: null },
    secondaryCtaLabel: { type: String, default: null },
    secondaryCtaHref: { type: String, default: null },
  },
  { _id: false },
);

const XmlFeedAnnouncementItemSchema = new Schema<XmlFeedAnnouncementItem>(
  {
    date: { type: String, default: null },
    title: { type: String, required: true },
    description: { type: String, default: null },
  },
  { _id: false },
);

const ProjectChangeHistoryEntrySchema = new Schema<ProjectChangeHistoryEntry>(
  {
    id: { type: String, required: true },
    at: { type: Date, required: true },
    by: { type: String, default: null },
    summary: { type: String, default: null },
  },
  { _id: false },
);

const ProjectLocationSchema = new Schema(
  {
    type: { type: String, enum: ['Point'], default: 'Point', required: true },
    coordinates: { type: [Number], required: true },
    formattedAddress: { type: String, required: true },
    city: { type: String, required: true },
    county: { type: String },
    state: { type: String, required: true },
    stateCode: { type: String, required: true },
    country: { type: String, required: true },
    countryCode: { type: String, required: true },
    zipCode: { type: String, required: true },
    area: { type: String },
  },
  { _id: false },
);

export const NewProjectSchema = new Schema<NewProject>(
  {
    title: { type: String, required: true, trim: true },
    canonicalSlug: { type: String, required: true, trim: true },
    redirectSlugs: { type: [String], default: [] },
    category: { type: String, enum: PROJECT_CATEGORIES, required: true },
    status: { type: String, enum: PROJECT_STATUSES, required: true },
    reviewStatus: { type: String, enum: PROJECT_REVIEW_STATUSES, default: 'Default', required: true },
    isVisible: { type: Boolean, default: false, required: true },
    isOnline: { type: Boolean, default: false, required: true },
    digitalDelete: { type: Boolean, default: false, required: true },

    builder: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    builderName: { type: String, required: true },
    owner: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    createdByProjectManager: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    managers: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    city: { type: Schema.Types.ObjectId, ref: 'City', default: null },
    area: { type: Schema.Types.ObjectId, ref: 'Area', default: null },

    location: { type: ProjectLocationSchema, required: true },
    mapConfig: {
      lat: { type: Number },
      lng: { type: Number },
      zoom: { type: Number },
      embedUrl: { type: String },
    },

    specsSummary: {
      startingPrice: { type: Number },
      floors: { type: Number },
      totalAreaSqft: { type: Number },
      totalUnits: { type: Number },
      soldUnits: { type: Number },
      availableUnits: { type: Number },
      hideSoldUnits: { type: Boolean, default: false },
      showSalesProgress: { type: Boolean, default: false },
      expectedCompletion: { type: String },
    },
    isShortTerm: { type: Boolean, default: false, required: true },
    isEb5Approved: { type: Boolean, default: false, required: true },
    propertyDisplayMethod: { type: String, enum: PROPERTY_DISPLAY_METHODS, default: 'Grid', required: true },
    homeDesignsSectionName: { type: String },

    usesPhases: { type: Boolean, default: false, required: true },
    phases: { type: [ProjectPhaseSchema], default: [] },
    collections: { type: [ProjectCollectionSchema], default: [] },

    descriptions: { type: LocalizedTextSchema, default: () => ({}) },
    seoDescriptions: { type: LocalizedTextSchema, default: () => ({}) },
    agentDescriptions: { type: LocalizedTextSchema, default: () => ({}) },
    richTextLocaleOverrides: { type: Map, of: LocalizedTextSchema },
    supportLanguages: { type: [String], default: [] },

    media: {
      heroImageUrl: { type: String },
      logoUrl: { type: String },
      galleryImageUrls: { type: [String], default: [] },
      planimetryUrl: { type: String },
      sitePlanUrl: { type: String },
      sitePlanFileName: { type: String },
      buildingFloorPlans: { type: [NamedImageSchema] },
      videoBannerUrl: { type: String },
      videoEmbedUrl: { type: String },
      videoUrls: { type: [String], default: [] },
      virtualTourType: { type: String, enum: VIRTUAL_TOUR_TYPES },
      virtualTourCode: { type: String },
      virtualTourMatterport: { type: String },
      virtualTourPanoramicMap: { type: String },
      virtualTourGeneric: { type: String },
    },

    developmentAmenities: { type: [DevelopmentAmenitySchema], default: [] },
    documentSections: { type: [ProjectDocumentSectionSchema], default: [] },
    agentDocuments: { type: [ProjectAgentDocumentSchema], default: [] },

    salesContact: {
      contactPersonName: { type: String },
      email: { type: String },
      phone: { type: String },
      phoneCountryCode: { type: String },
      whatsapp: { type: String },
      whatsappCountryCode: { type: String },
      hours: { type: String },
    },
    salesCenter: { type: SalesCenterSchema },
    forAgentsOnly: { type: ForAgentsOnlySchema },
    promotions: { type: [ProjectPromotionSchema], default: [] },
    phaseFinancingPromo: { type: PhaseFinancingPromoSchema },
    xmlFeeds: {
      offersEventsUrl: { type: String },
      specialAnnouncementsUrl: { type: String },
      offersEventsItems: { type: [XmlFeedAnnouncementItemSchema] },
      specialAnnouncementsItems: { type: [XmlFeedAnnouncementItemSchema] },
    },

    subscription: {
      tier: { type: Number, enum: [1, 2, 3, 4], default: 1, required: true },
      previousTier: { type: Number, enum: [1, 2, 3, 4] },
      planLabel: { type: String },
      phaseLeadActive: { type: Boolean, default: false, required: true },
      subscriptionBrought: { type: Boolean, default: false, required: true },
      adminProEndDate: { type: Date, default: null },
      activateBuilderClaimBanner: { type: Boolean, default: false, required: true },
    },

    sourceUrl: { type: String },
    officialWebsiteUrl: { type: String },
    publicProjectUrl: { type: String },
    publicFloorPlanUrl: { type: String },
    lastSaveCollectionsUpdatedCount: { type: Number, default: null },
    lastSaveHomeDesignsUpdatedCount: { type: Number, default: null },
    externalIds: {
      legacyNeo1ProjectType: { type: Number },
      dnum: { type: String },
      snum: { type: String },
      cnumForNoCollection: { type: String },
      sourceCommunityId: { type: String },
    },
    changeHistory: { type: [ProjectChangeHistoryEntrySchema], default: [] },
    lastUpdatedBy: { type: Schema.Types.ObjectId, ref: 'User', default: null },
  },
  { timestamps: true, collection: COLLECTION },
);

NewProjectSchema.index(
  { canonicalSlug: 1 },
  {
    unique: true,
    partialFilterExpression: { digitalDelete: false, canonicalSlug: { $type: 'string' } },
    name: 'uniq_active_canonicalSlug',
  },
);
NewProjectSchema.index({ redirectSlugs: 1 }, { name: 'idx_redirectSlugs' });
NewProjectSchema.index(
  { digitalDelete: 1, isVisible: 1, 'location.stateCode': 1, updatedAt: -1 },
  { name: 'idx_admin_scope_state' },
);
NewProjectSchema.index({ builder: 1, digitalDelete: 1 }, { name: 'idx_builder' });
NewProjectSchema.index({ managers: 1, digitalDelete: 1 }, { name: 'idx_managers' });
NewProjectSchema.index({ 'location.coordinates': '2dsphere' }, { name: 'geo_coordinates_2dsphere' });

export const NewProjectModel =
  (models.NewProject as Model<NewProject>) || model<NewProject>('NewProject', NewProjectSchema);
