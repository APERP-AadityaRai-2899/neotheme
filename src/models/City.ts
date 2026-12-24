/** *****************************************************************************
 * City Model
 ******************************************************************************/

import { Schema, model } from 'mongoose';

// --------------------------------------------------
// Subdocument Interfaces
// --------------------------------------------------
export interface ICityImage {
  original: string;
  large: string;
  isDefault: boolean;
}

// --------------------------------------------------
// Main City Interface
// --------------------------------------------------
export interface ICity {
  title: string;
  descriptionEN: string;
  descriptionES: string;
  descriptionPT: string;
  descriptionIT: string;
  descriptionFR: string;
  descriptionHI: string;
  descriptionZH: string;
  descriptionDE: string;
  state: string;
  images: ICityImage[];
  digitalDelete: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

// --------------------------------------------------
// Subdocument Schemas
// --------------------------------------------------
const CityImageSchema = new Schema<ICityImage>({
  original: { type: String, default: '', trim: true },
  large: { type: String, default: '', trim: true },
  isDefault: { type: Boolean, default: false }
}, { _id: false });

// --------------------------------------------------
// Main City Schema
// --------------------------------------------------
const CitySchema = new Schema<ICity>({
  title: { type: String, default: '', trim: true },
  descriptionEN: { type: String, default: '', trim: true },
  descriptionES: { type: String, default: '', trim: true },
  descriptionPT: { type: String, default: '', trim: true },
  descriptionIT: { type: String, default: '', trim: true },
  descriptionFR: { type: String, default: '', trim: true },
  descriptionHI: { type: String, default: '', trim: true },
  descriptionZH: { type: String, default: '', trim: true },
  descriptionDE: { type: String, default: '', trim: true },
  state: { type: String, default: '', trim: true },
  images: { type: [CityImageSchema], default: [] },
  digitalDelete: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
CitySchema.index({ digitalDelete: 1, title: 1 });
CitySchema.index({ title: 1 });

export default model<ICity>('City', CitySchema);
