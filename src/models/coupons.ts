import { Schema, model, models, type Model, type Types } from 'mongoose';
import { BILLING_PERIODS, type BillingPeriod } from './builder_project_billing';

export const COLLECTION = 'coupons' as const;

export const COUPON_TYPES = ['Discount', 'Free'] as const;
export type CouponType = (typeof COUPON_TYPES)[number];

// legacy: 'relative' | 'fixed' (lowercase in DB)
export const EXPIRY_TYPES = ['Relative', 'Fixed'] as const;
export type ExpiryType = (typeof EXPIRY_TYPES)[number];

export interface Coupon {
  _id: Types.ObjectId;
  code: string;
  name: string;
  description?: string | null;
  type: CouponType;
  planId?: string;
  discount?: number;
  months?: number; // legacy: months ?? durationMonths
  addons: string[];
  perks: string[];
  isPartnership: boolean;
  partnershipSource?: string | null;
  agentPlanId?: string;
  billing?: BillingPeriod | null; // legacy: 'monthly' | 'yearly'
  includedStates?: string[];
  packageId?: string;
  area?: Types.ObjectId | null; // legacy: areaId (string -> ObjectId)
  source?: string | null;
  subSource?: string | null;
  ssoAssociation?: string | null;
  brokerFeed?: string | null;
  showAdvertising: boolean;
  expiryType?: ExpiryType;
  fixedExp: boolean;
  validFrom?: Date | null;
  validUntil?: Date | null;
  expiryDate?: Date | null; // legacy: expiryDate ?? fixedExpiryDate
  totalUsage: number; // legacy: totalUsage ?? maxUses
  usagePerPerson: number;
  currentUses: number;
  isEnabled: boolean; // legacy: status (true/false) ?? !disabled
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
    planId: { type: String },
    discount: { type: Number },
    months: { type: Number },
    addons: { type: [String], default: [] },
    perks: { type: [String], default: [] },
    isPartnership: { type: Boolean, default: false, required: true },
    partnershipSource: { type: String, default: null },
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
