import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'coupons' as const;

export const CouponSchema = z.object({
  _id: ObjectIdSchema,
  code: z.string().min(1),
  name: z.string(),
  description: z.string().optional(),
  type: z.string(),
  discount: z.number().optional(),
  months: z.number().optional(),
  agentPlanId: z.string().optional(),
  billing: z.enum(['monthly', 'yearly']).nullable().optional(),
  includedStates: z.array(z.string()).optional(),
  packageId: z.union([ObjectIdSchema, z.string()]).optional(),
  areaId: z.union([ObjectIdSchema, z.string()]).optional(),
  source: z.string().optional(),
  subSource: z.string().optional(),
  ssoAssociation: z.string().optional(),
  brokerFeed: z.string().optional(),
  showAdvertising: z.boolean(),
  expiryType: z.enum(['relative', 'fixed']).optional(),
  fixedExp: z.boolean(),
  validFrom: z.date().optional(),
  validUntil: z.date().optional(),
  expiryDate: z.date().optional(),
  totalUsage: z.number(),
  usagePerPerson: z.number(),
  currentUses: z.number(),
  isEnabled: z.boolean(),
  digitalDeleted: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type CouponDoc = z.infer<typeof CouponSchema>;

export const COUPONS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { code: 1 }, options: { name: 'idx_coupon_code' } },
  { collection: COLLECTION, spec: { isEnabled: 1, isDeleted: 1 }, options: { name: 'idx_coupon_enabled' } },
];
