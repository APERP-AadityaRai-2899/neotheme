import { Schema, model, models, type Model, type Types } from 'mongoose';
import { UserInformationSchema, type UserInformation } from './common';

export const COLLECTION = 'transactions' as const;

export interface TransactionCouponSnapshot {
  code?: string;
  discount?: number;
  type?: string;
}

export interface TransactionPaymentSnapshot {
  method?: string;
  amount?: number;
  transactionId?: string;
}

export interface TransactionAreaRef {
  area?: Types.ObjectId | null;
  title?: string;
}

export interface Transaction {
  _id: Types.ObjectId;
  user: Types.ObjectId;
  email?: string;
  agentName?: string;
  subscription?: Types.ObjectId | null;
  transactionId: string;
  invoiceNumber?: string;
  zohoInvoiceId?: string;
  zohoInvoiceNumber?: string;
  planId?: string;
  planName?: string;
  price: number;
  discount: number;
  finalPrice: number;
  currency: string;
  currencySymbol?: string;
  paymentMode?: string;
  paymentMethod?: string;
  payment?: TransactionPaymentSnapshot;
  subscriptionCycle?: string;
  months?: number;
  isRecurring: boolean;
  status: number;
  couponCode?: string;
  couponType?: string;
  couponName?: string;
  coupon?: TransactionCouponSnapshot | null;
  areaNames?: string;
  areas?: TransactionAreaRef[];
  source?: string;
  showAdvertising?: boolean;
  termOfUse?: boolean;
  startDate?: Date;
  endDate?: Date;
  userInformation?: UserInformation;
  webhookEventId?: string;
  txnCancelReason?: string;
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const TransactionCouponSnapshotSchema = new Schema<TransactionCouponSnapshot>(
  {
    code: { type: String },
    discount: { type: Number },
    type: { type: String },
  },
  { _id: false },
);

const TransactionPaymentSnapshotSchema = new Schema<TransactionPaymentSnapshot>(
  {
    method: { type: String },
    amount: { type: Number },
    transactionId: { type: String },
  },
  { _id: false },
);

const TransactionAreaRefSchema = new Schema<TransactionAreaRef>(
  {
    area: { type: Schema.Types.ObjectId, ref: 'Area', default: null },
    title: { type: String },
  },
  { _id: false },
);

export const TransactionSchema = new Schema<Transaction>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    email: { type: String, trim: true, lowercase: true },
    agentName: { type: String },
    subscription: { type: Schema.Types.ObjectId, ref: 'Subscription', default: null },
    transactionId: { type: String, required: true },
    invoiceNumber: { type: String },
    zohoInvoiceId: { type: String },
    zohoInvoiceNumber: { type: String },
    planId: { type: String },
    planName: { type: String },
    price: { type: Number, default: 0, required: true },
    discount: { type: Number, default: 0, required: true },
    finalPrice: { type: Number, default: 0, required: true },
    currency: { type: String, default: 'USD', required: true },
    currencySymbol: { type: String, default: '$' },
    paymentMode: { type: String },
    paymentMethod: { type: String },
    payment: { type: TransactionPaymentSnapshotSchema },
    subscriptionCycle: { type: String },
    months: { type: Number },
    isRecurring: { type: Boolean, default: false, required: true },
    status: { type: Number, required: true },
    couponCode: { type: String },
    couponType: { type: String },
    couponName: { type: String },
    coupon: { type: TransactionCouponSnapshotSchema, default: null },
    areaNames: { type: String },
    areas: { type: [TransactionAreaRefSchema] },
    source: { type: String },
    showAdvertising: { type: Boolean },
    termOfUse: { type: Boolean },
    startDate: { type: Date },
    endDate: { type: Date },
    userInformation: { type: UserInformationSchema },
    webhookEventId: { type: String },
    txnCancelReason: { type: String },
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

TransactionSchema.index({ user: 1, createdAt: -1 }, { name: 'idx_txn_user' });
TransactionSchema.index({ transactionId: 1 }, { sparse: true, name: 'idx_txn_id' });
TransactionSchema.index({ zohoInvoiceId: 1 }, { sparse: true, name: 'idx_txn_zoho' });

export const TransactionModel =
  (models.Transaction as Model<Transaction>) || model<Transaction>('Transaction', TransactionSchema);
