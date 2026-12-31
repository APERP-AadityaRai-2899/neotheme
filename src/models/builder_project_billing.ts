import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'builder_project_billing' as const;

// legacy: 'monthly' | 'yearly' (lowercase in DB)
export const BILLING_PERIODS = ['Monthly', 'Yearly'] as const;
export type BillingPeriod = (typeof BILLING_PERIODS)[number];

export interface BuilderProjectBilling {
  _id: Types.ObjectId;
  builderEmail: string;
  builderUser?: Types.ObjectId | null;
  project: Types.ObjectId;
  projectName: string;
  projectType: string;
  projectStatus: string;
  billingPeriod: BillingPeriod;
  monthlyRate: number;
  setupFeePaid: boolean;
  isActive: boolean;
  periodEnd?: Date | null;
  enterpriseInvoice?: Types.ObjectId | null;
  customPriceOverride?: number | null;
  isPromoFree: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const BuilderProjectBillingSchema = new Schema<BuilderProjectBilling>(
  {
    builderEmail: { type: String, required: true, trim: true, lowercase: true },
    builderUser: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    project: { type: Schema.Types.ObjectId, ref: 'NewProject', required: true },
    projectName: { type: String, required: true },
    projectType: { type: String, required: true },
    projectStatus: { type: String, required: true },
    billingPeriod: { type: String, enum: BILLING_PERIODS, required: true },
    monthlyRate: { type: Number, required: true },
    setupFeePaid: { type: Boolean, default: false, required: true },
    isActive: { type: Boolean, default: true, required: true },
    periodEnd: { type: Date, default: null },
    enterpriseInvoice: { type: Schema.Types.ObjectId, ref: 'BuilderEnterpriseInvoice', default: null },
    customPriceOverride: { type: Number, default: null },
    isPromoFree: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

BuilderProjectBillingSchema.index({ project: 1 }, { unique: true, name: 'uniq_bpb_project' });
BuilderProjectBillingSchema.index({ builderEmail: 1, isActive: 1 }, { name: 'idx_bpb_email' });
BuilderProjectBillingSchema.index({ builderUser: 1 }, { sparse: true, name: 'idx_bpb_user' });

export const BuilderProjectBillingModel =
  (models.BuilderProjectBilling as Model<BuilderProjectBilling>) ||
  model<BuilderProjectBilling>('BuilderProjectBilling', BuilderProjectBillingSchema);
