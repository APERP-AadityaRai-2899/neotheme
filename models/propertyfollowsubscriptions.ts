import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'propertyfollowsubscriptions' as const;

export const PropertyFollowSubscriptionSchema = z.object({
  _id: ObjectIdSchema,
  user_email: z.string().email(),
  property_id: z.string(),
  notify_price: z.boolean(),
  notify_status: z.boolean(),
  last_snapshot_price: z.number().nullable(),
  last_snapshot_status: z.string().nullable(),
  display_label: z.string().nullable(),
  created_at: z.date(),
  updated_at: z.date(),
});

export type PropertyFollowSubscriptionDoc = z.infer<typeof PropertyFollowSubscriptionSchema>;

export const PROPERTYFOLLOWSUBSCRIPTIONS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { user_email: 1, property_id: 1 }, options: { unique: true, name: 'uniq_follow_email_prop' } },
  { collection: COLLECTION, spec: { property_id: 1 }, options: { name: 'idx_follow_prop' } },
];
