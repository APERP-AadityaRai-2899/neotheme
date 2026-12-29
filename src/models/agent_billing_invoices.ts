import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'agent_billing_invoices' as const;

export interface AgentInvoiceLineItem {
  name: string;
  description?: string | null;
  code?: string | null;
  quantity: number;
  price: number;
  itemTotal: number;
}

export interface AgentInvoicePayment {
  date: string;
  amount: number;
  mode: string;
  cardType?: string | null;
  lastFourDigits?: string | null;
  referenceNumber?: string | null;
}

export interface AgentInvoiceCoupon {
  code: string;
  name: string;
  discountAmount: number;
}

export interface AgentInvoiceDetail {
  invoiceId: string;
  number: string;
  status: string;
  invoiceDate: string;
  dueDate?: string | null;
  total: number;
  balance: number;
  currencyCode: string;
  currencySymbol?: string | null;
  paymentMade: number;
  subTotal: number;
  taxTotal: number;
  discountTotal: number;
  paidOn?: string | null;
  paymentMethod?: string | null;
  planCode?: string | null;
  servicePeriodStart?: string | null;
  servicePeriodEnd?: string | null;
  subscriptionStatus?: string | null;
  payments: AgentInvoicePayment[];
  lineItems: AgentInvoiceLineItem[];
  coupons: AgentInvoiceCoupon[];
}

export interface AgentBillingInvoice {
  _id: Types.ObjectId;
  email: string;
  invoiceId: string;
  number: string;
  status: string;
  invoiceDate: string;
  dueDate?: string | null;
  total: number;
  balance: number;
  currencyCode: string;
  currencySymbol?: string | null;
  detail?: AgentInvoiceDetail;
  syncedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const AgentInvoiceLineItemSchema = new Schema<AgentInvoiceLineItem>(
  {
    name: { type: String, required: true },
    description: { type: String, default: null },
    code: { type: String, default: null },
    quantity: { type: Number, required: true },
    price: { type: Number, required: true },
    itemTotal: { type: Number, required: true },
  },
  { _id: false },
);

const AgentInvoicePaymentSchema = new Schema<AgentInvoicePayment>(
  {
    date: { type: String, required: true },
    amount: { type: Number, required: true },
    mode: { type: String, required: true },
    cardType: { type: String, default: null },
    lastFourDigits: { type: String, default: null },
    referenceNumber: { type: String, default: null },
  },
  { _id: false },
);

const AgentInvoiceCouponSchema = new Schema<AgentInvoiceCoupon>(
  {
    code: { type: String, required: true },
    name: { type: String, required: true },
    discountAmount: { type: Number, required: true },
  },
  { _id: false },
);

const AgentInvoiceDetailSchema = new Schema<AgentInvoiceDetail>(
  {
    invoiceId: { type: String, required: true },
    number: { type: String, required: true },
    status: { type: String, required: true },
    invoiceDate: { type: String, required: true },
    dueDate: { type: String, default: null },
    total: { type: Number, required: true },
    balance: { type: Number, required: true },
    currencyCode: { type: String, required: true },
    currencySymbol: { type: String, default: null },
    paymentMade: { type: Number, default: 0 },
    subTotal: { type: Number, default: 0 },
    taxTotal: { type: Number, default: 0 },
    discountTotal: { type: Number, default: 0 },
    paidOn: { type: String, default: null },
    paymentMethod: { type: String, default: null },
    planCode: { type: String, default: null },
    servicePeriodStart: { type: String, default: null },
    servicePeriodEnd: { type: String, default: null },
    subscriptionStatus: { type: String, default: null },
    payments: { type: [AgentInvoicePaymentSchema], default: [] },
    lineItems: { type: [AgentInvoiceLineItemSchema], default: [] },
    coupons: { type: [AgentInvoiceCouponSchema], default: [] },
  },
  { _id: false },
);

export const AgentBillingInvoiceSchema = new Schema<AgentBillingInvoice>(
  {
    email: { type: String, required: true, trim: true, lowercase: true },
    invoiceId: { type: String, required: true },
    number: { type: String, required: true },
    status: { type: String, required: true },
    invoiceDate: { type: String, required: true },
    dueDate: { type: String, default: null },
    total: { type: Number, required: true },
    balance: { type: Number, required: true },
    currencyCode: { type: String, default: 'USD', required: true },
    currencySymbol: { type: String, default: null },
    detail: { type: AgentInvoiceDetailSchema },
    syncedAt: { type: Date },
  },
  { timestamps: true, collection: COLLECTION },
);

AgentBillingInvoiceSchema.index({ email: 1, invoiceId: 1 }, { unique: true, name: 'email_1_invoiceId_1' });
AgentBillingInvoiceSchema.index({ email: 1, invoiceDate: -1 }, { name: 'email_1_invoiceDate_-1' });

export const AgentBillingInvoiceModel =
  (models.AgentBillingInvoice as Model<AgentBillingInvoice>) ||
  model<AgentBillingInvoice>('AgentBillingInvoice', AgentBillingInvoiceSchema);
