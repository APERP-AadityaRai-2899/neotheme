import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'monetization_events' as const;

export const MonetizationEventSchema = z.object({
  _id: ObjectIdSchema,
  eventType: z.enum(['impression', 'click']),
  creativeId: z.string(),
  projectId: z.string().optional(),
  timestamp: z.date(),
  metadata: z.record(z.string(), z.unknown()).optional(),
});

export type MonetizationEventDoc = z.infer<typeof MonetizationEventSchema>;

export const MONETIZATION_EVENTS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { eventType: 1, timestamp: -1 }, options: { name: 'idx_me_type_ts' } },
  { collection: COLLECTION, spec: { creativeId: 1, timestamp: -1 }, options: { name: 'idx_me_creative_ts' } },
];
