import { Schema, model, models, type Model, type Types } from 'mongoose';
import { BILLING_PERIODS, type BillingPeriod } from './builder_project_billing';

export const COLLECTION = 'get_core_checkouts' as const;

export const GET_CORE_CHECKOUT_STATUSES = ['Pending', 'Completed', 'Expired', 'Cancelled'] as const;
export type GetCoreCheckoutStatus = (typeof GET_CORE_CHECKOUT_STATUSES)[number];

// Note: collection has 0 docs in neo-db/neo-staging-db and 0 direct DB calls in NEOHOMEPAGE;
// modeled from NEOHOMEPAGE GetCore/Zoho checkout flows (meta-pixel.ts, plan-states, zoho_pending_subscriptions).
export interface GetCoreCheckout {
  _id: Types.ObjectId;
  user?: Types.ObjectId | null;
  email: string;
  planId: string;
  billing: BillingPeriod;
  status: GetCoreCheckoutStatus;
  entryPath?: string | null;
  checkoutUrl?: string | null;
  zohoCheckoutId?: string | null;
  zohoSubscriptionId?: string | null;
  couponCode?: string | null;
  selectedStates?: string[];
  completedAt?: Date | null;
  expiresAt?: Date | null;
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const GetCoreCheckoutSchema = new Schema<GetCoreCheckout>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    email: { type: String, required: true, trim: true, lowercase: true },
    planId: { type: String, default: 'starter', required: true },
    billing: { type: String, enum: BILLING_PERIODS, required: true },
    status: { type: String, enum: GET_CORE_CHECKOUT_STATUSES, default: 'Pending', required: true },
    entryPath: { type: String, default: null },
    checkoutUrl: { type: String, default: null },
    zohoCheckoutId: { type: String, default: null },
    zohoSubscriptionId: { type: String, default: null },
    couponCode: { type: String, default: null },
    selectedStates: { type: [String], default: undefined },
    completedAt: { type: Date, default: null },
    expiresAt: { type: Date, default: null },
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

GetCoreCheckoutSchema.index({ email: 1, status: 1, createdAt: -1 }, { name: 'idx_get_core_checkout_email' });
GetCoreCheckoutSchema.index({ user: 1, createdAt: -1 }, { name: 'idx_get_core_checkout_user' });

export const GetCoreCheckoutModel =
  (models.GetCoreCheckout as Model<GetCoreCheckout>) ||
  model<GetCoreCheckout>('GetCoreCheckout', GetCoreCheckoutSchema);
