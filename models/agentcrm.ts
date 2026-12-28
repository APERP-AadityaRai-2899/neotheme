import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'agentcrm' as const;

export const AgentCrmSchema = z.object({
  _id: ObjectIdSchema,
  agentId: z.union([ObjectIdSchema, z.string()]),
  email: z.string(),
  leads: z.array(z.record(z.string(), z.unknown())),
  clients: z.array(z.record(z.string(), z.unknown())),
  updatedAt: z.date(),
});

export type AgentCrmDoc = z.infer<typeof AgentCrmSchema>;

export const AGENTCRM_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { agentId: 1 }, options: { unique: true, name: 'uniq_crm_agentId' } },
  { collection: COLLECTION, spec: { email: 1 }, options: { name: 'idx_crm_email' } },
];
