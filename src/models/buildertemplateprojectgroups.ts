import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'buildertemplateprojectgroups' as const;

export interface BuilderTemplateProjectGroup {
  _id: Types.ObjectId;
  name: string;
  projects: Types.ObjectId[];
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const BuilderTemplateProjectGroupSchema = new Schema<BuilderTemplateProjectGroup>(
  {
    name: { type: String, required: true },
    projects: [{ type: Schema.Types.ObjectId, ref: 'NewProject' }],
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

BuilderTemplateProjectGroupSchema.index({ name: 1, digitalDelete: 1 }, { name: 'idx_btpg_name' });

export const BuilderTemplateProjectGroupModel =
  (models.BuilderTemplateProjectGroup as Model<BuilderTemplateProjectGroup>) ||
  model<BuilderTemplateProjectGroup>('BuilderTemplateProjectGroup', BuilderTemplateProjectGroupSchema);
