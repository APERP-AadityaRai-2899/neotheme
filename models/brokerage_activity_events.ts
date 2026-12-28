import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'brokerage_activity_events' as const;

export const BrokerageActivityEventSchema = z.object({
  _id: ObjectIdSchema,
  brokerageId: ObjectIdSchema,
  actorUserId: ObjectIdSchema,
  targetUserId: ObjectIdSchema.nullable().optional(),
  eventType: z.string(),
  metadata: z.record(z.string(), z.unknown()).optional(),
  createdAt: z.date(),
});

export type BrokerageActivityEventDoc = z.infer<typeof BrokerageActivityEventSchema>;

export const BROKERAGE_ACTIVITY_EVENTS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { brokerageId: 1, createdAt: -1 }, options: { name: 'idx_brokerage_events' } },
];

