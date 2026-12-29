import { Schema, model, models, type Model, type Types } from 'mongoose';
import { AD_PLACEMENT_SURFACES, type AdPlacementSurface } from './ad_placements';

export const COLLECTION = 'monetization_events' as const;

export const MONETIZATION_EVENT_TYPES = [
  'Impression',
  'Click',
  'FeaturedImpression',
  'FeaturedClick',
  'OrganicClick',
  'AdImpression',
  'AdClick',
] as const;
export type MonetizationEventType = (typeof MONETIZATION_EVENT_TYPES)[number];

export const MONETIZATION_ENTITY_TYPES = ['Community', 'Plan'] as const;
export type MonetizationEntityType = (typeof MONETIZATION_ENTITY_TYPES)[number];

export const MONETIZATION_TABS = ['Nc', 'Fp', 'Qmi'] as const;
export type MonetizationTab = (typeof MONETIZATION_TABS)[number];

export const MONETIZATION_ORIGINS = ['Site', 'IframeBranded', 'LandingBranded'] as const;
export type MonetizationOrigin = (typeof MONETIZATION_ORIGINS)[number];

export const MONETIZATION_ATTRIBUTIONS = ['Organic', 'Featured', 'Ad'] as const;
export type MonetizationAttribution = (typeof MONETIZATION_ATTRIBUTIONS)[number];

export interface MonetizationEventMetadata {
  county?: string;
  origin?: MonetizationOrigin;
  surface?: AdPlacementSurface;
  tab?: MonetizationTab;
  attribution?: MonetizationAttribution;
  sessionId?: string;
}

export interface MonetizationEvent {
  _id: Types.ObjectId;
  eventType: MonetizationEventType;
  entityType?: MonetizationEntityType;
  creativeId: string;
  project?: Types.ObjectId;
  homeDesign?: Types.ObjectId;
  agent?: Types.ObjectId;
  user?: Types.ObjectId;
  tab?: MonetizationTab;
  county?: string;
  origin?: MonetizationOrigin;
  attribution?: MonetizationAttribution;
  surface?: AdPlacementSurface;
  sessionId?: string;
  timestamp: Date;
  metadata?: MonetizationEventMetadata;
  createdAt: Date;
  updatedAt: Date;
}

const MonetizationEventMetadataSchema = new Schema<MonetizationEventMetadata>(
  {
    county: { type: String },
    origin: { type: String, enum: MONETIZATION_ORIGINS },
    surface: { type: String, enum: AD_PLACEMENT_SURFACES },
    tab: { type: String, enum: MONETIZATION_TABS },
    attribution: { type: String, enum: MONETIZATION_ATTRIBUTIONS },
    sessionId: { type: String },
  },
  { _id: false },
);

export const MonetizationEventSchema = new Schema<MonetizationEvent>(
  {
    eventType: { type: String, enum: MONETIZATION_EVENT_TYPES, required: true },
    entityType: { type: String, enum: MONETIZATION_ENTITY_TYPES },
    creativeId: { type: String, required: true },
    project: { type: Schema.Types.ObjectId, ref: 'NewProject' },
    homeDesign: { type: Schema.Types.ObjectId, ref: 'HomeDesign' },
    agent: { type: Schema.Types.ObjectId, ref: 'User' },
    user: { type: Schema.Types.ObjectId, ref: 'User' },
    tab: { type: String, enum: MONETIZATION_TABS },
    county: { type: String },
    origin: { type: String, enum: MONETIZATION_ORIGINS },
    attribution: { type: String, enum: MONETIZATION_ATTRIBUTIONS },
    surface: { type: String, enum: AD_PLACEMENT_SURFACES },
    sessionId: { type: String },
    timestamp: { type: Date, default: () => new Date(), required: true },
    metadata: { type: MonetizationEventMetadataSchema },
  },
  { timestamps: true, collection: COLLECTION },
);

MonetizationEventSchema.index({ eventType: 1, timestamp: -1 }, { name: 'idx_me_type_ts' });
MonetizationEventSchema.index({ creativeId: 1, timestamp: -1 }, { name: 'idx_me_creative_ts' });

export const MonetizationEventModel =
  (models.MonetizationEvent as Model<MonetizationEvent>) ||
  model<MonetizationEvent>('MonetizationEvent', MonetizationEventSchema);
