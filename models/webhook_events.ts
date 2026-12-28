import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'webhook_events' as const;

export const WebhookEventSchema = z.object({
  _id: ObjectIdSchema,
  id: z.string(),
  created_at: z.date(),
});

export type WebhookEventDoc = z.infer<typeof WebhookEventSchema>;

export const WEBHOOK_EVENTS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { id: 1 }, options: { name: 'idx_webhook_id' } },
  { collection: COLLECTION, spec: { created_at: -1 }, options: { name: 'idx_webhook_created' } },
];
