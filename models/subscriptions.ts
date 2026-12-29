import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'subscriptions' as const;

export const SubscriptionPlanSchema = z.object({
  _id: ObjectIdSchema,
  name: z.string(),
  description: z.string(),
  price: z.number(),
  months: z.number(),
  currency: z.string(),
  currencySymbol: z.string(),
  status: z.union([z.number(), z.string(), z.boolean()]),
  digitalDelete: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type SubscriptionPlanDoc = z.infer<typeof SubscriptionPlanSchema>;

export const SUBSCRIPTIONS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { digitalDelete: 1, status: 1 }, options: { name: 'idx_sub_active' } },
];
