import { Schema, model, models, type Model, type Types } from 'mongoose';
import { LocalizedTextSchema, MediaImageItemSchema, type LocalizedText, type MediaImageItem } from './common';

export const COLLECTION = 'seocategorylocalitycities' as const;

export interface SeoCategoryLocalityCity {
  _id: Types.ObjectId;
  title?: string;
  state?: string;
  propertyType: string;
  categoryType: string;
  descriptions: LocalizedText;
  image?: MediaImageItem;
  imageUrl?: string;
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const SeoCategoryLocalityCitySchema = new Schema<SeoCategoryLocalityCity>(
  {
    title: { type: String },
    state: { type: String },
    propertyType: { type: String, required: true },
    categoryType: { type: String, required: true },
    descriptions: { type: LocalizedTextSchema, default: () => ({}) },
    image: { type: MediaImageItemSchema },
    imageUrl: { type: String },
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

SeoCategoryLocalityCitySchema.index({ state: 1, categoryType: 1 }, { name: 'idx_seocat_state' });

export const SeoCategoryLocalityCityModel =
  (models.SeoCategoryLocalityCity as Model<SeoCategoryLocalityCity>) ||
  model<SeoCategoryLocalityCity>('SeoCategoryLocalityCity', SeoCategoryLocalityCitySchema);
