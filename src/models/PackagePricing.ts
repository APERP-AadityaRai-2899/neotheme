/** *****************************************************************************
 * PackagePricing Model
 * (Manages package pricing tiers, discounts, and availability)
 ******************************************************************************/

import { Schema, model } from 'mongoose';

// --------------------------------------------------
// Main PackagePricing Interface (Plain Interface)
// --------------------------------------------------
export interface IPackagePricing {
  title: string;
  status: string;
  discount: number;
  digitalDelete: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

// --------------------------------------------------
// Main PackagePricing Schema
// --------------------------------------------------
const PackagePricingSchema = new Schema<IPackagePricing>({
  title: { type: String, default: '', trim: true },
  status: { type: String, default: '', trim: true },
  discount: { type: Number, default: 0 },
  digitalDelete: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
PackagePricingSchema.index({ status: 1, digitalDelete: 1 });

export default model<IPackagePricing>('PackagePricing', PackagePricingSchema);
