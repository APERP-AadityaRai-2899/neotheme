import { Schema, model, models, type Model, type Types } from 'mongoose';
import { SearchFiltersSchema, type SearchFilters } from './common';

export const COLLECTION = 'agentEmbedVisitors' as const;

export interface VisitorSavedSearch {
  id: string;
  name: string;
  filters: SearchFilters;
  url: string;
  createdAt: Date;
}

export interface VisitorFeedback {
  id: string;
  type: string;
  listingId?: string;
  body: string;
  rating?: number;
  communityName?: string;
  planName?: string;
  createdAt: Date;
}

export interface AgentEmbedVisitor {
  _id: Types.ObjectId;
  legacyId?: string;
  crmLeadId?: string;
  agent: Types.ObjectId;
  surfaceType: string;
  landingSlug?: string;
  email: string;
  phone?: string;
  emailVerifiedAt?: Date;
  savedSearches: VisitorSavedSearch[];
  savedListingIds: string[];
  feedback: VisitorFeedback[];
  firstSeenAt: Date;
  lastSeenAt: Date;
  lastSessionAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const VisitorSavedSearchSchema = new Schema<VisitorSavedSearch>(
  {
    id: { type: String, required: true },
    name: { type: String, required: true },
    filters: { type: SearchFiltersSchema, default: () => ({}) },
    url: { type: String, required: true },
    createdAt: { type: Date, required: true },
  },
  { _id: false },
);

const VisitorFeedbackSchema = new Schema<VisitorFeedback>(
  {
    id: { type: String, required: true },
    type: { type: String, required: true },
    listingId: { type: String },
    body: { type: String, required: true },
    rating: { type: Number },
    communityName: { type: String },
    planName: { type: String },
    createdAt: { type: Date, required: true },
  },
  { _id: false },
);

export const AgentEmbedVisitorSchema = new Schema<AgentEmbedVisitor>(
  {
    legacyId: { type: String }, // legacy: id
    crmLeadId: { type: String },
    agent: { type: Schema.Types.ObjectId, ref: 'User', required: true }, // legacy: agentId
    surfaceType: { type: String, required: true },
    landingSlug: { type: String },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String },
    emailVerifiedAt: { type: Date },
    savedSearches: { type: [VisitorSavedSearchSchema], default: [] },
    savedListingIds: { type: [String], default: [] },
    feedback: { type: [VisitorFeedbackSchema], default: [] },
    firstSeenAt: { type: Date, required: true },
    lastSeenAt: { type: Date, required: true },
    lastSessionAt: { type: Date, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

AgentEmbedVisitorSchema.index({ legacyId: 1 }, { unique: true, sparse: true, name: 'uniq_embed_visitor_id' });
AgentEmbedVisitorSchema.index({ agent: 1, email: 1 }, { name: 'idx_embed_visitor' });
AgentEmbedVisitorSchema.index({ lastSeenAt: -1 }, { name: 'idx_embed_last_seen' });

export const AgentEmbedVisitorModel =
  (models.AgentEmbedVisitor as Model<AgentEmbedVisitor>) ||
  model<AgentEmbedVisitor>('AgentEmbedVisitor', AgentEmbedVisitorSchema);
