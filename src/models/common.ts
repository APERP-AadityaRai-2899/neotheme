import { Schema, Types } from 'mongoose';

// ---------------------------------------------------------------------------
// Shared Enums (Capitalized)
// ---------------------------------------------------------------------------

export const DEVELOPMENT_AMENITY_STATUSES = ['Completed', 'ComingSoon'] as const;
export type DevelopmentAmenityStatus = (typeof DEVELOPMENT_AMENITY_STATUSES)[number];

export const PROJECT_STATUSES = ['PreConstruction', 'UnderConstruction', 'AvailableNow'] as const;
export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

// ---------------------------------------------------------------------------
// Shared TypeScript Interfaces
// ---------------------------------------------------------------------------

export interface LocalizedText {
  en?: string;
  es?: string;
  pt?: string;
  it?: string;
  de?: string;
  fr?: string;
  hi?: string;
  zh?: string;
}

export interface GeoLocation {
  type?: 'Point';
  coordinates?: [number, number];
  formattedAddress: string;
  city: string;
  county?: string;
  state: string;
  stateCode: string;
  country: string;
  countryCode: string;
  zipCode: string;
}

export interface NamedImage {
  url: string;
  name?: string;
  large?: string;
  isDefault?: boolean;
  tags?: string[];
}

export interface PlanimetryTagData {
  zoneId?: string;
  zoneTitle?: string;
  zoneDescription?: string;
  zoneStatus?: string;
  zoneDate?: Date | string | null;
  price?: number;
  totalArea?: number;
  totalUnit?: number;
  unitsSold?: number;
  isAmenity?: boolean;
}

export interface PlanimetryTag {
  x: number;
  y: number;
  data: PlanimetryTagData;
}

export interface LegacyMediaImage {
  _id?: Types.ObjectId;
  original: string;
  large?: string;
  name?: string;
  isDefault?: boolean;
  tags?: PlanimetryTag[];
}

export interface EmbeddedLegacyLocation {
  location?: string;
  type?: string;
  city?: string;
  state?: string;
  country?: string;
  zipCode?: string;
  coordinates?: number[];
  lat?: number;
  lng?: number;
}

export interface MediaImageItem {
  original?: string;
  large?: string;
  small?: string;
  name?: string;
  slug?: string;
  isDefault?: boolean;
  tags?: string[];
}

export interface DevelopmentAmenity {
  id: string;
  name: string;
  icon?: string; // legacy: amenities[].icon
  status: DevelopmentAmenityStatus;
  isSelected?: boolean;
}

export interface UserInformation {
  firstName?: string;
  lastName?: string;
  companyName?: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
  email?: string;
  phone?: string;
}

export interface MapBounds {
  north: number;
  south: number;
  east: number;
  west: number;
}

export interface SearchFilters {
  query?: string;
  state?: string;
  city?: string;
  county?: string;
  community?: string;
  floorPlan?: string;
  listingType?: string;
  priceMin?: string;
  priceMax?: string;
  bedsMin?: string;
  bedsMax?: string;
  bathsMin?: string;
  bathsMax?: string;
  sqftMin?: string;
  sqftMax?: string;
  homeType?: string;
  keywordSearch?: string;
  sort?: string;
  searchView?: string;
  community55Plus?: string;
  availability?: string;
  statusFilter?: string;
  builder?: string;
  builderName?: string;
  project?: Types.ObjectId | string;
  projects?: string[];
  source?: string;
  onlyOnline?: boolean;
  includeInternal?: boolean;
  homeFeatures?: string[];
  communityAmenities?: string[];
  mapBounds?: MapBounds;
  aiAdvisorOn?: boolean;
  shortTermAllowed?: boolean;
  currentPage?: number;
  draw?: string;
}

export interface ResultCounts {
  nc?: number;
  qmi?: number;
  fp?: number;
}

// ---------------------------------------------------------------------------
// Shared Mongoose Sub-Schemas (_id: false)
// ---------------------------------------------------------------------------

export const LocalizedTextSchema = new Schema<LocalizedText>(
  {
    en: { type: String, default: '' },
    es: { type: String, default: '' },
    pt: { type: String, default: '' },
    it: { type: String, default: '' },
    de: { type: String, default: '' },
    fr: { type: String, default: '' },
    hi: { type: String, default: '' },
    zh: { type: String, default: '' },
  },
  { _id: false },
);

export const GeoLocationSchema = new Schema<GeoLocation>(
  {
    type: { type: String, enum: ['Point'], default: 'Point', required: true },
    coordinates: {
      type: [Number],
      required: true,
      validate: {
        validator: (val: number[]) => Array.isArray(val) && val.length === 2,
        message: 'coordinates must be a [lng, lat] tuple',
      },
    },
    formattedAddress: { type: String, required: true },
    city: { type: String, required: true },
    county: { type: String },
    state: { type: String, required: true },
    stateCode: { type: String, required: true },
    country: { type: String, required: true },
    countryCode: { type: String, required: true },
    zipCode: { type: String, required: true },
  },
  { _id: false },
);

export const NamedImageSchema = new Schema<NamedImage>(
  {
    url: { type: String, required: true },
    name: { type: String },
    large: { type: String },
    isDefault: { type: Boolean },
    tags: { type: [String], default: undefined },
  },
  { _id: false },
);

export const PlanimetryTagDataSchema = new Schema<PlanimetryTagData>(
  {
    zoneId: { type: String },
    zoneTitle: { type: String },
    zoneDescription: { type: String },
    zoneStatus: { type: String },
    zoneDate: { type: Schema.Types.Mixed, default: null },
    price: { type: Number },
    totalArea: { type: Number },
    totalUnit: { type: Number },
    unitsSold: { type: Number },
    isAmenity: { type: Boolean },
  },
  { _id: false },
);

export const PlanimetryTagSchema = new Schema<PlanimetryTag>(
  {
    x: { type: Number, required: true },
    y: { type: Number, required: true },
    data: { type: PlanimetryTagDataSchema, default: () => ({}), required: true },
  },
  { _id: false },
);

export const LegacyMediaImageSchema = new Schema<LegacyMediaImage>({
  original: { type: String, required: true },
  large: { type: String },
  name: { type: String },
  isDefault: { type: Boolean },
  tags: { type: [PlanimetryTagSchema], default: undefined },
});

export const EmbeddedLegacyLocationSchema = new Schema<EmbeddedLegacyLocation>(
  {
    location: { type: String },
    type: { type: String },
    city: { type: String },
    state: { type: String },
    country: { type: String },
    zipCode: { type: String },
    coordinates: { type: [Number], default: undefined },
    lat: { type: Number },
    lng: { type: Number },
  },
  { _id: false },
);

export const MediaImageItemSchema = new Schema<MediaImageItem>(
  {
    original: { type: String },
    large: { type: String },
    small: { type: String },
    name: { type: String },
    slug: { type: String },
    isDefault: { type: Boolean, default: false },
    tags: { type: [String], default: [] },
  },
  { _id: false },
);

export const DevelopmentAmenitySchema = new Schema<DevelopmentAmenity>(
  {
    id: { type: String, required: true },
    name: { type: String, required: true },
    icon: { type: String },
    status: { type: String, enum: DEVELOPMENT_AMENITY_STATUSES, required: true },
    isSelected: { type: Boolean },
  },
  { _id: false },
);

export const UserInformationSchema = new Schema<UserInformation>(
  {
    firstName: { type: String },
    lastName: { type: String },
    companyName: { type: String },
    address: { type: String },
    city: { type: String },
    state: { type: String },
    zipCode: { type: String },
    country: { type: String },
    email: { type: String },
    phone: { type: String },
  },
  { _id: false },
);

export const MapBoundsSchema = new Schema<MapBounds>(
  {
    north: { type: Number, required: true },
    south: { type: Number, required: true },
    east: { type: Number, required: true },
    west: { type: Number, required: true },
  },
  { _id: false },
);

export const SearchFiltersSchema = new Schema<SearchFilters>(
  {
    query: { type: String },
    state: { type: String },
    city: { type: String },
    county: { type: String },
    community: { type: String },
    floorPlan: { type: String },
    listingType: { type: String },//for sale, under construction, move-in 
    priceMin: { type: String },
    priceMax: { type: String },
    bedsMin: { type: String },
    bedsMax: { type: String },
    bathsMin: { type: String },
    bathsMax: { type: String },
    sqftMin: { type: String },
    sqftMax: { type: String },
    homeType: { type: String },
    keywordSearch: { type: String },
    sort: { type: String },
    searchView: { type: String },
    community55Plus: { type: String },
    availability: { type: String },
    statusFilter: { type: String },
    builder: { type: String },
    builderName: { type: String },
    project: { type: Schema.Types.ObjectId, ref: 'NewProject' },
    projects: { type: [String], default: undefined },
    source: { type: String },
    onlyOnline: { type: Boolean },
    includeInternal: { type: Boolean },
    homeFeatures: { type: [String], default: undefined },
    communityAmenities: { type: [String], default: undefined },
    mapBounds: { type: MapBoundsSchema },
    aiAdvisorOn: { type: Boolean },
    shortTermAllowed: { type: Boolean },
    currentPage: { type: Number },
    draw: { type: String },
  },
  { _id: false },
);

export const ResultCountsSchema = new Schema<ResultCounts>(
  {
    nc: { type: Number },
    qmi: { type: Number },
    fp: { type: Number },
  },
  { _id: false },
);
