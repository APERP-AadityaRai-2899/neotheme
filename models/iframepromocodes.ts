import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'iframepromocodes' as const;

export const IframePromoCodeSchema = z.object({
  _id: ObjectIdSchema,
  code: z.string(),
  description: z.string().optional(),
  duration_days: z.number(),
  is_single_use: z.boolean(),
  max_uses: z.number().nullable(),
  use_count: z.number(),
  redeemed_by: z.array(z.string()),
  redeemed_at: z.date().nullable().optional(),
  expires_at: z.date().nullable().optional(),
  createdAt: z.date(),
});

export type IframePromoCodeDoc = z.infer<typeof IframePromoCodeSchema>;

export const IFRAMEPROMOCODES_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { code: 1 }, options: { unique: true, name: 'uniq_ifpc_code' } },
];
