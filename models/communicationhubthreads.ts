import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'communicationhubthreads' as const;

export const CommunicationHubThreadSchema = z.object({
  _id: ObjectIdSchema,
  channel: z.enum(['client_agent', 'client_builder', 'pm_builder', 'nhc_builder', 'nhc_agent']),
  client_user_id: ObjectIdSchema.nullable().optional(),
  client_display_name: z.string().optional(),
  agent_user_id: ObjectIdSchema.nullable().optional(),
  agent_display_name: z.string().optional(),
  builder_user_id: ObjectIdSchema.nullable().optional(),
  builder_display_name: z.string().optional(),
  pm_user_id: ObjectIdSchema.nullable().optional(),
  pm_display_name: z.string().optional(),
  nhc_user_id: ObjectIdSchema.nullable().optional(),
  nhc_display_name: z.string().optional(),
  last_message_preview: z.string(),
  message_count: z.number(),
  unread_by_admin: z.boolean(),
  unread_by_agent: z.boolean(),
  meta: z.record(z.string(), z.unknown()),
  last_activity_at: z.date(),
  created_at: z.date(),
  updated_at: z.date(),
});

export type CommunicationHubThreadDoc = z.infer<typeof CommunicationHubThreadSchema>;

export const COMMUNICATIONHUBTHREADS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { channel: 1, last_activity_at: -1 }, options: { name: 'idx_comm_channel' } },
  { collection: COLLECTION, spec: { agent_user_id: 1, unread_by_agent: 1 }, options: { name: 'idx_comm_agent_unread' } },
];
