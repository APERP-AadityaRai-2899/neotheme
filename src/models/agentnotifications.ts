import { Schema, model, models, type Model, type Types } from 'mongoose';
import {
  ResultCountsSchema,
  SearchFiltersSchema,
  type ResultCounts,
  type SearchFilters,
} from './common';

export const COLLECTION = 'agentnotifications' as const;

export interface AgentNotificationMeta {
  agent?: Types.ObjectId | string;
  leadId?: string;
  communities?: string[];
  source?: string;
  listingId?: string | null;
  address?: string | null;
  name?: string | null;
  title?: string;
  sourcePath?: string;
  referrer?: string;
  searchId?: string;
  clientId?: string;
  clientName?: string;
  linked?: string;
  communityName?: string;
  planName?: string;
  visitorEmail?: string;
  planTitle?: string;
  rating?: number | null;
  sentiment?: string | null;
  body?: string;
  feedbackId?: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  message?: string;
  captureKind?: string;
  stateCounty?: string;
  zipCode?: string;
  status?: string;
  price?: string;
  searchView?: string;
  homeType?: string | null;
  q?: string | null;
  ai?: string | null;
  origin?: string;
  sessionId?: string;
  dwellMs?: number;
  resultCounts?: ResultCounts; //in this there are total floor plans, new construction , quick-move-in
  filtersSnapshot?: SearchFilters;
}

export interface AgentNotification {
  _id: Types.ObjectId;
  legacyId?: string; // legacy: id
  agent: Types.ObjectId; // legacy: agentId
  email?: string;
  category: string;
  activityType: string;
  title: string;
  href?: string;
  sourceEventId?: string;
  readAt?: Date | null;
  meta?: AgentNotificationMeta;
  createdAt: Date;
  updatedAt: Date;
}

const AgentNotificationMetaSchema = new Schema<AgentNotificationMeta>(
  {
    agent: { type: Schema.Types.ObjectId, ref: 'User' },
    leadId: { type: String },
    communities: { type: [String] },
    source: { type: String },
    listingId: { type: String, default: null },
    address: { type: String, default: null },
    name: { type: String, default: null },
    title: { type: String },
    sourcePath: { type: String },
    referrer: { type: String },
    searchId: { type: String },
    clientId: { type: String },
    clientName: { type: String },
    linked: { type: String },
    communityName: { type: String },
    planName: { type: String },
    visitorEmail: { type: String },
    planTitle: { type: String },
    rating: { type: Number, default: null },
    sentiment: { type: String, default: null },
    body: { type: String },
    feedbackId: { type: String },
    email: { type: String },
    firstName: { type: String },
    lastName: { type: String },
    message: { type: String },
    captureKind: { type: String },
    stateCounty: { type: String },
    zipCode: { type: String },
    status: { type: String },
    price: { type: String },
    searchView: { type: String },
    homeType: { type: String, default: null },
    q: { type: String, default: null },
    ai: { type: String, default: null },
    origin: { type: String },
    sessionId: { type: String },
    dwellMs: { type: Number },
    resultCounts: { type: ResultCountsSchema },
    filtersSnapshot: { type: SearchFiltersSchema },
  },
  { _id: false },
);

export const AgentNotificationSchema = new Schema<AgentNotification>(
  {
    legacyId: { type: String },
    agent: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    email: { type: String, trim: true, lowercase: true },
    category: { type: String, required: true },
    activityType: { type: String, required: true },
    title: { type: String, required: true },
    href: { type: String },
    sourceEventId: { type: String },
    readAt: { type: Date, default: null },
    meta: { type: AgentNotificationMetaSchema },
  },
  { timestamps: true, collection: COLLECTION },
);

AgentNotificationSchema.index({ agent: 1, createdAt: -1 }, { name: 'idx_notif_agent' });
AgentNotificationSchema.index({ sourceEventId: 1 }, { sparse: true, name: 'idx_notif_sourceEvent' });

export const AgentNotificationModel =
  (models.AgentNotification as Model<AgentNotification>) ||
  model<AgentNotification>('AgentNotification', AgentNotificationSchema);
