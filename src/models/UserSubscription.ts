/** *****************************************************************************
 * UserSubscription Model
 * (Tracks user subscriptions, plan status, trial cycles, and payment renewals)
 ******************************************************************************/

import { Schema, model, Types } from 'mongoose';

// --------------------------------------------------
// Main UserSubscription Interface (Plain Interface)
// --------------------------------------------------
export interface IUserSubscription {
  user: Types.ObjectId;
  name: string;
  description?: string;
  showAdvertising: boolean;
  areaId?: string;
  areaTitle?: string;
  months: number;
  price: number;
  fprice?: number;
  currency: string;
  currencySymbol: string;
  status: boolean;
  expiryDate: string;
  domain?: string;
  lang: 'en' | 'es' | 'pt' | 'zh' | 'it' | 'fr' | 'hi' | 'de';
  remainingDays: number;
  iFrameCode?: string;
  mainColor?: string;
  secondaryColor?: string;
  landingPage?: string;
  landingUniqueCode?: string;
  isCancelSubscriptionByUser: boolean;
  isCancelSubscriptionByServer: boolean;
  cancelSubscriptionByUserDate?: Date | null;
  subscriptionStatus: number; // 0: Pending, 1: Active, 2: Expired, 3: Suspended, 4: Canceled, 5: Terminated
  transactionId?: Types.ObjectId | null;
  subscriptionId?: string;
  firstSubscriptionDate?: Date | null;
  lastRenewalDate?: Date | null;
  lastRenewalMode?: string;
  startDate?: Date | null;
  endDate?: Date | null;
  currentCycle: number;
  paymentCycles: number;
  nextPaymentDate?: Date | null;
  trialOccurrences: number;
  trialPaymentsMade: number;
  trialComplete: boolean;
  nextPaymentAmount: number;
  digitalDelete: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

// --------------------------------------------------
// Main UserSubscription Schema
// --------------------------------------------------
const UserSubscriptionSchema = new Schema<IUserSubscription>({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true, trim: true },
  description: { type: String, default: '', trim: true },
  showAdvertising: { type: Boolean, default: false },
  areaId: { type: String, default: '', trim: true },
  areaTitle: { type: String, default: '', trim: true },
  months: { type: Number, default: 1 },
  price: { type: Number, required: true, default: 0 },
  fprice: { type: Number, default: 60 },
  currency: { type: String, default: 'USD', trim: true },
  currencySymbol: { type: String, default: '$', trim: true },
  status: { type: Boolean, default: true },
  expiryDate: { type: String, default: '', trim: true },
  domain: { type: String, default: '', trim: true },
  lang: { type: String, enum: ['en', 'es', 'pt', 'zh', 'it', 'fr', 'hi', 'de'], default: 'en' },
  remainingDays: { type: Number, default: 0 },
  iFrameCode: { type: String, default: '', trim: true },
  mainColor: { type: String, default: '', trim: true },
  secondaryColor: { type: String, default: '', trim: true },
  landingPage: { type: String, default: '', trim: true },
  landingUniqueCode: { type: String, default: '', trim: true },
  isCancelSubscriptionByUser: { type: Boolean, default: false },
  isCancelSubscriptionByServer: { type: Boolean, default: false },
  cancelSubscriptionByUserDate: { type: Date, default: null },
  subscriptionStatus: { type: Number, enum: [0, 1, 2, 3, 4, 5], default: 0 },
  transactionId: { type: Schema.Types.ObjectId, ref: 'Transaction', default: null },
  subscriptionId: { type: String, default: '', trim: true },
  firstSubscriptionDate: { type: Date, default: null },
  lastRenewalDate: { type: Date, default: null },
  lastRenewalMode: { type: String, default: '', trim: true },
  startDate: { type: Date, default: null },
  endDate: { type: Date, default: null },
  currentCycle: { type: Number, default: 0 },
  paymentCycles: { type: Number, default: 0 },
  nextPaymentDate: { type: Date, default: null },
  trialOccurrences: { type: Number, default: 0 },
  trialPaymentsMade: { type: Number, default: 0 },
  trialComplete: { type: Boolean, default: false },
  nextPaymentAmount: { type: Number, default: 0 },
  digitalDelete: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
UserSubscriptionSchema.index({ user: 1, subscriptionStatus: 1 });
UserSubscriptionSchema.index({ user: 1, areaId: 1 });
UserSubscriptionSchema.index({ subscriptionId: 1 });
UserSubscriptionSchema.index({ endDate: 1, status: 1 });
UserSubscriptionSchema.index({ landingUniqueCode: 1 });

export default model<IUserSubscription>('UserSubscription', UserSubscriptionSchema);
