import { Schema, model, models, type Model, type Types } from 'mongoose';
import {
  DevelopmentAmenitySchema,
  EmbeddedLegacyLocationSchema,
  GeoLocationSchema,
  LegacyMediaImageSchema,
  LocalizedTextSchema,
  NamedImageSchema,
  PlanimetryTagSchema,
  PROJECT_STATUSES,
  type DevelopmentAmenity,
  type EmbeddedLegacyLocation,
  type GeoLocation,
  type LegacyMediaImage,
  type LocalizedText,
  type NamedImage,
  type PlanimetryTag,
  type ProjectStatus,
} from './common';

export const COLLECTION = 'newprojects' as const;

export const PROJECT_CATEGORIES = ['Community', 'Building', 'SingleHome', 'ScatteredLots'] as const; // legacy projectType: 1 / 'Residential' -> Community, 2 / 'Building' -> Building, 3 / 'Scattered Lots' -> ScatteredLots (or Community)
export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export const PROJECT_REVIEW_STATUSES = ['Default', 'Pending', 'Approved'] as const; // legacy isProjectReviewed: 1 = Default (unreviewed), 2 = Pending, 3 = Approved
export type ProjectReviewStatus = (typeof PROJECT_REVIEW_STATUSES)[number];

export const PROPERTY_DISPLAY_METHODS = ['Marker', 'Grid'] as const;
export type PropertyDisplayMethod = (typeof PROPERTY_DISPLAY_METHODS)[number];

export const VIRTUAL_TOUR_TYPES = ['Matterport', 'PanoramicMap', 'Generic'] as const;
export type VirtualTourType = (typeof VIRTUAL_TOUR_TYPES)[number];

export const AVAILABLE_UNIT_STATUSES = ['QuickMoveIn', 'UnderConstruction'] as const;
export type AvailableUnitStatus = (typeof AVAILABLE_UNIT_STATUSES)[number];

export const SALES_CENTER_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;
export type SalesCenterDay = (typeof SALES_CENTER_DAYS)[number];

export interface ProjectPhase { // legacy: newprojects.zone[] | neo_admin_payload.projectPhases[]
  id: string; // legacy: zone[]._id | projectPhases[].id
  name: string; // legacy: zone[].title | projectPhases[].name
  slug?: string;
  status?: ProjectStatus; // legacy: zone[].status (0 = UnderConstruction, 1 = PreConstruction, 2 = AvailableNow)
  descriptions: LocalizedText; // legacy: zone[].descriptionEN..ZH
  isSoldOut: boolean; // legacy: zone[].soldOut
  isAmenity: boolean; // legacy: zone[].isAmenity
  hideHomeDesigns: boolean;
  heroImageUrl?: string;
  galleryImageUrls: string[]; // legacy: zone[].images[].original
  sitePlanUrl?: string; // legacy: zone[].planimetry[].original
  sitePlanFileName?: string;
  homeDesignsSectionName?: string;
  floorPlanLineNames?: string[];
  developmentAmenities?: DevelopmentAmenity[];
  virtualTourType?: VirtualTourType;
  virtualTourCode?: string;
  videoEmbedUrl?: string; // legacy: zone[].embededVideoLink
  interactiveSitePlanEmbedUrl?: string; // legacy: zone[].interactiveSitePlan
  planimetryTags?: PlanimetryTag[]; // legacy: zone[].planimetry[].tags
  buildingCount?: number; // legacy: zone[].building
  expectedCompletionDate?: Date | string | null; // legacy: zone[].date
  videoUrls?: string[]; // legacy: zone[].video[].original & zone[].videoLink[]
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

export interface ProjectCollection { // legacy: newprojects.level2Residences[] | zone[].residences[] | neo_admin_payload.collections[]
  id: string; // legacy: level2Residences[]._id | collections[].id
  name: string; // legacy: title | name
  slug?: string; // legacy: residenceSlugTitle
  linkedPhaseId?: string;
  descriptions: LocalizedText; // legacy: description, descriptionEN..ZH
  status?: ProjectStatus;
  propertyType?: string; // legacy: type | type.value
  totalUnits?: number;
  soldUnits?: number;
  bedsMin?: number; // legacy: numberOfBeds | bedsMin
  bedsMax?: number; // legacy: maxNumberOfBeds | bedsMax
  bathMin?: number; // legacy: bath | bathMin
  bathMax?: number; // legacy: maxBath | bathMax
  garageMin?: number; // legacy: carGarage | garageMin
  garageMax?: number; // legacy: maxCarGarage | garageMax
  price?: number;
  areaFrom?: number; // legacy: totalArea | areaFrom
  soldOut?: boolean;
  showOnProjectPage?: boolean; // legacy: isShowProject | showOnProjectPage
  quickMoveIn?: boolean; // legacy: isQuickMoveIn | quickMoveIn
  manualOverride?: boolean;
  homeFeatures?: string[]; // legacy: 30 boolean feature flags -> string[] keys
  heroImageUrl?: string;
  galleryImageUrls?: string[]; // legacy: images[].original
  sitePlanUrl?: string; // legacy: planimetry[0].original | sitePlanUrl
  sitePlanFileName?: string;
  sitePlanImages?: NamedImage[]; // legacy: level2Residences[].planimetry[]
  floorPlanImages?: NamedImage[];
  exteriorImages?: NamedImage[];
  availableUnits?: ProjectCollectionAvailableUnit[]; // legacy: units[] | availableUnits[]
  videoEmbedUrl?: string; // legacy: embededVideoLink | videoEmbedUrl
  virtualTourType?: VirtualTourType;
  virtualTourCode?: string; // legacy: virtualTour | mVirtualTour
  releaseDate?: Date | string | null; // legacy: residenceDate | buildingDate
  location?: EmbeddedLegacyLocation; // legacy: embedded residence/collection location
  logoUrl?: string; // legacy: logo.original
  propertyTypeKey?: number; // legacy: type.key
  isAmenity?: boolean; // legacy: isAmenity
  legacyZones?: string[]; // legacy: zones[]
  images?: LegacyMediaImage[]; // legacy: images[] with variants & planimetry tags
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

export interface ProjectAboutCity { // legacy: newprojects.aboutCity
  title?: string;
  descriptions?: LocalizedText;
  images?: NamedImage[];
}

export interface ProjectLegacyMeta { // legacy root metadata
  level?: number; // legacy project hierarchy level (e.g. 2 | 3)
  defaultSortValue?: string; // legacy: defaultSortValue
  subscriptionTypeValue?: number; // legacy: subscriptionTypeValue
}

export interface SupportedLanguageMeta { // legacy: newprojects.supportedLanguage1[]
  name: string;
  isChecked: boolean;
}

export interface ProjectUploadedMedia { // legacy: newprojects.neoUploadedMedia[]
  url: string;
  s3Key?: string | null;
  downloadFilename?: string | null;
  folder?: string | null;
  mediaType?: string | null;
  homeDesignId?: string | null;
  purpose?: string | null;
  originalFilename?: string | null;
  uploadedAt?: Date | string | null;
}

export interface FeedFieldChange { // legacy: neo_admin_payload.feedFieldChanges[]
  at: Date | string;
  by?: string | null;
  entity: string;
  entityId?: string | null;
  entityName?: string | null;
  field: string;
  from?: unknown;
  to?: unknown;
}

export interface HortonNewProjectMeta { // legacy: neo_admin_payload.hortonNewProject
  feedSha256?: string;
  draftedAt?: Date | string | null;
  needsReview?: string[];
  coordinatesSource?: string | null;
  reviewed?: boolean;
  reviewedAt?: Date | string | null;
  reviewedBy?: string | null;
}

export interface NewProject {
  _id: Types.ObjectId;
  title: string;
  canonicalSlug: string; // legacy: slugTitle
  redirectSlugs: string[];
  category: ProjectCategory; // legacy: neo_admin_payload.category | type ('Residential' -> Community) | projectType (1=Community, 2=Building, 3=ScatteredLots)
  status: ProjectStatus; // legacy: neo_admin_payload.status | status (NEO1: 0=UnderConstruction, 1=PreConstruction, 2=AvailableNow; NEO2: 1=Pre, 2=Under, 3=Available)
  reviewStatus: ProjectReviewStatus; // legacy: isProjectReviewed (1=Default, 2=Pending, 3=Approved)
  isVisible: boolean; // legacy: isProjectVisiable | neo_admin_payload.visibleOnSite
  isOnline: boolean; // legacy: isProjectOnline
  digitalDelete: boolean; // legacy: digitalDelete

  builder?: Types.ObjectId | null; // legacy: builder -> users._id
  builderName: string; // derived from builder user or neo_admin_payload.builderName
  owner?: Types.ObjectId | null; // legacy: owner -> users._id
  createdByProjectManager?: Types.ObjectId | null; // legacy: neo_admin_payload.createdByProjectManagerId
  managers: Types.ObjectId[]; // legacy: managers[] -> users._id
  city?: Types.ObjectId | null; // legacy: city -> cities._id
  area?: Types.ObjectId | null; // legacy: cityArea -> areas._id
  aboutCity?: ProjectAboutCity; // legacy: aboutCity
  followers?: Types.ObjectId[]; // legacy: followers[] -> users._id

  location: GeoLocation & { area?: string; zipCode1?: string; zipCode2?: number | string }; // legacy: location (formattedAddress <- location.location, stateCode <- stateName | listStateCode)
  mapConfig?: {
    lat?: number;
    lng?: number;
    zoom?: number;
    embedUrl?: string; // legacy: neo_admin_payload.mapEmbedUrl | interactiveMapLink
  };

  specsSummary?: {
    startingPrice?: number; // legacy: neo_admin_payload.projectStartingPrice
    priceMin?: number; // legacy: neo_admin_payload.priceMin
    priceMax?: number; // legacy: neo_admin_payload.priceMax
    floors?: number; // legacy: floors
    totalAreaSqft?: number; // legacy: totalArea
    totalUnits?: number; // legacy: totalUnit
    soldUnits?: number; // legacy: unitsSold
    availableUnits?: number;
    hideSoldUnits: boolean; // legacy: isHideSoldUnit
    showSalesProgress: boolean;
    expectedCompletion?: string; // legacy: date | neo_admin_payload.expectedCompletionDate
  };
  isShortTerm: boolean; // legacy: isShortTerm
  isEb5Approved: boolean; // legacy: isEb5Approved
  is55Plus?: boolean; // legacy: is55Plus | is_55_plus | neo_admin_payload.is55Plus
  featuredBuilder?: boolean; // legacy: featuredBuilder | neo_admin_payload.featuredBuilder
  propertyDisplayMethod: PropertyDisplayMethod; // legacy: propertyDisplayMethod ('marker' -> Marker, 'grid' -> Grid)
  homeDesignsSectionName?: string; // legacy: homedesignTitle | neo_admin_payload.homeDesignsSectionName

  usesPhases: boolean; // legacy: neo_admin_payload.projectStructureUsesPhases | (level === 3)
  phases: ProjectPhase[]; // legacy: zone[] | neo_admin_payload.projectPhases[]
  collections: ProjectCollection[]; // legacy: level2Residences[] | zone[].residences[] | neo_admin_payload.collections[]

  descriptions: LocalizedText; // legacy: description, descriptionEN..descriptionZH
  seoDescriptions: LocalizedText; // legacy: seoDescription, seoDescriptionEN..seoDescriptionZH
  agentDescriptions: LocalizedText; // legacy: agentDescriptionEN..agentDescriptionZH
  richTextLocaleOverrides?: Map<string, LocalizedText>; // legacy: neo_admin_payload.richTextLocaleOverrides
  supportLanguages: string[]; // legacy: supportedLanguage[]
  supportedLanguagesMeta?: SupportedLanguageMeta[]; // legacy: supportedLanguage1[]

  media: {
    heroImageUrl?: string; // legacy: picture.original | picture.large
    logoUrl?: string; // legacy: logo.original | neo_admin_payload.developerLogoUrl
    galleryImageUrls: string[]; // legacy: images[].original | neo_admin_payload.projectGalleryImageUrls
    planimetryUrl?: string; // legacy: planimetry.original
    planimetryTags?: PlanimetryTag[]; // legacy: planimetry.tags[]
    legacyImages?: LegacyMediaImage[]; // legacy: images[] with large/isDefault/tags metadata
    sitePlanUrl?: string; // legacy: interactiveSitePlan | neo_admin_payload.sitePlanUrl
    sitePlanFileName?: string; // legacy: neo_admin_payload.sitePlanFileName
    buildingFloorPlans?: NamedImage[]; // legacy: neo_admin_payload.buildingFloorPlans
    videoBannerUrl?: string; // legacy: premiumVideoURL | neo_admin_payload.videoBannerUrl
    videoEmbedUrl?: string; // legacy: embededVideoLink | neo_admin_payload.videoEmbedUrl
    videoUrls: string[]; // legacy: video[].original | videoLink[]
    virtualTourType?: VirtualTourType; // legacy: neo_admin_payload.virtualTourType ('matterport'|'panoramic_map'|'generic')
    virtualTourCode?: string; // legacy: virtualTour | neo_admin_payload.virtualTourCode
    virtualTourMatterport?: string; // legacy: mVirtualTour | neo_admin_payload.virtualTourCodeMatterport
    virtualTourPanoramicMap?: string; // legacy: panoramicMap | neo_admin_payload.virtualTourCodePanoramicMap
    virtualTourGeneric?: string; // legacy: neo_admin_payload.virtualTourCodeGeneric
  };

  developmentAmenities: DevelopmentAmenity[]; // legacy: amenities[] (status: 1=Completed, 0|2=ComingSoon) | neo_admin_payload.developmentAmenities
  documentSections: ProjectDocumentSection[]; // legacy: documents[] | neo_admin_payload.documentSections[]
  agentDocuments: ProjectAgentDocument[]; // legacy: agentDocuments[]

  salesContact: {
    contactPersonName?: string; // legacy: salesPersonName | salesOfficeAgent
    email?: string; // legacy: builderEmail
    phone?: string; // legacy: builderPhone
    phoneCountryCode?: string; // legacy: builderPhoneCode
    whatsapp?: string; // legacy: builderWhatsapp
    whatsappCountryCode?: string; // legacy: builderWhatsappCode
    hours?: string; // legacy: salesOfficeHours
  };
  salesCenter?: SalesCenter; // legacy: neo_admin_payload.salesCenter
  forAgentsOnly?: ForAgentsOnly; // legacy: neo_admin_payload.forAgentsOnly
  promotions: ProjectPromotion[]; // legacy: promotions[]
  phaseFinancingPromo?: PhaseFinancingPromo; // legacy: neo_admin_payload.phaseFinancingPromo
  xmlFeeds?: {
    offersEventsUrl?: string; // legacy: neo_admin_payload.offersEventsXmlFeedUrl
    specialAnnouncementsUrl?: string; // legacy: neo_admin_payload.specialAnnouncementsXmlFeedUrl
    offersEventsItems?: XmlFeedAnnouncementItem[]; // legacy: neo_admin_payload.offersEventsFeedItems
    specialAnnouncementsItems?: XmlFeedAnnouncementItem[]; // legacy: neo_admin_payload.specialAnnouncementsFeedItems
  };

  subscription: {
    tier: 1 | 2 | 3 | 4; // legacy: subscriptionType | subscriptionTypeValue (1=Free, 2=Premium, 3=Pro, 4=Pro+Contact)
    previousTier?: 1 | 2 | 3 | 4; // legacy: neo_admin_payload.previousSubscriptionType
    planLabel?: string; // legacy: neo_admin_payload.subscriptionPlan
    phaseLeadActive: boolean; // legacy: neo_admin_payload.phaseLeadSubscriptionActive
    subscriptionBrought: boolean; // legacy: neo_admin_payload.subscriptionBrought
    adminProEndDate?: Date | null; // legacy: neo_admin_payload.adminProSubscriptionEndDate
    activateBuilderClaimBanner: boolean; // legacy: neo_admin_payload.activateBuilderClaimBanner
  };

  sourceUrl?: string; // legacy: source
  officialWebsiteUrl?: string; // legacy: neo_admin_payload.officialProjectWebsite
  publicProjectUrl?: string; // legacy: neo_admin_payload.publicProjectUrl
  publicFloorPlanUrl?: string; // legacy: neo_admin_payload.publicFloorPlanUrl
  lastSaveCollectionsUpdatedCount?: number | null; // legacy: neo_admin_payload.lastSaveCollectionsUpdatedCount
  lastSaveHomeDesignsUpdatedCount?: number | null; // legacy: neo_admin_payload.lastSaveHomeDesignsUpdatedCount
  externalIds: {
    legacyNeo1ProjectType?: number; // legacy: projectType (1=Residential, 2=Building, 3=Scattered Lots)
    dnum?: string; // legacy: dnum (Lennar / builder external developer id)
    snum?: string; // legacy: snum (builder external site/community id)
    cnumForNoCollection?: string; // legacy: cnumForNoCollection
    sourceCommunityId?: string; // legacy: communityKey
  };
  legacyMeta?: ProjectLegacyMeta;
  neoUploadedMedia?: ProjectUploadedMedia[]; // legacy: newprojects.neoUploadedMedia[]
  feedFieldChanges?: FeedFieldChange[]; // legacy: neo_admin_payload.feedFieldChanges[]
  needsReview?: string[]; // legacy: neo_admin_payload.needsReview[]
  hortonNewProject?: HortonNewProjectMeta; // legacy: neo_admin_payload.hortonNewProject
  lastHortonSyncAt?: Date | null; // legacy: neo_admin_payload.lastHortonSyncAt
  referenceUrl?: string | null; // legacy: neo_admin_payload.referenceUrl
  descriptionSource?: string; // legacy: neo_admin_payload.descriptionSource
  imageSource?: string; // legacy: neo_admin_payload.imageSource
  createdBy?: string; // legacy: neo_admin_payload.createdBy (e.g. 'horton-feed')
  changeHistory: ProjectChangeHistoryEntry[]; // legacy: neo_admin_payload.changeHistory (also supersedes projectupdatedetails)
  lastUpdatedBy?: Types.ObjectId | null; // legacy: lastUpdatedBy
  createdAt: Date; // legacy: created_at | createdAt
  updatedAt: Date; // legacy: updated_at | updatedAt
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
    planimetryTags: { type: [PlanimetryTagSchema], default: [] },
    buildingCount: { type: Number },
    expectedCompletionDate: { type: Schema.Types.Mixed, default: null },
    videoUrls: { type: [String], default: [] },
  },
  { _id: false },
);

const ProjectCollectionSchema = new Schema<ProjectCollection>(
  {
    id: { type: String, required: true },
    name: { type: String, required: true },
    slug: { type: String },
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
    releaseDate: { type: Schema.Types.Mixed, default: null },
    location: { type: EmbeddedLegacyLocationSchema },
    logoUrl: { type: String },
    propertyTypeKey: { type: Number },
    isAmenity: { type: Boolean },
    legacyZones: { type: [String], default: [] },
    images: { type: [LegacyMediaImageSchema], default: [] },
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
    zipCode1: { type: String },
    zipCode2: { type: Schema.Types.Mixed },
  },
  { _id: false },
);

const ProjectAboutCitySchema = new Schema<ProjectAboutCity>(
  {
    title: { type: String },
    descriptions: { type: LocalizedTextSchema },
    images: { type: [NamedImageSchema], default: [] },
  },
  { _id: false },
);

const ProjectLegacyMetaSchema = new Schema<ProjectLegacyMeta>(
  {
    level: { type: Number },
    defaultSortValue: { type: String },
    subscriptionTypeValue: { type: Number },
  },
  { _id: false },
);

const SupportedLanguageMetaSchema = new Schema<SupportedLanguageMeta>(
  {
    name: { type: String, required: true },
    isChecked: { type: Boolean, default: false, required: true },
  },
  { _id: false },
);

const ProjectUploadedMediaSchema = new Schema<ProjectUploadedMedia>(
  {
    url: { type: String, required: true },
    s3Key: { type: String, default: null },
    downloadFilename: { type: String, default: null },
    folder: { type: String, default: null },
    mediaType: { type: String, default: null },
    homeDesignId: { type: String, default: null },
    purpose: { type: String, default: null },
    originalFilename: { type: String, default: null },
    uploadedAt: { type: Schema.Types.Mixed, default: null },
  },
  { _id: false },
);

const FeedFieldChangeSchema = new Schema<FeedFieldChange>(
  {
    at: { type: Schema.Types.Mixed, required: true },
    by: { type: String, default: null },
    entity: { type: String, required: true },
    entityId: { type: String, default: null },
    entityName: { type: String, default: null },
    field: { type: String, required: true },
    from: { type: Schema.Types.Mixed, default: null },
    to: { type: Schema.Types.Mixed, default: null },
  },
  { _id: false },
);

const HortonNewProjectMetaSchema = new Schema<HortonNewProjectMeta>(
  {
    feedSha256: { type: String },
    draftedAt: { type: Schema.Types.Mixed, default: null },
    needsReview: { type: [String], default: [] },
    coordinatesSource: { type: String, default: null },
    reviewed: { type: Boolean },
    reviewedAt: { type: Schema.Types.Mixed, default: null },
    reviewedBy: { type: String, default: null },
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
    aboutCity: { type: ProjectAboutCitySchema },
    followers: { type: [{ type: Schema.Types.ObjectId, ref: 'User' }], default: [] },

    location: { type: ProjectLocationSchema, required: true },
    mapConfig: {
      lat: { type: Number },
      lng: { type: Number },
      zoom: { type: Number },
      embedUrl: { type: String },
    },

    specsSummary: {
      startingPrice: { type: Number },
      priceMin: { type: Number },
      priceMax: { type: Number },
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
    is55Plus: { type: Boolean },
    featuredBuilder: { type: Boolean },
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
    supportedLanguagesMeta: { type: [SupportedLanguageMetaSchema], default: [] },

    media: {
      heroImageUrl: { type: String },
      logoUrl: { type: String },
      galleryImageUrls: { type: [String], default: [] },
      planimetryUrl: { type: String },
      planimetryTags: { type: [PlanimetryTagSchema], default: [] },
      legacyImages: { type: [LegacyMediaImageSchema], default: [] },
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
    legacyMeta: { type: ProjectLegacyMetaSchema },
    neoUploadedMedia: { type: [ProjectUploadedMediaSchema], default: [] },
    feedFieldChanges: { type: [FeedFieldChangeSchema], default: [] },
    needsReview: { type: [String], default: [] },
    hortonNewProject: { type: HortonNewProjectMetaSchema },
    lastHortonSyncAt: { type: Date, default: null },
    referenceUrl: { type: String, default: null },
    descriptionSource: { type: String },
    imageSource: { type: String },
    createdBy: { type: String },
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
