import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'iframeprojectanalyticstimeperiods' as const;

export interface IframeProjectAnalyticsTimePeriod {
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
  date: Date;
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const IframeProjectAnalyticsTimePeriodSchema = new Schema<IframeProjectAnalyticsTimePeriod>(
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
    visitCount: { type: Number, default: 0, required: true },
    timeSpent: { type: Number, default: 0, required: true },
    date: { type: Date, required: true },
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

IframeProjectAnalyticsTimePeriodSchema.index({ agent: 1, date: -1 }, { name: 'idx_iframe_period_agent' });
IframeProjectAnalyticsTimePeriodSchema.index({ project: 1, date: -1 }, { name: 'idx_iframe_period_project' });

export const IframeProjectAnalyticsTimePeriodModel =
  (models.IframeProjectAnalyticsTimePeriod as Model<IframeProjectAnalyticsTimePeriod>) ||
  model<IframeProjectAnalyticsTimePeriod>(
    'IframeProjectAnalyticsTimePeriod',
    IframeProjectAnalyticsTimePeriodSchema,
  );
