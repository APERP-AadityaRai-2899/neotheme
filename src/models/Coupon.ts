/** *****************************************************************************
 * Coupon Model
 * (Defines discount codes, promotional packages, and usage limit rules)
 ******************************************************************************/

import { Schema, model } from 'mongoose';

// --------------------------------------------------
// Main Coupon Interface (Plain Interface)
// --------------------------------------------------
export interface ICoupon {
  name: string;
  code: string;
  description?: string;
  areaId?: string;
  packageId?: string;
  type: 'Free' | 'Discount';
  showAdvertising: boolean;
  discount: number;
  months: number;
  usagePerPerson: number;
  totalUsage: number;
  expiryDate: string;
  status: boolean;
  digitalDelete: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

// --------------------------------------------------
// Main Coupon Schema
// --------------------------------------------------
const CouponSchema = new Schema<ICoupon>({
  name: { type: String, required: true, trim: true },
  code: { type: String, required: true, lowercase: true, trim: true },
  description: { type: String, default: '', trim: true },
  areaId: { type: String, default: '', trim: true },
  packageId: { type: String, default: '', trim: true },
  type: { type: String, enum: ['Free', 'Discount'], default: 'Discount' },
  showAdvertising: { type: Boolean, default: false },
  discount: { type: Number, default: 0 },
  months: { type: Number, default: 1 },
  usagePerPerson: { type: Number, default: 1 },
  totalUsage: { type: Number, default: 10 },
  expiryDate: { type: String, default: '', trim: true },
  status: { type: Boolean, default: true },
  digitalDelete: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
CouponSchema.index({ code: 1 }, { unique: true });
CouponSchema.index({ status: 1, digitalDelete: 1 });

export default model<ICoupon>('Coupon', CouponSchema);
