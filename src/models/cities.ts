import { Schema, model, models, type Model, type Types } from 'mongoose';
import { LocalizedTextSchema, MediaImageItemSchema, type LocalizedText, type MediaImageItem } from './common';

export const COLLECTION = 'cities' as const;

export interface City {
  _id: Types.ObjectId;
  title: string;
  canonicalSlug: string;
  state: string;
  stateCode: string;
  descriptions: LocalizedText;
  images: MediaImageItem[];
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const CitySchema = new Schema<City>(
  {
    title: { type: String, required: true, trim: true },
    canonicalSlug: { type: String, required: true, trim: true }, // legacy: slugified from title
    state: { type: String, required: true },
    stateCode: { type: String, required: true }, // legacy: 2-letter code derived from state
    descriptions: { type: LocalizedTextSchema, default: () => ({}) }, // legacy: descriptionEN..ZH, descriptionHI
    images: { type: [MediaImageItemSchema], default: [] },
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

CitySchema.index({ canonicalSlug: 1 }, { unique: true, name: 'uniq_city_slug' });
CitySchema.index({ digitalDelete: 1, stateCode: 1, title: 1 }, { name: 'idx_city_state' });

export const CityModel = (models.City as Model<City>) || model<City>('City', CitySchema);
