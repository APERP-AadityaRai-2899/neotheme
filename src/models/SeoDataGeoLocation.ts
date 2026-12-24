/** *****************************************************************************
 * SeoDataGeoLocation Model
 * (Stores SEO geolocation mapping, coordinates, zipcodes, and radius filters)
 ******************************************************************************/

import { Schema, model } from 'mongoose';

export interface ISeoDataGeoLocation {
  cityOrState: string;
  zipCode: string;
  address: string;
  addressType: string;
  lat: number;
  lng: number;
  distance: number;
  propertyType: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const SeoDataGeoLocationSchema = new Schema<ISeoDataGeoLocation>({
  cityOrState: { type: String, default: '', trim: true },
  zipCode: { type: String, default: '', trim: true },
  address: { type: String, default: '', trim: true },
  addressType: { type: String, default: '', trim: true },
  lat: { type: Number, default: 0 },
  lng: { type: Number, default: 0 },
  distance: { type: Number, default: 0 },
  propertyType: { type: String, default: '', trim: true }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
SeoDataGeoLocationSchema.index({ cityOrState: 1, propertyType: 1 });
SeoDataGeoLocationSchema.index({ zipCode: 1 });
SeoDataGeoLocationSchema.index({ lat: 1, lng: 1 });

export default model<ISeoDataGeoLocation>('SeoDataGeoLocation', SeoDataGeoLocationSchema);
