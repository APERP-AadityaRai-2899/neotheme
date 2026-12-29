import { Schema, model, models, type Model, type Types } from 'mongoose';
import {
  LocalizedTextSchema,
  NamedImageSchema,
  PROJECT_STATUSES,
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

export interface AvailableUnit {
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

export interface HomeDesignAmenity {
  name: string;
  icon?: string;
  status?: number;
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

export interface HomeDesign {
  _id: Types.ObjectId;
  legacyEntryId?: string;
  project: Types.ObjectId;
  entityKind: HomeDesignEntityKind;
  phaseId?: string | null;
  collectionIds: string[];
  collectionLabels: string[];
  title: string;
  canonicalSlug: string;
  redirectSlugs: string[];
  status: ProjectStatus;
  propertyType?: string;
  showOnProjectPage: boolean;
  isSoldOut: boolean;
  soldOutViaCollection?: string | null;
  isQuickMoveIn: boolean;
  isUnderConstruction: boolean;

  specs: {
    bedsMin?: number;
    bedsMax?: number;
    bathsMin?: number;
    bathsMax?: number;
    halfBaths?: number;
    garageMin?: number;
    garageMax?: number;
    sqftMin?: number;
    stories?: number;
    masterBedLocation?: string;
    totalUnits?: number;
    unitsAvailable?: number;
    unitsSold?: number;
    side?: 1 | 2 | 3 | null;
  };
  pricing: {
    price?: number;
    specialOfferAmount?: number;
    specialOfferEndDate?: Date | null;
  };
  features: string[];
  amenities: HomeDesignAmenity[];
  descriptions: LocalizedText;
  media: {
    heroImageUrl?: string;
    galleryImageUrls: string[];
    floorPlanImages: NamedImage[];
    exteriorImages: NamedImage[];
    videoEmbedUrl?: string;
    videoUrls: string[];
    virtualTourType?: HomeDesignVirtualTourType | null;
    virtualTourCode?: string;
    interactiveFloorplanUrl?: string;
    interactiveSitePlanEmbedUrl?: string;
  };
  availableHomesSectionTitle?: string;
  availableUnits: AvailableUnit[];
  hortonSource?: HortonSource;
  externalIds?: {
    pnum?: string;
    cnum?: string;
  };
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const AvailableUnitSchema = new Schema<AvailableUnit>(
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
    showOnProjectPage: { type: Boolean, default: true, required: true },
    isSoldOut: { type: Boolean, default: false, required: true },
    soldOutViaCollection: { type: String, default: null },
    isQuickMoveIn: { type: Boolean, default: false, required: true },
    isUnderConstruction: { type: Boolean, default: false, required: true },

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
      specialOfferAmount: { type: Number },
      specialOfferEndDate: { type: Date, default: null },
    },
    features: { type: [String], default: [] },
    amenities: { type: [HomeDesignAmenitySchema], default: [] },
    descriptions: { type: LocalizedTextSchema, default: () => ({}) },
    media: {
      heroImageUrl: { type: String },
      galleryImageUrls: { type: [String], default: [] },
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
