/** *****************************************************************************
 * SpecialOfferProperties Model
 * (Stores promotional property listings, discounted units, and quick move-in specials)
 ******************************************************************************/

import { Schema, model } from 'mongoose';

export interface ISpecialOfferImage {
  original: string;
  large: string;
  isDefault: boolean;
}

export interface ISpecialOfferProperty {
  projectId: string;
  propertyId: string;
  zoneId: string;
  propertyTitle: string;
  projectTitle: string;
  builder: string;
  price: number;
  totalArea: number;
  numberOfBeds: number;
  type: string;
  bath: number;
  maxBath: number;
  maxNumberOfBeds: number;
  specialOffer: number;
  specialOfferEndDate?: Date | null;
  images: ISpecialOfferImage[];
  isQuickMoveIn: boolean;
  digitalDelete: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const SpecialOfferImageSchema = new Schema<ISpecialOfferImage>({
  original: { type: String, default: '', trim: true },
  large: { type: String, default: '', trim: true },
  isDefault: { type: Boolean, default: false }
}, { _id: false });

const SpecialOfferPropertiesSchema = new Schema<ISpecialOfferProperty>({
  projectId: { type: String, default: '', trim: true },
  propertyId: { type: String, default: '', trim: true },
  zoneId: { type: String, default: '', trim: true },
  propertyTitle: { type: String, default: '', trim: true },
  projectTitle: { type: String, default: '', trim: true },
  builder: { type: String, default: '', trim: true },
  price: { type: Number, default: 0 },
  totalArea: { type: Number, default: 0 },
  numberOfBeds: { type: Number, default: 0 },
  type: { type: String, default: '', trim: true },
  bath: { type: Number, default: 0 },
  maxBath: { type: Number, default: 0 },
  maxNumberOfBeds: { type: Number, default: 0 },
  specialOffer: { type: Number, default: 0 },
  specialOfferEndDate: { type: Date, default: null },
  images: { type: [SpecialOfferImageSchema], default: [] },
  isQuickMoveIn: { type: Boolean, default: false },
  digitalDelete: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
SpecialOfferPropertiesSchema.index({ projectId: 1, propertyId: 1 });
SpecialOfferPropertiesSchema.index({ isQuickMoveIn: 1, price: 1 });
SpecialOfferPropertiesSchema.index({ specialOfferEndDate: 1, digitalDelete: 1 });
SpecialOfferPropertiesSchema.index({ digitalDelete: 1, createdAt: -1 });

export default model<ISpecialOfferProperty>('SpecialOfferProperties', SpecialOfferPropertiesSchema);
