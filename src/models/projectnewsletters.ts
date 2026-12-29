import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'projectnewsletters' as const;

export interface ProjectNewsletter {
  _id: Types.ObjectId;
  project?: Types.ObjectId | null;
  user?: Types.ObjectId | null;
  name?: string;
  email: string;
  zipCode?: string;
  acceptTerms?: boolean;
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const ProjectNewsletterSchema = new Schema<ProjectNewsletter>(
  {
    project: { type: Schema.Types.ObjectId, ref: 'NewProject', default: null },
    user: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    name: { type: String },
    email: { type: String, required: true, trim: true, lowercase: true },
    zipCode: { type: String },
    acceptTerms: { type: Boolean },
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

ProjectNewsletterSchema.index({ project: 1, createdAt: -1 }, { name: 'idx_newsletter_proj' });
ProjectNewsletterSchema.index({ email: 1 }, { name: 'idx_newsletter_email' });

export const ProjectNewsletterModel =
  (models.ProjectNewsletter as Model<ProjectNewsletter>) ||
  model<ProjectNewsletter>('ProjectNewsletter', ProjectNewsletterSchema);
