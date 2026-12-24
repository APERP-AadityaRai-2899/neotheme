/** *****************************************************************************
 * Transaction Model
 * (Stores payment transactions, invoices, gateway callbacks, discounts, and subscriptions)
 ******************************************************************************/

import { Schema, model, Types } from 'mongoose';

// --------------------------------------------------
// Subdocument Interfaces
// --------------------------------------------------
export interface ITransactionArea {
  areaId?: string;
  title?: string;
}

export interface ITrialDetails {
  trialNumber: number;
  totalTrialPayments: number;
  isLastTrial: boolean;
  originalPrice: number;
  trialPrice: number;
}

// --------------------------------------------------
// Main Transaction Interface (Plain Interface)
// --------------------------------------------------
export interface ITransaction {
  user: Types.ObjectId;
  invoiceNumber: number;
  agentName: string;
  showAdvertising: boolean;
  subscription?: Types.ObjectId | null;
  area: ITransactionArea[];
  subscriptionName?: string;
  subscriptionMonths?: string;
  subscriptionStartDate?: string;
  subscriptionEndDate?: string;
  price: number;
  discount: number;
  discountPercentage: number;
  couponName?: string;
  couponCode?: string;
  couponType?: string;
  finalPrice: number;
  currency: string;
  currencySymbol: string;
  userInformation?: Record<string, any>;
  transactionId?: string;
  transactionResponse?: Record<string, any>;
  status: number; // 1: Init/Pending, 2: Completed, 3: Rejected, 4: Canceled
  termOfUse: boolean;
  oldId?: Types.ObjectId | null;
  originalOrderId?: number | string;
  webhookEventId?: string;
  subscriptionId?: string;
  subscriptionCycle: number;
  paymentCycleStart?: Date | null;
  paymentCycleEnd?: Date | null;
  paymentMode: 'Direct' | 'Auto';
  paymentMethod: string;
  isPaid: boolean;
  description?: string;
  isTrialPayment: boolean;
  isRegularPayment: boolean;
  isRecurring: boolean;
  trialDetails?: ITrialDetails | null;
  txnCancelReason?: string;
  successTxnwebhook?: Record<string, any>;
  cancelTxnwebhook?: Record<string, any>;
  createdAt?: Date;
  updatedAt?: Date;
}

// --------------------------------------------------
// Sub-schemas
// --------------------------------------------------
const AreaSchema = new Schema<ITransactionArea>({
  areaId: { type: String, default: '', trim: true },
  title: { type: String, default: '', trim: true }
}, { _id: false });

const TrialDetailsSchema = new Schema<ITrialDetails>({
  trialNumber: { type: Number, required: true },
  totalTrialPayments: { type: Number, required: true },
  isLastTrial: { type: Boolean, required: true },
  originalPrice: { type: Number, required: true },
  trialPrice: { type: Number, required: true }
}, { _id: false });

// --------------------------------------------------
// Main Transaction Schema
// --------------------------------------------------
const TransactionSchema = new Schema<ITransaction>({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  invoiceNumber: { type: Number, default: 1 },
  agentName: { type: String, default: '', trim: true },
  showAdvertising: { type: Boolean, default: false },
  subscription: { type: Schema.Types.ObjectId, ref: 'Subscription', default: null },
  area: { type: [AreaSchema], default: [] },
  subscriptionName: { type: String, default: '', trim: true },
  subscriptionMonths: { type: String, default: '', trim: true },
  subscriptionStartDate: { type: String, default: '', trim: true },
  subscriptionEndDate: { type: String, default: '', trim: true },
  price: { type: Number, required: true, default: 0 },
  discount: { type: Number, default: 0 },
  discountPercentage: { type: Number, default: 0 },
  couponName: { type: String, default: '', trim: true },
  couponCode: { type: String, default: '', trim: true },
  couponType: { type: String, default: '', trim: true },
  finalPrice: { type: Number, required: true, default: 0 },
  currency: { type: String, default: 'USD', trim: true },
  currencySymbol: { type: String, default: '$', trim: true },
  userInformation: { type: Schema.Types.Mixed, default: {}},
  transactionId: { type: String, default: '', trim: true },
  transactionResponse: { type: Schema.Types.Mixed, default: {}},
  status: { type: Number, enum: [1, 2, 3, 4], default: 1 },
  termOfUse: { type: Boolean, default: true },
  oldId: { type: Schema.Types.ObjectId, default: null },
  originalOrderId: { type: Schema.Types.Mixed, default: '' },
  webhookEventId: { type: String, default: '', trim: true },
  subscriptionId: { type: String, default: '', trim: true },
  subscriptionCycle: { type: Number, default: 1 },
  paymentCycleStart: { type: Date, default: null },
  paymentCycleEnd: { type: Date, default: null },
  paymentMode: { type: String, enum: ['Direct', 'Auto'], default: 'Direct' },
  paymentMethod: { type: String, default: 'Authorize.net', trim: true },
  isPaid: { type: Boolean, default: false },
  description: { type: String, default: '', trim: true },
  isTrialPayment: { type: Boolean, default: false },
  isRegularPayment: { type: Boolean, default: true },
  isRecurring: { type: Boolean, default: false },
  trialDetails: { type: TrialDetailsSchema, default: null },
  txnCancelReason: { type: String, default: '', trim: true },
  successTxnwebhook: { type: Schema.Types.Mixed },
  cancelTxnwebhook: { type: Schema.Types.Mixed }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
TransactionSchema.index({ user: 1, status: 1 });
TransactionSchema.index({ invoiceNumber: 1 });
TransactionSchema.index({ transactionId: 1 });
TransactionSchema.index({ subscriptionId: 1 });
TransactionSchema.index({ createdAt: -1 });

export default model<ITransaction>('Transaction', TransactionSchema);
