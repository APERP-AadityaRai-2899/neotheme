import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'projectviews' as const;

export interface ProjectView {
  _id: Types.ObjectId;
  project: Types.ObjectId;
  count: number;
  phoneCount: number;
  whatsappCount: number;
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const ProjectViewSchema = new Schema<ProjectView>(
  {
    project: { type: Schema.Types.ObjectId, ref: 'NewProject', required: true },
    count: { type: Number, default: 0, required: true },
    phoneCount: { type: Number, default: 0, required: true },
    whatsappCount: { type: Number, default: 0, required: true },
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

ProjectViewSchema.index({ project: 1 }, { name: 'idx_projectviews_project' });

export const ProjectViewModel =
  (models.ProjectView as Model<ProjectView>) || model<ProjectView>('ProjectView', ProjectViewSchema);
