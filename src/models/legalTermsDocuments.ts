import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'legalTermsDocuments' as const;

export interface LegalTermsDocument {
  _id: Types.ObjectId | string;
  role: string;
  version: string;
  title: string;
  htmlContent: string;
  publishedAt: Date;
  updatedBy?: string;
  createdAt: Date;
  updatedAt: Date;
}

export const LegalTermsDocumentSchema = new Schema<LegalTermsDocument>(
  {
    _id: { type: Schema.Types.Mixed, required: true },
    role: { type: String, required: true },
    version: { type: String, required: true },
    title: { type: String, required: true },
    htmlContent: { type: String, required: true },
    publishedAt: { type: Date, required: true },
    updatedBy: { type: String },
  },
  { timestamps: true, collection: COLLECTION },
);

LegalTermsDocumentSchema.index({ role: 1 }, { unique: true, name: 'uniq_legal_role' });

export const LegalTermsDocumentModel =
  (models.LegalTermsDocument as Model<LegalTermsDocument>) ||
  model<LegalTermsDocument>('LegalTermsDocument', LegalTermsDocumentSchema);
