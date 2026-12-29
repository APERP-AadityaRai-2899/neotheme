import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'featured_config' as const;

export interface FeaturedConfig {
  _id: Types.ObjectId;
  maxFeaturedCommunities: number;
  maxFeaturedPlans: number;
  maxFeaturedQMI: number;
  updatedBy?: string;
  createdAt: Date;
  updatedAt: Date;
}

export const FeaturedConfigSchema = new Schema<FeaturedConfig>(
  {
    maxFeaturedCommunities: { type: Number, required: true },
    maxFeaturedPlans: { type: Number, required: true },
    maxFeaturedQMI: { type: Number, required: true },
    updatedBy: { type: String },
  },
  { timestamps: true, collection: COLLECTION },
);

FeaturedConfigSchema.index({ updatedAt: -1 }, { name: 'idx_fc_updated' });

export const FeaturedConfigModel =
  (models.FeaturedConfig as Model<FeaturedConfig>) ||
  model<FeaturedConfig>('FeaturedConfig', FeaturedConfigSchema);
