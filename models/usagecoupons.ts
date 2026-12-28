import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'usagecoupons' as const;

export const UsageCouponSchema = z.object({
  _id: ObjectIdSchema,
  userId: ObjectIdSchema,
  couponId: ObjectIdSchema,
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type UsageCouponDoc = z.infer<typeof UsageCouponSchema>;

export const USAGECOUPONS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { couponId: 1, userId: 1 }, options: { name: 'idx_usagecoupon' } },
];
