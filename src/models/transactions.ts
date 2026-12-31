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
export interface TransactionResponse {
  messages?: {
    resultCode?: string;
    message?: { code?: string }[];
  };
  transactionResponse?: {
    transId?: number;
  };
}

export interface Transaction {
  _id: Types.ObjectId;
  user: Types.ObjectId;
  email?: string;
  agentName?: string;
  subscription?: Types.ObjectId | null;
  subscriptionName?: string;
  subscriptionMonths?: string;
  subscriptionStartDate?: string;
  subscriptionEndDate?: string;
  transactionId: string;
  invoiceNumber?: string;
  zohoInvoiceId?: string;
  zohoInvoiceNumber?: string;
  planId?: string;
  planName?: string;
  price: number;
  discount: number;
  discountPercentage?: number;
  finalPrice: number;
  currency: string;
  currencySymbol?: string;
  paymentMode?: string;
  paymentMethod?: string;
  payment?: TransactionPaymentSnapshot;
  subscriptionCycle?: string | number;
  months?: number;
  isRecurring: boolean;
  isPaid?: boolean;
  isTrialPayment?: boolean;
  isRegularPayment?: boolean;
  status: number; // legacy: 1=Init, 2=Completed, 3=Rejected, 4=Cancelled
  couponCode?: string;
  couponType?: string;
  couponName?: string;
  coupon?: TransactionCouponSnapshot | null;
  areaNames?: string;
  areas?: TransactionAreaRef[]; // legacy: area[]
  source?: string;
  showAdvertising?: boolean;
  termOfUse?: boolean;
  startDate?: Date;
  endDate?: Date;
  oldId?: Types.ObjectId | null;
  originalOrderId?: Types.ObjectId | null;
  description?: string;
  trialDetails?: unknown | null;
  transactionResponse?: TransactionResponse;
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

const TransactionResponseSchema = new Schema<TransactionResponse>(
  {
    messages: {
      resultCode: { type: String },
      message: [{ code: { type: String } }],
    },
    transactionResponse: {
      transId: { type: Number },
    },
  },
  { _id: false },
);

export const TransactionSchema = new Schema<Transaction>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    email: { type: String, trim: true, lowercase: true },
    agentName: { type: String },
    subscription: { type: Schema.Types.ObjectId, ref: 'Subscription', default: null },
    subscriptionName: { type: String },
    subscriptionMonths: { type: String },
    subscriptionStartDate: { type: String },
    subscriptionEndDate: { type: String },
    transactionId: { type: String, required: true },
    invoiceNumber: { type: String },
    zohoInvoiceId: { type: String },
    zohoInvoiceNumber: { type: String },
    planId: { type: String },
    planName: { type: String },
    price: { type: Number, default: 0, required: true },
    discount: { type: Number, default: 0, required: true },
    discountPercentage: { type: Number },
    finalPrice: { type: Number, default: 0, required: true },
    currency: { type: String, default: 'USD', required: true },
    currencySymbol: { type: String, default: '$' },
    paymentMode: { type: String },
    paymentMethod: { type: String },
    payment: { type: TransactionPaymentSnapshotSchema },
    subscriptionCycle: { type: Schema.Types.Mixed },
    months: { type: Number },
    isRecurring: { type: Boolean, default: false, required: true },
    isPaid: { type: Boolean },
    isTrialPayment: { type: Boolean },
    isRegularPayment: { type: Boolean },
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
    oldId: { type: Schema.Types.ObjectId, default: null },
    originalOrderId: { type: Schema.Types.ObjectId, default: null },
    description: { type: String },
    trialDetails: { type: Schema.Types.Mixed, default: null },
    transactionResponse: { type: TransactionResponseSchema },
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

export const TransactionModel = (models.Transaction as Model<Transaction>) || model<Transaction>('Transaction', TransactionSchema);
