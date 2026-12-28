import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'search_monetization_ads' as const;

export const SearchMonetizationAdSchema = z.object({
  _id: ObjectIdSchema,
  title: z.string(),
  creativeUrl: z.string(),
  clickUrl: z.string(),
  label: z.string().optional(),
  target: z.string().optional(),
  status: z.enum(['active', 'paused', 'expired', 'draft']),
  startDate: z.date(),
  endDate: z.date(),
  displayOrder: z.number(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type SearchMonetizationAdDoc = z.infer<typeof SearchMonetizationAdSchema>;

export const SEARCH_MONETIZATION_ADS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { status: 1, endDate: 1, displayOrder: 1 }, options: { name: 'idx_sma_status_end' } },
];
