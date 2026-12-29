import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'usagecoupons' as const;

export const UsageCouponSchema = z.object({
  _id: ObjectIdSchema,
  user: ObjectIdSchema,
  coupon: ObjectIdSchema,
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type UsageCouponDoc = z.infer<typeof UsageCouponSchema>;

export const USAGECOUPONS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { coupon: 1, user: 1 }, options: { name: 'idx_usagecoupon' } },
];
