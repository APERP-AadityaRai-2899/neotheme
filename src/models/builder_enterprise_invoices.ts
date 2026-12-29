import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'builder_enterprise_invoices' as const;

export const ENTERPRISE_PAYMENT_STATUSES = ['Pending', 'Paid', 'Overdue', 'Cancelled'] as const;
export type EnterprisePaymentStatus = (typeof ENTERPRISE_PAYMENT_STATUSES)[number];

export interface BuilderEnterpriseInvoice {
  _id: Types.ObjectId;
  builderEmail: string;
  projects: Types.ObjectId[];
  totalPrice: number;
  sharedExpiration: Date;
  paymentStatus: EnterprisePaymentStatus;
  notes?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export const BuilderEnterpriseInvoiceSchema = new Schema<BuilderEnterpriseInvoice>(
  {
    builderEmail: { type: String, required: true, trim: true, lowercase: true },
    projects: [{ type: Schema.Types.ObjectId, ref: 'NewProject' }],
    totalPrice: { type: Number, required: true },
    sharedExpiration: { type: Date, required: true },
    paymentStatus: { type: String, enum: ENTERPRISE_PAYMENT_STATUSES, default: 'Pending', required: true },
    notes: { type: String, default: null },
  },
  { timestamps: true, collection: COLLECTION },
);

BuilderEnterpriseInvoiceSchema.index(
  { builderEmail: 1, paymentStatus: 1 },
  { name: 'idx_bei_email' },
);

export const BuilderEnterpriseInvoiceModel =
  (models.BuilderEnterpriseInvoice as Model<BuilderEnterpriseInvoice>) ||
  model<BuilderEnterpriseInvoice>('BuilderEnterpriseInvoice', BuilderEnterpriseInvoiceSchema);
