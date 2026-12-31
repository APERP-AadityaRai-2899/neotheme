import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'usersubscriptions' as const;

export interface UserSubscription {
  _id: Types.ObjectId;
  user: Types.ObjectId;
  name?: string;
  tier?: string;
  agentType?: string;
  zohoSubscriptionId?: string;
  subscription?: Types.ObjectId | null;
  transaction?: Types.ObjectId | null;
  status: boolean;
  subscriptionStatus: number;
  price: number;
  finalPrice: number;
  currency: string;
  currencySymbol: string;
  months: number;
  remainingDays?: number;
  startDate?: Date;
  endDate?: Date;
  expiryDate?: string | Date;
  nextPaymentDate?: Date;
  nextPaymentAmount?: number;
  lastRenewalDate?: Date;
  lastRenewalMode?: string;
  currentCycle?: number;
  paymentCycles?: number;
  trialComplete?: boolean;
  trialOccurrences?: number;
  trialPaymentsMade?: number;
  isCancelSubscriptionByUser: boolean;
  isCancelSubscriptionByServer: boolean;
  cancelSubscriptionByUserDate?: Date;
  area?: Types.ObjectId | null;
  areaTitle?: string;
  city?: string;
  description?: string;
  domain?: string;
  lang?: string;
  mainColor?: string;
  secondaryColor?: string;
  showAdvertising: boolean;
  iFrameCode?: string;
  landingPage?: string;
  landingUniqueCode?: string;
  useOldIframe: boolean;
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const UserSubscriptionSchema = new Schema<UserSubscription>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String },
    tier: { type: String },
    agentType: { type: String },
    zohoSubscriptionId: { type: String },
    subscription: { type: Schema.Types.ObjectId, ref: 'Subscription', default: null }, // legacy: subscriptionId (Authorize.Net ARB ID; string in DB -> zohoSubscriptionId / ObjectId lookup)
    transaction: { type: Schema.Types.ObjectId, ref: 'Transaction', default: null }, // legacy: transactionId
    status: { type: Boolean, default: true, required: true },
    subscriptionStatus: { type: Number, default: 1, required: true }, // legacy: 1=Active, 2=Inactive, 3=Active - Renew Disabled, 4=Needs renewal
    price: { type: Number, default: 0, required: true },
    finalPrice: { type: Number, default: 0, required: true }, // legacy: fprice
    currency: { type: String, default: 'USD', required: true },
    currencySymbol: { type: String, default: '$', required: true },
    months: { type: Number, default: 1, required: true },
    remainingDays: { type: Number },
    startDate: { type: Date },
    endDate: { type: Date },
    expiryDate: { type: Schema.Types.Mixed },
    nextPaymentDate: { type: Date },
    nextPaymentAmount: { type: Number },
    lastRenewalDate: { type: Date },
    lastRenewalMode: { type: String },
    currentCycle: { type: Number },
    paymentCycles: { type: Number },
    trialComplete: { type: Boolean },
    trialOccurrences: { type: Number },
    trialPaymentsMade: { type: Number },
    isCancelSubscriptionByUser: { type: Boolean, default: false, required: true },
    isCancelSubscriptionByServer: { type: Boolean, default: false, required: true },
    cancelSubscriptionByUserDate: { type: Date },
    area: { type: Schema.Types.ObjectId, ref: 'Area', default: null }, // legacy: areaId (string -> ObjectId)
    areaTitle: { type: String },
    city: { type: String },
    description: { type: String },
    domain: { type: String },
    lang: { type: String },
    mainColor: { type: String },
    secondaryColor: { type: String },
    showAdvertising: { type: Boolean, default: false, required: true },
    iFrameCode: { type: String },
    landingPage: { type: String },
    landingUniqueCode: { type: String },
    useOldIframe: { type: Boolean, default: false, required: true }, // legacy: use_old_iframe
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

UserSubscriptionSchema.index({ user: 1, status: 1, endDate: -1 }, { name: 'idx_usersub_user' });
UserSubscriptionSchema.index({ zohoSubscriptionId: 1 }, { sparse: true, name: 'idx_usersub_zoho' });
UserSubscriptionSchema.index({ subscription: 1 }, { sparse: true, name: 'idx_usersub_subid' });

export const UserSubscriptionModel = (models.UserSubscription as Model<UserSubscription>) || model<UserSubscription>('UserSubscription', UserSubscriptionSchema);
