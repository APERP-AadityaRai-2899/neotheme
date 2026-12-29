import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'seodatageolocations' as const;

export interface SeoDataGeoLocation {
  _id: Types.ObjectId;
  cityOrState: string;
  zipCode: string;
  address: string;
  addressType: string;
  propertyType: string;
  lat: number;
  lng: number;
  coordinates: [number, number];
  distance: number;
  createdAt: Date;
  updatedAt: Date;
}

export const SeoDataGeoLocationSchema = new Schema<SeoDataGeoLocation>(
  {
    cityOrState: { type: String, required: true },
    zipCode: { type: String, required: true },
    address: { type: String, required: true },
    addressType: { type: String, required: true },
    propertyType: { type: String, required: true },
    lat: { type: Number },
    lng: { type: Number },
    coordinates: { type: [Number], required: true },
    distance: { type: Number, default: 0, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

SeoDataGeoLocationSchema.index({ cityOrState: 1, propertyType: 1 }, { name: 'idx_seogeo_city' });
SeoDataGeoLocationSchema.index({ zipCode: 1 }, { name: 'idx_seogeo_zip' });

export const SeoDataGeoLocationModel =
  (models.SeoDataGeoLocation as Model<SeoDataGeoLocation>) ||
  model<SeoDataGeoLocation>('SeoDataGeoLocation', SeoDataGeoLocationSchema);
