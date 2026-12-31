import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'usagecoupons' as const;

export interface UsageCoupon {
  _id: Types.ObjectId;
  user?: Types.ObjectId | null;
  email?: string | null;
  planBefore?: string;
  planAfter?: string;
  usedAt?: Date | null;
  source?: string | null;
  isPartnership?: boolean;
  benefitExpiresAt?: Date;
  amountPaid?: number;
  coupon?: Types.ObjectId;
  code?: string;
  createdAt: Date;
  updatedAt: Date;
}

export const UsageCouponSchema = new Schema<UsageCoupon>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    email: { type: String, trim: true, lowercase: true, default: null },
    planBefore: { type: String },
    planAfter: { type: String },
    usedAt: { type: Date, default: null },
    source: { type: String, default: null },
    isPartnership: { type: Boolean, default: false },
    benefitExpiresAt: { type: Date },
    amountPaid: { type: Number, default: 0 },
    coupon: { type: Schema.Types.ObjectId, ref: 'Coupon' },
    code: { type: String, trim: true },
  },
  { timestamps: true, collection: COLLECTION },
);

UsageCouponSchema.index({ coupon: 1, user: 1 }, { name: 'idx_usagecoupon' });
UsageCouponSchema.index({ code: 1, email: 1 }, { sparse: true, name: 'idx_usagecoupon_code_email' });
UsageCouponSchema.index({ usedAt: -1 }, { sparse: true, name: 'idx_usagecoupon_usedAt' });

export const UsageCouponModel = (models.UsageCoupon as Model<UsageCoupon>) || model<UsageCoupon>('UsageCoupon', UsageCouponSchema);
