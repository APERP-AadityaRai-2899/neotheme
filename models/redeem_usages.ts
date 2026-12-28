import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'redeem_usages' as const;

export const RedeemUsageSchema = z.object({
  _id: ObjectIdSchema,
  email: z.string().email(),
  code: z.string(),
  planBefore: z.string(),
  planAfter: z.string(),
  usedAt: z.date(),
  source: z.string().optional(),
  isPartnership: z.boolean(),
  benefitExpiresAt: z.date().optional(),
  amountPaid: z.number(),
});

export type RedeemUsageDoc = z.infer<typeof RedeemUsageSchema>;

export const REDEEM_USAGES_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { code: 1, email: 1 }, options: { name: 'idx_redeem_usage_code_email' } },
  { collection: COLLECTION, spec: { usedAt: -1 }, options: { name: 'idx_redeem_usage_date' } },
];
