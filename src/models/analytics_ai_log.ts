import { Schema, model, models, type Model, type Types } from 'mongoose';
import { SearchFiltersSchema, type SearchFilters } from './common';

export const COLLECTION = 'analytics_ai_log' as const;

export const AI_LOG_VOTES = ['Up', 'Down'] as const;
export type AiLogVote = (typeof AI_LOG_VOTES)[number];

export interface AnalyticsAiToolRun {
  name: string;
  ok: boolean;
  ms: number;
}

export interface AnalyticsAiLog {
  _id: Types.ObjectId;
  id: string;
  user: Types.ObjectId;
  email: string;
  role: string;
  question: string;
  filters: SearchFilters;
  tools: AnalyticsAiToolRun[];
  model: string;
  inputTokens: number;
  outputTokens: number;
  latencyMs: number;
  cacheHit: boolean;
  vote?: AiLogVote | null;
  votedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const AnalyticsAiToolRunSchema = new Schema<AnalyticsAiToolRun>(
  {
    name: { type: String, required: true },
    ok: { type: Boolean, required: true },
    ms: { type: Number, required: true },
  },
  { _id: false },
);

export const AnalyticsAiLogSchema = new Schema<AnalyticsAiLog>(
  {
    id: { type: String, required: true },
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    role: { type: String, required: true },
    question: { type: String, required: true },
    filters: { type: SearchFiltersSchema, default: () => ({}) },
    tools: { type: [AnalyticsAiToolRunSchema], default: [] },
    model: { type: String, required: true },
    inputTokens: { type: Number, required: true },
    outputTokens: { type: Number, required: true },
    latencyMs: { type: Number, required: true },
    cacheHit: { type: Boolean, default: false, required: true },
    vote: { type: String, enum: AI_LOG_VOTES, default: null },
    votedAt: { type: Date },
  },
  { timestamps: true, collection: COLLECTION },
);

AnalyticsAiLogSchema.index({ id: 1, user: 1 }, { name: 'idx_aal_id_user' });
AnalyticsAiLogSchema.index({ createdAt: -1 }, { name: 'idx_aal_created' });

export const AnalyticsAiLogModel =
  (models.AnalyticsAiLog as Model<AnalyticsAiLog>) ||
  model<AnalyticsAiLog>('AnalyticsAiLog', AnalyticsAiLogSchema);
