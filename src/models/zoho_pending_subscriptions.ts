import { Schema, model, models, type Model, type Types } from 'mongoose';
import { BILLING_PERIODS, type BillingPeriod } from './builder_project_billing';

export const COLLECTION = 'zoho_pending_subscriptions' as const;

export interface ZohoPendingSubscription {
  _id: Types.ObjectId;
  email: string;
  agent_plan_id: string;
  billing: BillingPeriod;
  current_period_end?: Date | null;
  applied_at?: Date | null;
  payer_notified_at?: Date | null;
  ops_notified_at?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export const ZohoPendingSubscriptionSchema = new Schema<ZohoPendingSubscription>(
  {
    email: { type: String, required: true, trim: true, lowercase: true },
    agent_plan_id: { type: String, required: true },
    billing: { type: String, enum: BILLING_PERIODS, required: true }, // legacy: 'monthly' | 'yearly' (lowercase)
    current_period_end: { type: Date, default: null },
    applied_at: { type: Date, default: null },
    payer_notified_at: { type: Date, default: null },
    ops_notified_at: { type: Date, default: null },
  },
  { timestamps: true, collection: COLLECTION },
);

ZohoPendingSubscriptionSchema.index({ email: 1, applied_at: 1 }, { name: 'idx_zoho_pending_email' });

export const ZohoPendingSubscriptionModel =
  (models.ZohoPendingSubscription as Model<ZohoPendingSubscription>) ||
  model<ZohoPendingSubscription>('ZohoPendingSubscription', ZohoPendingSubscriptionSchema);
