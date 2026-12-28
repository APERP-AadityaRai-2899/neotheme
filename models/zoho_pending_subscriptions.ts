import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'zoho_pending_subscriptions' as const;

export const ZohoPendingSubscriptionSchema = z.object({
  _id: ObjectIdSchema,
  email: z.string().email(),
  agent_plan_id: z.string(),
  billing: z.string(),
  current_period_end: z.date().nullable().optional(),
  applied_at: z.date().nullable().optional(),
  payer_notified_at: z.date().nullable().optional(),
  ops_notified_at: z.date().nullable().optional(),
  created_at: z.date(),
});

export type ZohoPendingSubscriptionDoc = z.infer<typeof ZohoPendingSubscriptionSchema>;

export const ZOHO_PENDING_SUBSCRIPTIONS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { email: 1, applied_at: 1 }, options: { name: 'idx_zoho_pending_email' } },
];
