import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'legalTermsHistory' as const;

export const LegalTermsHistorySchema = z.object({
  _id: ObjectIdSchema,
  role: z.string(),
  version: z.string(),
  title: z.string(),
  htmlContent: z.string(),
  publishedAt: z.date(),
  updatedAt: z.date(),
  updatedBy: z.string().optional(),
});

export type LegalTermsHistoryDoc = z.infer<typeof LegalTermsHistorySchema>;

export const LEGAL_TERMS_HISTORY_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { role: 1, publishedAt: -1 }, options: { name: 'idx_legal_history' } },
];
