import { Schema, model, models, type Model, type Types } from 'mongoose';
import { UserInformationSchema, type UserInformation } from './common';

export const COLLECTION = 'buildertransactions' as const;

export interface BuilderTransaction {
  _id: Types.ObjectId;
  user: Types.ObjectId;
  project: Types.ObjectId;
  userName: string;
  projectTitle: string;
  projectLocation: string;
  transactionId: string;
  invoiceNumber: string;
  planType: string;
  planName: string;
  productDescription: string;
  price: number;
  currencySymbol: string;
  currency: string;
  specialOffer: boolean;
  paymentMode?: string;
  subscriptionCycle?: string;
  isRecurring: boolean;
  termOfUse?: boolean;
  status: number;
  startDate?: Date;
  endDate?: Date;
  paymentCycleStart?: Date | null;
  paymentCycleEnd?: Date | null;
  userInformation?: UserInformation;
  webhookEventId?: string;
  txnCancelReason?: string;
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const BuilderTransactionSchema = new Schema<BuilderTransaction>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    project: { type: Schema.Types.ObjectId, ref: 'NewProject', required: true },
    userName: { type: String, required: true },
    projectTitle: { type: String, required: true },
    projectLocation: { type: String, required: true },
    transactionId: { type: String, required: true },
    invoiceNumber: { type: String, required: true },
    planType: { type: String, required: true },
    planName: { type: String, required: true },
    productDescription: { type: String, required: true },
    price: { type: Number, required: true },
    currencySymbol: { type: String, default: '$', required: true },
    currency: { type: String, default: 'USD', required: true },
    specialOffer: { type: Boolean, default: false, required: true },
    paymentMode: { type: String },
    subscriptionCycle: { type: String },
    isRecurring: { type: Boolean, default: false, required: true },
    termOfUse: { type: Boolean },
    status: { type: Number, required: true }, // legacy: 1=Init, 2=Completed, 3=Rejected, 4=Cancelled
    startDate: { type: Date },
    endDate: { type: Date },
    paymentCycleStart: { type: Date, default: null },
    paymentCycleEnd: { type: Date, default: null },
    userInformation: { type: UserInformationSchema },
    webhookEventId: { type: String },
    txnCancelReason: { type: String },
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

BuilderTransactionSchema.index({ user: 1, createdAt: -1 }, { name: 'idx_btxn_user' });
BuilderTransactionSchema.index({ project: 1, createdAt: -1 }, { name: 'idx_btxn_project' });
BuilderTransactionSchema.index({ transactionId: 1 }, { sparse: true, name: 'idx_btxn_id' });

export const BuilderTransactionModel =
  (models.BuilderTransaction as Model<BuilderTransaction>) ||
  model<BuilderTransaction>('BuilderTransaction', BuilderTransactionSchema);
