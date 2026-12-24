/** *****************************************************************************
 * ProjectAnalytics Model (This modal name is newprojectviews in previous project I change name to projectAnalytics in new model because we don't use new project anywhere)
 * (Tracks date-partitioned project page traffic, phone clicks, WhatsApp clicks, and email leads)
 ******************************************************************************/

import { Schema, model, Types } from 'mongoose';

export interface IProjectAnalytics {
  project: Types.ObjectId;
  count: number;
  phoneCount: number;
  whatsappCount: number;
  emailLeads: number;
  digitalDelete: boolean;
  date?: Date | null;
  createdAt?: Date;
  updatedAt?: Date;
}

const ProjectAnalyticsSchema = new Schema<IProjectAnalytics>({
  project: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
  count: { type: Number, default: 0 },
  phoneCount: { type: Number, default: 0 },
  whatsappCount: { type: Number, default: 0 },
  emailLeads: { type: Number, default: 0 },
  digitalDelete: { type: Boolean, default: false },
  date: { type: Date, default: null }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
ProjectAnalyticsSchema.index({ project: 1, date: -1 });
ProjectAnalyticsSchema.index({ date: -1, count: -1 });
ProjectAnalyticsSchema.index({ digitalDelete: 1, createdAt: -1 });

export default model<IProjectAnalytics>('ProjectAnalytics', ProjectAnalyticsSchema);
