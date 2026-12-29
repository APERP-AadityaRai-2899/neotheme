import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'brokerage_activity_events' as const;

export const BROKERAGE_ACTIVITY_EVENT_TYPES = [
  'Login',
  'LeadCreated',
  'ClientCreated',
  'CommunityShared',
  'CollectionShared',
  'FloorplanShared',
  'HomeShared',
  'SearchShared',
  'AgentInvited',
  'AgentActivated',
  'AgentRemoved',
  'BuyerTransferred',
  'BrandingUpdated',
] as const;
export type BrokerageActivityEventType = (typeof BROKERAGE_ACTIVITY_EVENT_TYPES)[number];

export interface BrokerageActivityEventMetadata {
  objectId?: string | null;
  channel?: string | null;
  invitedEmail?: string;
  role?: string;
  fromAgentId?: string;
  toAgentId?: string;
  leadId?: string;
  clientId?: string;
  note?: string;
}

export interface BrokerageActivityEvent {
  _id: Types.ObjectId;
  brokerage: Types.ObjectId;
  actorUser: Types.ObjectId;
  targetUser?: Types.ObjectId | null;
  agent?: Types.ObjectId | null;
  eventType: BrokerageActivityEventType | string;
  objectId?: string | null;
  channel?: string | null;
  metadata?: BrokerageActivityEventMetadata;
  createdAt: Date;
  updatedAt: Date;
}

const BrokerageActivityEventMetadataSchema = new Schema<BrokerageActivityEventMetadata>(
  {
    objectId: { type: String, default: null },
    channel: { type: String, default: null },
    invitedEmail: { type: String },
    role: { type: String },
    fromAgentId: { type: String },
    toAgentId: { type: String },
    leadId: { type: String },
    clientId: { type: String },
    note: { type: String },
  },
  { _id: false },
);

export const BrokerageActivityEventSchema = new Schema<BrokerageActivityEvent>(
  {
    brokerage: { type: Schema.Types.ObjectId, ref: 'Brokerage', required: true },
    actorUser: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    targetUser: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    agent: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    eventType: { type: String, enum: BROKERAGE_ACTIVITY_EVENT_TYPES, required: true },
    objectId: { type: String, default: null },
    channel: { type: String, default: null },
    metadata: { type: BrokerageActivityEventMetadataSchema },
  },
  { timestamps: true, collection: COLLECTION },
);

BrokerageActivityEventSchema.index({ brokerage: 1, createdAt: -1 }, { name: 'idx_brokerage_events' });

export const BrokerageActivityEventModel =
  (models.BrokerageActivityEvent as Model<BrokerageActivityEvent>) ||
  model<BrokerageActivityEvent>('BrokerageActivityEvent', BrokerageActivityEventSchema);
