import { Schema, model, models, type Model, type Types } from 'mongoose';
import {
  EmbeddedLegacyLocationSchema,
  LegacyMediaImageSchema,
  LocalizedTextSchema,
  NamedImageSchema,
  PROJECT_STATUSES,
  type EmbeddedLegacyLocation,
  type LegacyMediaImage,
  type LocalizedText,
  type NamedImage,
  type ProjectStatus,
} from './common';
import { AVAILABLE_UNIT_STATUSES, type AvailableUnitStatus } from './newprojects';

export const COLLECTION = 'home_designs' as const;

export const HOME_DESIGN_ENTITY_KINDS = ['HomeDesign', 'Building', 'Residence'] as const;
export type HomeDesignEntityKind = (typeof HOME_DESIGN_ENTITY_KINDS)[number];

export const HOME_DESIGN_VIRTUAL_TOUR_TYPES = ['Matterport', 'Generic'] as const;
export type HomeDesignVirtualTourType = (typeof HOME_DESIGN_VIRTUAL_TOUR_TYPES)[number];

export interface GreyedOutMeta { // legacy: neo_admin_payload.homeDesigns[].greyedOut | availableUnits[].greyedOut
  kind?: string;
  reason?: string | null;
  at?: Date | string | null;
  by?: string | null;
}

export interface AvailableUnit { // legacy: homedesign[].units[] | neo_admin_payload.homeDesigns[].availableUnits[]
  id: string; // legacy: units[]._id | availableUnits[].id
  unitLabel?: string; // legacy: units[].unitLabel | units[].name | units[].title
  lotNumber?: string | null; // legacy: availableUnits[].lotNumber
  propertyType?: string; // legacy: units[].type.value | availableUnits[].type
  beds?: number; // legacy: Number(units[].noOfBeds) | availableUnits[].beds
  bedsMax?: number; // legacy: Number(units[].maxNoOfBeds)
  baths?: number; // legacy: Number(units[].noOfBaths) | availableUnits[].baths
  bathsMax?: number; // legacy: Number(units[].maxNoOfBaths)
  garage?: number; // legacy: Number(units[].garage | units[].carGarage)
  areaSqft?: number; // legacy: availableUnits[].areaSqFt
  price?: number;
  newPrice?: number;
  status?: AvailableUnitStatus; // legacy: units[].quickMoveIn -> QuickMoveIn, units[].underConstruction -> UnderConstruction
  availableCount?: number;
  sold?: number; // legacy: units[].sold
  moveInDate?: string;
  description?: string;
  photoUrl?: string;
  additionalInfo?: string; // legacy: units[].info | availableUnits[].additionalInfo
  sourceBuilder?: string;
  sourceFingerprint?: string;
  sourceStatus?: string;
  sourceUrl?: string;
  externalSpecNumber?: string;
  greyedOut?: GreyedOutMeta | null;
}

export interface HomeDesignAmenity { // legacy: homedesign[].amenities[]
  name: string;
  icon?: string;
  status?: number; // legacy: 1 = Completed, 0 | 2 = ComingSoon
}

export interface HortonManagedValues {
  price?: number | null;
  bedsMin?: number | null;
  bedsMax?: number | null;
  bathMin?: number | null;
  bathMax?: number | null;
  garageMin?: number | null;
  garageMax?: number | null;
  areaFrom?: number | null;
  soldOut?: boolean | null;
}

export interface HortonSource {
  builder: 'DrHorton';
  feedSha256: string;
  planNumber?: string | null;
  planUrl?: string | null;
  basePrice?: number | null;
  basePriceBasis?: string;
  publishedBasePrice?: number | null;
  planNotAvailable?: boolean | null;
  featureLabels?: string[];
  preservedFields?: string[];
  managedUnitIds?: string[];
  managedFields?: string[];
  managedValues?: HortonManagedValues;
  readdedAt?: Date;
}

// Extracted from newprojects.homedesign[], newprojects.level2Buildings[], newprojects.zone[].buildings[], and neo_admin_payload.homeDesigns[]
export interface HomeDesign {
  _id: Types.ObjectId;
  legacyEntryId?: string; // legacy: homedesign[]._id | level2Buildings[]._id | zone[].buildings[]._id | homeDesigns[].id
  project: Types.ObjectId; // legacy: parent newprojects._id
  entityKind: HomeDesignEntityKind; // source array: homedesign[] -> HomeDesign, level2Buildings[]/zone[].buildings[] -> Building, residence -> Residence
  phaseId?: string | null; // legacy: zone[]._id | homeDesigns[].linkedPhaseId
  collectionIds: string[]; // legacy: homedesign[].properties[]._id | linkedCollectionIds[]
  collectionLabels: string[]; // legacy: homedesign[].properties[].title | linkedCollectionLabels[]
  title: string; // legacy: title | name
  canonicalSlug: string; // legacy: homeDesignSlugTitle | slugTitle
  redirectSlugs: string[];
  status: ProjectStatus; // legacy: status (NEO1: 0=UnderConstruction, 1=PreConstruction, 2=AvailableNow)
  propertyType?: string; // legacy: type.value | type
  propertyTypeKey?: number; // legacy: type.key
  showOnProjectPage: boolean; // legacy: isShowProject | showOnProjectPage
  isSoldOut: boolean; // legacy: soldOut
  soldOutViaCollection?: string | null; // legacy: homeDesigns[].soldOutViaCollection
  isQuickMoveIn: boolean; // legacy: isQuickMoveIn | quickMoveIn
  isUnderConstruction: boolean; // legacy: underConstruction
  isAmenity?: boolean; // legacy: isAmenity
  releaseDate?: Date | string | null; // legacy: homedesignDate | buildingDate | residenceDate
  location?: EmbeddedLegacyLocation; // legacy: homedesign[].location
  logoUrl?: string; // legacy: logo.original
  legacyZones?: string[]; // legacy: homedesign[].zones[]

  specs: {
    bedsMin?: number; // legacy: Number(numberOfBeds) | bedsMin
    bedsMax?: number; // legacy: Number(maxNumberOfBeds) | bedsMax
    bathsMin?: number; // legacy: Number(bath) | bathMin
    bathsMax?: number; // legacy: Number(maxBath) | bathMax
    halfBaths?: number;
    garageMin?: number; // legacy: carGarage | garageMin
    garageMax?: number; // legacy: maxCarGarage | garageMax
    sqftMin?: number; // legacy: totalArea | areaFrom
    stories?: number;
    masterBedLocation?: string;
    totalUnits?: number; // legacy: totalUnit | totalUnits
    unitsAvailable?: number; // legacy: unitsAvailable
    unitsSold?: number; // legacy: unitsSold
    side?: 1 | 2 | 3 | null; // legacy: side (building floor-plan side orientation)
  };
  pricing: {
    price?: number;
    priceBasis?: string | null; // legacy: neo_admin_payload.homeDesigns[].priceBasis | basePriceBasis
    specialOfferAmount?: number; // legacy: specialOffer
    specialOfferEndDate?: Date | null; // legacy: specialOfferEndDate
  };
  features: string[]; // legacy: homeFeatures[] + 30 boolean amenity flags (privateElevator, privatePool, etc.)
  amenities: HomeDesignAmenity[]; // legacy: homedesign[].amenities[]
  descriptions: LocalizedText; // legacy: description, descriptionEN..descriptionZH
  media: {
    heroImageUrl?: string; // legacy: images[0].original | heroImageUrl
    galleryImageUrls: string[]; // legacy: images[].original | galleryImageUrls
    images?: LegacyMediaImage[]; // legacy: images[] with large/isDefault/tags metadata
    elevationImage?: string | null; // legacy: neo_admin_payload.homeDesigns[].elevationImage
    floorPlanImage?: string | null; // legacy: neo_admin_payload.homeDesigns[].floorPlanImage
    floorPlanImages: NamedImage[]; // legacy: planimetry[] | floorPlanImages[]
    exteriorImages: NamedImage[]; // legacy: exteriorImages[]
    videoEmbedUrl?: string; // legacy: embededVideoLink | videoEmbedUrl
    videoUrls: string[]; // legacy: video[].original | videoLink[]
    virtualTourType?: HomeDesignVirtualTourType | null;
    virtualTourCode?: string; // legacy: virtualTour | mVirtualTour | virtualTourCode
    interactiveFloorplanUrl?: string; // legacy: interactiveFloorplan
    interactiveSitePlanEmbedUrl?: string; // legacy: interactiveSitePlan | interactiveSitePlanEmbedUrl
  };
  availableHomesSectionTitle?: string;
  availableUnits: AvailableUnit[]; // legacy: units[] | availableUnits[]
  greyedOut?: GreyedOutMeta | null; // legacy: neo_admin_payload.homeDesigns[].greyedOut
  hortonSource?: HortonSource; // legacy: hortonSource
  externalIds?: {
    pnum?: string; // legacy: pnum (Lennar/external plan number)
    cnum?: string; // legacy: cnum (Lennar/external community number)
  };
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const GreyedOutMetaSchema = new Schema<GreyedOutMeta>(
  {
    kind: { type: String },
    reason: { type: String, default: null },
    at: { type: Schema.Types.Mixed, default: null },
    by: { type: String, default: null },
  },
  { _id: false },
);

const AvailableUnitSchema = new Schema<AvailableUnit>(
  {
    id: { type: String, required: true },
    unitLabel: { type: String },
    lotNumber: { type: String, default: null },
    propertyType: { type: String },
    beds: { type: Number },
    bedsMax: { type: Number },
    baths: { type: Number },
    bathsMax: { type: Number },
    garage: { type: Number },
    areaSqft: { type: Number },
    price: { type: Number },
    newPrice: { type: Number },
    status: { type: String, enum: AVAILABLE_UNIT_STATUSES },
    availableCount: { type: Number },
    sold: { type: Number },
    moveInDate: { type: String },
    description: { type: String },
    photoUrl: { type: String },
    additionalInfo: { type: String },
    sourceBuilder: { type: String },
    sourceFingerprint: { type: String },
    sourceStatus: { type: String },
    sourceUrl: { type: String },
    externalSpecNumber: { type: String },
    greyedOut: { type: GreyedOutMetaSchema, default: null },
  },
  { _id: false },
);

const HomeDesignAmenitySchema = new Schema<HomeDesignAmenity>(
  {
    name: { type: String, required: true },
    icon: { type: String },
    status: { type: Number },
  },
  { _id: false },
);

const HortonManagedValuesSchema = new Schema<HortonManagedValues>(
  {
    price: { type: Number, default: null },
    bedsMin: { type: Number, default: null },
    bedsMax: { type: Number, default: null },
    bathMin: { type: Number, default: null },
    bathMax: { type: Number, default: null },
    garageMin: { type: Number, default: null },
    garageMax: { type: Number, default: null },
    areaFrom: { type: Number, default: null },
    soldOut: { type: Boolean, default: null },
  },
  { _id: false },
);

const HortonSourceSchema = new Schema<HortonSource>(
  {
    builder: { type: String, enum: ['DrHorton'], required: true },
    feedSha256: { type: String, required: true },
    planNumber: { type: String, default: null },
    planUrl: { type: String, default: null },
    basePrice: { type: Number, default: null },
    basePriceBasis: { type: String },
    publishedBasePrice: { type: Number, default: null },
    planNotAvailable: { type: Boolean, default: null },
    featureLabels: { type: [String] },
    preservedFields: { type: [String] },
    managedUnitIds: { type: [String] },
    managedFields: { type: [String] },
    managedValues: { type: HortonManagedValuesSchema },
    readdedAt: { type: Date },
  },
  { _id: false },
);

export const HomeDesignSchema = new Schema<HomeDesign>(
  {
    legacyEntryId: { type: String },
    project: { type: Schema.Types.ObjectId, ref: 'NewProject', required: true },
    entityKind: { type: String, enum: HOME_DESIGN_ENTITY_KINDS, required: true },
    phaseId: { type: String, default: null },
    collectionIds: { type: [String], default: [] },
    collectionLabels: { type: [String], default: [] },
    title: { type: String, required: true, trim: true },
    canonicalSlug: { type: String, required: true, trim: true },
    redirectSlugs: { type: [String], default: [] },
    status: { type: String, enum: PROJECT_STATUSES, required: true },
    propertyType: { type: String },
    propertyTypeKey: { type: Number },
    showOnProjectPage: { type: Boolean, default: true, required: true },
    isSoldOut: { type: Boolean, default: false, required: true },
    soldOutViaCollection: { type: String, default: null },
    isQuickMoveIn: { type: Boolean, default: false, required: true },
    isUnderConstruction: { type: Boolean, default: false, required: true },
    isAmenity: { type: Boolean },
    releaseDate: { type: Schema.Types.Mixed, default: null },
    location: { type: EmbeddedLegacyLocationSchema },
    logoUrl: { type: String },
    legacyZones: { type: [String], default: [] },

    specs: {
      bedsMin: { type: Number },
      bedsMax: { type: Number },
      bathsMin: { type: Number },
      bathsMax: { type: Number },
      halfBaths: { type: Number },
      garageMin: { type: Number },
      garageMax: { type: Number },
      sqftMin: { type: Number },
      stories: { type: Number },
      masterBedLocation: { type: String },
      totalUnits: { type: Number },
      unitsAvailable: { type: Number },
      unitsSold: { type: Number },
      side: { type: Number, enum: [1, 2, 3], default: null },
    },
    pricing: {
      price: { type: Number },
      priceBasis: { type: String, default: null },
      specialOfferAmount: { type: Number },
      specialOfferEndDate: { type: Date, default: null },
    },
    features: { type: [String], default: [] },
    amenities: { type: [HomeDesignAmenitySchema], default: [] },
    descriptions: { type: LocalizedTextSchema, default: () => ({}) },
    media: {
      heroImageUrl: { type: String },
      galleryImageUrls: { type: [String], default: [] },
      images: { type: [LegacyMediaImageSchema], default: [] },
      elevationImage: { type: String, default: null },
      floorPlanImage: { type: String, default: null },
      floorPlanImages: { type: [NamedImageSchema], default: [] },
      exteriorImages: { type: [NamedImageSchema], default: [] },
      videoEmbedUrl: { type: String },
      videoUrls: { type: [String], default: [] },
      virtualTourType: { type: String, enum: HOME_DESIGN_VIRTUAL_TOUR_TYPES, default: null },
      virtualTourCode: { type: String },
      interactiveFloorplanUrl: { type: String },
      interactiveSitePlanEmbedUrl: { type: String },
    },
    availableHomesSectionTitle: { type: String },
    availableUnits: { type: [AvailableUnitSchema], default: [] },
    greyedOut: { type: GreyedOutMetaSchema, default: null },
    hortonSource: { type: HortonSourceSchema },
    externalIds: {
      pnum: { type: String },
      cnum: { type: String },
    },
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

HomeDesignSchema.index({ project: 1, digitalDelete: 1, isSoldOut: 1 }, { name: 'idx_project_plans' });
HomeDesignSchema.index({ canonicalSlug: 1 }, { sparse: true, name: 'idx_plan_slug' });
HomeDesignSchema.index({ project: 1, 'hortonSource.planNumber': 1 }, { sparse: true, name: 'idx_horton_plan' });
HomeDesignSchema.index({ isQuickMoveIn: 1, digitalDelete: 1, 'pricing.price': 1 }, { name: 'idx_qmi_price' });

export const HomeDesignModel =
  (models.HomeDesign as Model<HomeDesign>) || model<HomeDesign>('HomeDesign', HomeDesignSchema);
