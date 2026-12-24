/** *****************************************************************************
 * IframeProjectAnalytics Model
 * (Tracks project visits and time spent within agent embedded iFrames)
 ******************************************************************************/

import { Schema, model, Types } from 'mongoose';

export interface IIframeProjectAnalytics {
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
  createdAt?: Date;
  updatedAt?: Date;
}

const IframeProjectAnalyticsSchema = new Schema<IIframeProjectAnalytics>({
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
  digitalDelete: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
IframeProjectAnalyticsSchema.index({ agent: 1, project: 1 });
IframeProjectAnalyticsSchema.index({ project: 1, visitCount: -1 });
IframeProjectAnalyticsSchema.index({ builderId: 1, createdAt: -1 });
IframeProjectAnalyticsSchema.index({ digitalDelete: 1, createdAt: -1 });

export default model<IIframeProjectAnalytics>('IframeProjectAnalytics', IframeProjectAnalyticsSchema);
