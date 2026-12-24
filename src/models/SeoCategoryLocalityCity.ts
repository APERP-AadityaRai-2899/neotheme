/** *****************************************************************************
 * SeoCategoryLocalityCity Model
 * (Manages multilingual SEO metadata and landing content for specific localities and property types)
 ******************************************************************************/

import { Schema, model } from 'mongoose';

export interface ISeoCategoryImage {
  original?: string;
  large?: string;
  name?: string;
  slug?: string;
}

export interface ISeoCategoryLocalityCity {
  type: string;
  categoryType: string;
  state: string;
  title: string;
  image?: ISeoCategoryImage;
  descriptionEN: string;
  descriptionES: string;
  descriptionPT: string;
  descriptionIT: string;
  descriptionFR: string;
  descriptionHI: string;
  descriptionZH: string;
  descriptionDE: string;
  digitalDelete: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const SeoCategoryImageSchema = new Schema<ISeoCategoryImage>({
  original: { type: String, default: '', trim: true },
  large: { type: String, default: '', trim: true },
  name: { type: String, default: '', trim: true },
  slug: { type: String, default: '', trim: true }
}, { _id: false });

const SeoCategoryLocalityCitySchema = new Schema<ISeoCategoryLocalityCity>({
  type: { type: String, default: '', trim: true },
  categoryType: { type: String, default: '', trim: true },
  state: { type: String, default: '', trim: true },
  title: { type: String, default: '', trim: true },
  image: { type: SeoCategoryImageSchema },
  descriptionEN: { type: String, default: '', trim: true },
  descriptionES: { type: String, default: '', trim: true },
  descriptionPT: { type: String, default: '', trim: true },
  descriptionIT: { type: String, default: '', trim: true },
  descriptionFR: { type: String, default: '', trim: true },
  descriptionHI: { type: String, default: '', trim: true },
  descriptionZH: { type: String, default: '', trim: true },
  descriptionDE: { type: String, default: '', trim: true },
  digitalDelete: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
SeoCategoryLocalityCitySchema.index({ type: 1, categoryType: 1, state: 1 });
SeoCategoryLocalityCitySchema.index({ digitalDelete: 1, state: 1 });

export default model<ISeoCategoryLocalityCity>('SeoCategoryLocalityCity', SeoCategoryLocalityCitySchema);
