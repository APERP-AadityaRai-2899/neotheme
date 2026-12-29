import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'legalTermsHistory' as const;

export interface LegalTermsHistory {
  _id: Types.ObjectId;
  role: string;
  version: string;
  title: string;
  htmlContent: string;
  publishedAt: Date;
  updatedBy?: string;
  createdAt: Date;
  updatedAt: Date;
}

export const LegalTermsHistorySchema = new Schema<LegalTermsHistory>(
  {
    role: { type: String, required: true },
    version: { type: String, required: true },
    title: { type: String, required: true },
    htmlContent: { type: String, required: true },
    publishedAt: { type: Date, required: true },
    updatedBy: { type: String },
  },
  { timestamps: true, collection: COLLECTION },
);

LegalTermsHistorySchema.index({ role: 1, publishedAt: -1 }, { name: 'idx_legal_history' });

export const LegalTermsHistoryModel =
  (models.LegalTermsHistory as Model<LegalTermsHistory>) ||
  model<LegalTermsHistory>('LegalTermsHistory', LegalTermsHistorySchema);
