import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'usagecoupons' as const;

export interface UsageCoupon {
  _id: Types.ObjectId;
  user: Types.ObjectId;
  coupon: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export const UsageCouponSchema = new Schema<UsageCoupon>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    coupon: { type: Schema.Types.ObjectId, ref: 'Coupon', required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

UsageCouponSchema.index({ coupon: 1, user: 1 }, { name: 'idx_usagecoupon' });

export const UsageCouponModel =
  (models.UsageCoupon as Model<UsageCoupon>) || model<UsageCoupon>('UsageCoupon', UsageCouponSchema);
