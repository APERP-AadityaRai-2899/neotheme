import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'outbox_events' as const;

export const OUTBOX_AGGREGATE_TYPES = [
  'NewProjects',
  'HomeDesigns',
  'Cities',
  'SeoDataGeoLocations',
  'SeoCategoryLocalityCities',
  'Areas',
  'AdPlacements',
  'FeaturedSlots',
  'SearchMonetizationAds',
  'SearchMonetizationFeatured',
  'CarouselLogos',
  'YoutubeLogos',
  'Users',
] as const;
export type OutboxAggregateType = (typeof OUTBOX_AGGREGATE_TYPES)[number];

export const OUTBOX_EVENT_TYPES = ['Upsert', 'Delete', 'ReindexAll'] as const;
export type OutboxEventType = (typeof OUTBOX_EVENT_TYPES)[number];

export const OUTBOX_STATUSES = ['Pending', 'Enqueued', 'Processed', 'Failed'] as const;
export type OutboxStatus = (typeof OUTBOX_STATUSES)[number];

export interface OutboxEventPayload {
  slug?: string;
  reason?: string;
  changedFields?: string[];
  project?: Types.ObjectId;
}

export interface OutboxEvent {
  _id: Types.ObjectId;
  aggregateType: OutboxAggregateType;
  aggregate: Types.ObjectId;
  eventType: OutboxEventType;
  payload?: OutboxEventPayload;
  status: OutboxStatus;
  attempts: number;
  lastError?: string | null;
  enqueuedAt?: Date | null;
  processedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const OutboxEventPayloadSchema = new Schema<OutboxEventPayload>(
  {
    slug: { type: String },
    reason: { type: String },
    changedFields: { type: [String] },
    project: { type: Schema.Types.ObjectId, ref: 'NewProject' },
  },
  { _id: false },
);

export const OutboxEventSchema = new Schema<OutboxEvent>(
  {
    aggregateType: { type: String, enum: OUTBOX_AGGREGATE_TYPES, required: true },
    aggregate: { type: Schema.Types.ObjectId, required: true },
    eventType: { type: String, enum: OUTBOX_EVENT_TYPES, required: true },
    payload: { type: OutboxEventPayloadSchema },
    status: { type: String, enum: OUTBOX_STATUSES, default: 'Pending', required: true },
    attempts: { type: Number, default: 0, required: true },
    lastError: { type: String, default: null },
    enqueuedAt: { type: Date, default: null },
    processedAt: { type: Date, default: null },
  },
  { timestamps: true, collection: COLLECTION },
);

OutboxEventSchema.index({ status: 1, createdAt: 1 }, { name: 'idx_outbox_status_created' });
OutboxEventSchema.index(
  { processedAt: 1 },
  { expireAfterSeconds: 2592000, name: 'ttl_outbox_processed_30d' },
);

export const OutboxEventModel =
  (models.OutboxEvent as Model<OutboxEvent>) || model<OutboxEvent>('OutboxEvent', OutboxEventSchema);
