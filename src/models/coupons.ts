import { Schema, model, models, type Model, type Types } from 'mongoose';
import { BILLING_PERIODS, type BillingPeriod } from './builder_project_billing';

export const COLLECTION = 'coupons' as const;

export const COUPON_TYPES = ['Discount', 'Free'] as const;
export type CouponType = (typeof COUPON_TYPES)[number];

export const EXPIRY_TYPES = ['Relative', 'Fixed'] as const;
export type ExpiryType = (typeof EXPIRY_TYPES)[number];

export interface Coupon {
  _id: Types.ObjectId;
  code: string;
  name: string;
  description?: string | null;
  type: CouponType;
  discount?: number;
  months?: number;
  agentPlanId?: string;
  billing?: BillingPeriod | null;
  includedStates?: string[];
  packageId?: string;
  area?: Types.ObjectId | null;
  source?: string | null;
  subSource?: string | null;
  ssoAssociation?: string | null;
  brokerFeed?: string | null;
  showAdvertising: boolean;
  expiryType?: ExpiryType;
  fixedExp: boolean;
  validFrom?: Date | null;
  validUntil?: Date | null;
  expiryDate?: Date | null;
  totalUsage: number;
  usagePerPerson: number;
  currentUses: number;
  isEnabled: boolean;
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const CouponSchema = new Schema<Coupon>(
  {
    code: { type: String, required: true, trim: true },
    name: { type: String, required: true },
    description: { type: String, default: null },
    type: { type: String, enum: COUPON_TYPES, required: true },
    discount: { type: Number },
    months: { type: Number },
    agentPlanId: { type: String },
    billing: { type: String, enum: BILLING_PERIODS, default: null },
    includedStates: { type: [String] },
    packageId: { type: String },
    area: { type: Schema.Types.ObjectId, ref: 'Area', default: null },
    source: { type: String, default: null },
    subSource: { type: String, default: null },
    ssoAssociation: { type: String, default: null },
    brokerFeed: { type: String, default: null },
    showAdvertising: { type: Boolean, default: false, required: true },
    expiryType: { type: String, enum: EXPIRY_TYPES },
    fixedExp: { type: Boolean, default: false, required: true },
    validFrom: { type: Date, default: null },
    validUntil: { type: Date, default: null },
    expiryDate: { type: Date, default: null },
    totalUsage: { type: Number, default: 0, required: true },
    usagePerPerson: { type: Number, default: 1, required: true },
    currentUses: { type: Number, default: 0, required: true },
    isEnabled: { type: Boolean, default: true, required: true },
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

CouponSchema.index({ code: 1 }, { name: 'idx_coupon_code' });
CouponSchema.index({ isEnabled: 1, digitalDelete: 1 }, { name: 'idx_coupon_enabled' });

export const CouponModel = (models.Coupon as Model<Coupon>) || model<Coupon>('Coupon', CouponSchema);
