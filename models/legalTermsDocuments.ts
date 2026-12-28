import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'legalTermsDocuments' as const;

export const LegalTermsDocumentSchema = z.object({
  _id: z.union([ObjectIdSchema, z.string()]),
  role: z.string(),
  version: z.string(),
  title: z.string(),
  htmlContent: z.string(),
  publishedAt: z.date(),
  updatedAt: z.date(),
  updatedBy: z.string().optional(),
});

export type LegalTermsDocumentDoc = z.infer<typeof LegalTermsDocumentSchema>;

export const LEGAL_TERMS_DOCUMENTS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { role: 1 }, options: { unique: true, name: 'uniq_legal_role' } },
];
