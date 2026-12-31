import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'iframeprojectanalytics' as const;

export interface IframeProjectAnalytics {
  _id: Types.ObjectId;
  agent: Types.ObjectId | string;
  project?: Types.ObjectId | null;
  builder?: Types.ObjectId | string | null; // legacy: builderId
  builderName?: string;
  projectTitle?: string;
  address?: string;
  city?: string;
  county?: string;
  state?: string;
  country?: string;
  zipCode?: string;
  visitCount: number;
  timeSpent: number;
  userBrowser?: string;
  visitorId?: string | null; // legacy: visitor_id
  sessionId?: string | null; // legacy: session_id
  internal?: boolean;
  internalReasons?: string[]; // legacy: internal_reasons
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const IframeProjectAnalyticsSchema = new Schema<IframeProjectAnalytics>(
  {
    agent: { type: Schema.Types.Mixed, ref: 'User', required: true },
    project: { type: Schema.Types.ObjectId, ref: 'NewProject', default: null },
    builder: { type: Schema.Types.Mixed, ref: 'User', default: null },
    builderName: { type: String },
    projectTitle: { type: String },
    address: { type: String },
    city: { type: String },
    county: { type: String },
    state: { type: String },
    country: { type: String },
    zipCode: { type: String },
    visitCount: { type: Number, default: 1, required: true },
    timeSpent: { type: Number, default: 0, required: true },
    userBrowser: { type: String },
    visitorId: { type: String, default: null },
    sessionId: { type: String, default: null },
    internal: { type: Boolean, default: false },
    internalReasons: { type: [String], default: undefined },
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

IframeProjectAnalyticsSchema.index({ agent: 1, createdAt: -1 }, { name: 'idx_iframe_proj_agent' });
IframeProjectAnalyticsSchema.index({ project: 1, createdAt: -1 }, { name: 'idx_iframe_proj_project' });

export const IframeProjectAnalyticsModel =
  (models.IframeProjectAnalytics as Model<IframeProjectAnalytics>) ||
  model<IframeProjectAnalytics>('IframeProjectAnalytics', IframeProjectAnalyticsSchema);
