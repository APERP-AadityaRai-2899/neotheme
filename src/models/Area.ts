/** *****************************************************************************
 * Area Model
 ******************************************************************************/

import { Schema, model } from 'mongoose';

// --------------------------------------------------
// Subdocument Interfaces
// --------------------------------------------------
export interface IAreaLocation {
  type: string;
  location: string;
  coordinates: number[];
  state: string;
  county: string;
  city: string;
  country: string;
  countryShortName: string;
  stateShortName: string;
  zipCode: number;
  homes: number;
}

// --------------------------------------------------
// Main Area Interface
// --------------------------------------------------
export interface IArea {
  title: string;
  areaSlug: string;
  price: number;
  picture: string;
  locations: IAreaLocation[];
  homes: number;
  digitalDelete: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

// --------------------------------------------------
// Subdocument Schemas
// --------------------------------------------------
const LocationSchema = new Schema<IAreaLocation>({
  type: { type: String, default: '' },
  location: { type: String, default: '', trim: true },
  coordinates: { type: [Number], default: [] },
  state: { type: String, default: '', trim: true },
  county: { type: String, default: '', trim: true },
  city: { type: String, default: '', trim: true },
  country: { type: String, default: '', trim: true },
  countryShortName: { type: String, default: '', trim: true },
  stateShortName: { type: String, default: '', trim: true },
  zipCode: { type: Number, default: 0 },
  homes: { type: Number, default: 0 }
}, { _id: false });

// --------------------------------------------------
// Main Area Schema
// --------------------------------------------------
const AreaSchema = new Schema<IArea>({
  title: { type: String, default: '', trim: true },
  areaSlug: { type: String, default: '', trim: true },
  price: { type: Number, default: 0 },
  picture: { type: String, default: '', trim: true },
  locations: { type: [LocationSchema], default: [] },
  homes: { type: Number, default: 0 },
  digitalDelete: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
AreaSchema.index({ areaSlug: 1 });
AreaSchema.index({ digitalDelete: 1, title: 1 });
AreaSchema.index({ 'locations.coordinates': '2dsphere' });

export default model<IArea>('Area', AreaSchema);
