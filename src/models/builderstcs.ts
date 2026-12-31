import { Schema, model, models, type Model, type Types } from 'mongoose';
import { LocalizedTextSchema, type LocalizedText } from './common';

export const COLLECTION = 'builderstcs' as const;

export interface BuilderTcs {
  _id: Types.ObjectId;
  version?: string;
  descriptions: LocalizedText;
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const BuilderTcsSchema = new Schema<BuilderTcs>(
  {
    version: { type: String },
    descriptions: { type: LocalizedTextSchema, default: () => ({}) }, // legacy: descriptionEN, descriptionES, descriptionPT
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

BuilderTcsSchema.index({ digitalDelete: 1 }, { name: 'idx_builderstcs_active' });

export const BuilderTcsModel =
  (models.BuilderTcs as Model<BuilderTcs>) || model<BuilderTcs>('BuilderTcs', BuilderTcsSchema);
