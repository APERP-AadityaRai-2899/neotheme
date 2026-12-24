/** *****************************************************************************
 * IframeProjectAnalyticsTimePeriod Model
 * (Date-partitioned project analytics for agent iFrames)
 ******************************************************************************/

import { Schema, model, Types } from 'mongoose';

export interface IIframeProjectAnalyticsTimePeriod {
  agent: string;
  project: Types.ObjectId;
  visitCount: number;
  projectTitle: string;
  address: string;
  zipCode: string;
  city: string;
  state: string;
  country: string;
  county: string;
  timeSpent: number;
  builderName: string;
  builderId: string;
  digitalDelete: boolean;
  date?: Date | null;
  createdAt?: Date;
  updatedAt?: Date;
}

const IframeProjectAnalyticsTimePeriodSchema = new Schema<IIframeProjectAnalyticsTimePeriod>({
  agent: { type: String, default: '', trim: true },
  project: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
  visitCount: { type: Number, default: 0 },
  projectTitle: { type: String, default: '', trim: true },
  address: { type: String, default: '', trim: true },
  zipCode: { type: String, default: '', trim: true },
  city: { type: String, default: '', trim: true },
  state: { type: String, default: '', trim: true },
  country: { type: String, default: '', trim: true },
  county: { type: String, default: '', trim: true },
  timeSpent: { type: Number, default: 0 },
  builderName: { type: String, default: '', trim: true },
  builderId: { type: String, default: '', trim: true },
  digitalDelete: { type: Boolean, default: false },
  date: { type: Date, default: null }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
IframeProjectAnalyticsTimePeriodSchema.index({ agent: 1, project: 1, date: -1 });
IframeProjectAnalyticsTimePeriodSchema.index({ project: 1, date: -1 });
IframeProjectAnalyticsTimePeriodSchema.index({ date: -1, visitCount: -1 });
IframeProjectAnalyticsTimePeriodSchema.index({ digitalDelete: 1, createdAt: -1 });

export default model<IIframeProjectAnalyticsTimePeriod>('IframeProjectAnalyticsTimePeriod', IframeProjectAnalyticsTimePeriodSchema);
