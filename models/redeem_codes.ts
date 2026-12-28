import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'redeem_codes' as const;

export const RedeemCodeSchema = z.object({
  _id: ObjectIdSchema,
  code: z.string().min(1),
  name: z.string(),
  planId: z.string(),
  durationMonths: z.number(),
  addons: z.array(z.unknown()),
  perks: z.array(z.unknown()),
  isPartnership: z.boolean(),
  partnershipSource: z.string().optional(),
  expiryType: z.enum(['relative', 'fixed']),
  fixedExp: z.boolean(),
  fixedExpiryDate: z.date().optional(),
  validFrom: z.date().optional(),
  validUntil: z.date().optional(),
  maxUses: z.number().optional(),
  currentUses: z.number(),
  disabled: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type RedeemCodeDoc = z.infer<typeof RedeemCodeSchema>;

export const REDEEM_CODES_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { code: 1 }, options: { unique: true, name: 'uniq_redeem_code' } },
  { collection: COLLECTION, spec: { disabled: 1 }, options: { name: 'idx_redeem_disabled' } },
];
