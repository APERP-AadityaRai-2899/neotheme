import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'brokerages' as const;

export const BROKERAGE_STATUSES = ['Active', 'Suspended', 'Archived'] as const;
export type BrokerageStatus = (typeof BROKERAGE_STATUSES)[number];

export const BROKERAGE_BILLING_STATUSES = ['None', 'Pending', 'Active', 'PastDue', 'Cancelled'] as const;
export type BrokerageBillingStatus = (typeof BROKERAGE_BILLING_STATUSES)[number];

export const BROKERAGE_COUPON_STATUSES = ['Pending', 'Validated', 'NextRenewal', 'NotInZoho'] as const;
export type BrokerageCouponStatus = (typeof BROKERAGE_COUPON_STATUSES)[number];

export const PARTNER_DISCOUNT_KINDS = ['FlatPerSeat', 'Percent'] as const;
export type PartnerDiscountKind = (typeof PARTNER_DISCOUNT_KINDS)[number];

export interface BrokerageBranding {
  templateId?: string | null;
  background?: string | null;
  backgroundImageUrl?: string | null;
  primaryColor?: string | null;
  secondaryColor?: string | null;
  logo?: string | null;
}

export interface PartnerDiscount {
  kind: PartnerDiscountKind;
  cents?: number;
  percent?: number;
}

export interface BrokerageBilling {
  zohoSubscriptionId?: string | null;
  zohoCustomerId?: string | null;
  status: BrokerageBillingStatus;
  seats: number;
  nextSeats?: number | null;
  couponCode?: string | null;
  couponStatus?: BrokerageCouponStatus;
  couponStartsAt?: Date | null;
  droppedCouponCode?: string | null;
  discount?: PartnerDiscount | null;
  currentTermEndsAt?: Date | null;
  lastZohoCallAt?: Date;
  pendingCheckout?: {
    url: string;
    seats: number;
    createdAt: Date;
    couponCode?: string | null;
  };
  updatedAt?: Date;
}

export interface Brokerage {
  _id: Types.ObjectId;
  name: string;
  status: BrokerageStatus;
  licenseCap: number;
  code?: Types.ObjectId | null;
  ownerMembership?: Types.ObjectId | null;
  dataOwnershipEnabled: boolean;
  ownershipPolicyVersion?: string | null;
  branding?: BrokerageBranding;
  billing?: BrokerageBilling;
  createdAt: Date;
  updatedAt: Date;
}

const BrokerageBrandingSchema = new Schema<BrokerageBranding>(
  {
    templateId: { type: String, default: null },
    background: { type: String, default: null },
    backgroundImageUrl: { type: String, default: null },
    primaryColor: { type: String, default: null },
    secondaryColor: { type: String, default: null },
    logo: { type: String, default: null },
  },
  { _id: false },
);

const PartnerDiscountSchema = new Schema<PartnerDiscount>(
  {
    kind: { type: String, enum: PARTNER_DISCOUNT_KINDS, required: true },
    cents: { type: Number },
    percent: { type: Number },
  },
  { _id: false },
);

const BrokerageBillingSchema = new Schema<BrokerageBilling>(
  {
    zohoSubscriptionId: { type: String, default: null },
    zohoCustomerId: { type: String, default: null },
    status: { type: String, enum: BROKERAGE_BILLING_STATUSES, default: 'None', required: true },
    seats: { type: Number, default: 0, required: true },
    nextSeats: { type: Number, default: null },
    couponCode: { type: String, default: null },
    couponStatus: { type: String, enum: BROKERAGE_COUPON_STATUSES },
    couponStartsAt: { type: Date, default: null },
    droppedCouponCode: { type: String, default: null },
    discount: { type: PartnerDiscountSchema, default: null },
    currentTermEndsAt: { type: Date, default: null },
    lastZohoCallAt: { type: Date },
    pendingCheckout: {
      url: { type: String },
      seats: { type: Number },
      createdAt: { type: Date },
      couponCode: { type: String, default: null },
    },
    updatedAt: { type: Date },
  },
  { _id: false },
);

export const BrokerageSchema = new Schema<Brokerage>(
  {
    name: { type: String, required: true, trim: true },
    status: { type: String, enum: BROKERAGE_STATUSES, default: 'Active', required: true },
    licenseCap: { type: Number, default: 0, min: 0, required: true },
    code: { type: Schema.Types.ObjectId, default: null },
    ownerMembership: { type: Schema.Types.ObjectId, ref: 'BrokerageMembership', default: null },
    dataOwnershipEnabled: { type: Boolean, default: false, required: true },
    ownershipPolicyVersion: { type: String, default: null },
    branding: { type: BrokerageBrandingSchema },
    billing: { type: BrokerageBillingSchema },
  },
  { timestamps: true, collection: COLLECTION },
);

BrokerageSchema.index({ status: 1 }, { name: 'idx_brokerage_status' });
BrokerageSchema.index({ code: 1 }, { sparse: true, name: 'idx_brokerage_code' });

export const BrokerageModel =
  (models.Brokerage as Model<Brokerage>) || model<Brokerage>('Brokerage', BrokerageSchema);
