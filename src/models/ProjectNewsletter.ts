/** *****************************************************************************
 * ProjectNewsletter Model
 * (Tracks user subscriptions and email updates for specific projects)
 ******************************************************************************/

import { Schema, model, Types } from 'mongoose';

export interface IProjectNewsletter {
  user: Types.ObjectId;
  project: Types.ObjectId;
  zipCode: string;
  acceptTerms: boolean;
  digitalDelete: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const ProjectNewsletterSchema = new Schema<IProjectNewsletter>({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  project: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
  zipCode: { type: String, default: '', trim: true },
  acceptTerms: { type: Boolean, default: false },
  digitalDelete: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
ProjectNewsletterSchema.index({ user: 1, project: 1 });
ProjectNewsletterSchema.index({ project: 1, digitalDelete: 1 });
ProjectNewsletterSchema.index({ digitalDelete: 1, createdAt: -1 });

export default model<IProjectNewsletter>('ProjectNewsletter', ProjectNewsletterSchema);
