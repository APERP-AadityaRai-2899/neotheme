import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'adminsubscriptions' as const;

export interface AdminSubscription {
  _id: Types.ObjectId;
  project: Types.ObjectId;
  user?: Types.ObjectId | null;
  builder?: Types.ObjectId | null;
  projectTitle: string;
  projectLocation: string;
  userName?: string;
  subscriptionType: number; // legacy: 1=Free, 2=Premium, 3=Pro, 4=Pro+Contact
  planName?: string;
  price: number;
  currency: string;
  currencySymbol: string;
  specialOffer: boolean;
  status: boolean;
  subscriptionStatus?: number; // legacy: 0=Inactive, 1=Active, 2=Inactive, 3=Active - Renew Disabled, 4=Needs renewal
  proStatus?: boolean | null;
  startDate?: Date;
  endDate?: Date;
  isSuspended: boolean;
  suspendedId?: string;
  askUpdateCard: boolean;
  editContact: boolean;
  isCancelSubscriptionByUser: boolean;
  isCancelSubscriptionByServer: boolean;
  cancelSubscriptionByUserDate?: Date;
  subscriptionId?: string;
  transactionId?: string;
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const AdminSubscriptionSchema = new Schema<AdminSubscription>(
  {
    project: { type: Schema.Types.ObjectId, ref: 'NewProject', required: true },
    user: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    builder: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    projectTitle: { type: String, required: true },
    projectLocation: { type: String, required: true },
    userName: { type: String },
    subscriptionType: { type: Number, required: true },
    planName: { type: String },
    price: { type: Number, default: 0, required: true },
    currency: { type: String, default: 'USD', required: true },
    currencySymbol: { type: String, default: '$', required: true },
    specialOffer: { type: Boolean, default: false, required: true },
    status: { type: Boolean, default: true, required: true },
    subscriptionStatus: { type: Number },
    proStatus: { type: Boolean, default: null },
    startDate: { type: Date },
    endDate: { type: Date },
    isSuspended: { type: Boolean, default: false, required: true },
    suspendedId: { type: String },
    askUpdateCard: { type: Boolean, default: false, required: true },
    editContact: { type: Boolean, default: false, required: true },
    isCancelSubscriptionByUser: { type: Boolean, default: false, required: true },
    isCancelSubscriptionByServer: { type: Boolean, default: false, required: true },
    cancelSubscriptionByUserDate: { type: Date },
    subscriptionId: { type: String },
    transactionId: { type: String },
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

AdminSubscriptionSchema.index({ project: 1, status: 1, endDate: -1 }, { name: 'idx_adminsub_proj' });
AdminSubscriptionSchema.index({ user: 1 }, { name: 'idx_adminsub_user' });

export const AdminSubscriptionModel =
  (models.AdminSubscription as Model<AdminSubscription>) ||
  model<AdminSubscription>('AdminSubscription', AdminSubscriptionSchema);
