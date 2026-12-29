import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'agentnotifications' as const;

export const AgentNotificationSchema = z.object({
  _id: ObjectIdSchema,
  legacyId: z.string().optional(), // in old DB it was id
  agentId: z.union([ObjectIdSchema, z.string()]),
  email: z.string().optional(),
  category: z.string(),
  activityType: z.string(),
  title: z.string(),
  href: z.string().optional(),
  sourceEventId: z.string().optional(),
  readAt: z.date().nullable().optional(),
  meta: z.record(z.string(), z.unknown()).optional(),
  created_at: z.date(),
});

export type AgentNotificationDoc = z.infer<typeof AgentNotificationSchema>;

export const AGENTNOTIFICATIONS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { agentId: 1, createdAt: -1 }, options: { name: 'idx_notif_agent' } },
  { collection: COLLECTION, spec: { sourceEventId: 1 }, options: { sparse: true, name: 'idx_notif_sourceEvent' } },
];
