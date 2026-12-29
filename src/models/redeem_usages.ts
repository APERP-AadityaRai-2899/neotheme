import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'redeem_usages' as const;

export interface RedeemUsage {
  _id: Types.ObjectId;
  email: string;
  code: string;
  planBefore: string;
  planAfter: string;
  usedAt: Date;
  source?: string | null;
  isPartnership: boolean;
  benefitExpiresAt?: Date;
  amountPaid: number;
  createdAt: Date;
  updatedAt: Date;
}

export const RedeemUsageSchema = new Schema<RedeemUsage>(
  {
    email: { type: String, required: true, trim: true, lowercase: true },
    code: { type: String, required: true },
    planBefore: { type: String, required: true },
    planAfter: { type: String, required: true },
    usedAt: { type: Date, required: true },
    source: { type: String, default: null },
    isPartnership: { type: Boolean, default: false, required: true },
    benefitExpiresAt: { type: Date },
    amountPaid: { type: Number, default: 0, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

RedeemUsageSchema.index({ code: 1, email: 1 }, { name: 'idx_redeem_usage_code_email' });
RedeemUsageSchema.index({ usedAt: -1 }, { name: 'idx_redeem_usage_date' });

export const RedeemUsageModel =
  (models.RedeemUsage as Model<RedeemUsage>) || model<RedeemUsage>('RedeemUsage', RedeemUsageSchema);
