import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'ad_placements' as const;

export const AdPlacementSchema = z.object({
  _id: ObjectIdSchema,
  creativeId: z.string(),
  imageUrl: z.string(),
  linkUrl: z.string(),
  headline: z.string().optional(),
  target: z.string().optional(),
  fromDate: z.date(),
  toDate: z.date(),
  status: z.enum(['active', 'paused', 'expired', 'draft']),
  createdAt: z.date(),
});

export type AdPlacementDoc = z.infer<typeof AdPlacementSchema>;

export const AD_PLACEMENTS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { status: 1, toDate: 1 }, options: { name: 'idx_adp_status_to' } },
  { collection: COLLECTION, spec: { creativeId: 1 }, options: { name: 'idx_adp_creative' } },
];
