/** *****************************************************************************
 * UsageCoupon Model
 * (Tracks coupon redemption history per user)
 ******************************************************************************/

import { Schema, model, Types } from 'mongoose';

// --------------------------------------------------
// Main UsageCoupon Interface (Plain Interface)
// --------------------------------------------------
export interface IUsageCoupon {
  user: Types.ObjectId;
  coupon: Types.ObjectId;
  createdAt?: Date;
  updatedAt?: Date;
}

// --------------------------------------------------
// Main UsageCoupon Schema
// --------------------------------------------------
const UsageCouponSchema = new Schema<IUsageCoupon>({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  coupon: { type: Schema.Types.ObjectId, ref: 'Coupon', required: true }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
UsageCouponSchema.index({ user: 1, coupon: 1 });
UsageCouponSchema.index({ coupon: 1 });

export default model<IUsageCoupon>('UsageCoupon', UsageCouponSchema);
