import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'agent_procuring_cause_exports' as const;

export const AgentProcuringCauseExportSchema = z.object({
  _id: ObjectIdSchema,
  clientId: z.string(),
  ownerAgentId: z.union([ObjectIdSchema, z.string()]),
  downloadedByUserId: z.union([ObjectIdSchema, z.string()]),
  downloadedByEmail: z.string().email(),
  downloadedByRole: z.enum(['agent', 'admin']),
  documentHash: z.string(),
  eventCount: z.number().int().nonnegative(),
  createdAt: z.date(),
});

export type AgentProcuringCauseExportDoc = z.infer<typeof AgentProcuringCauseExportSchema>;

export const AGENT_PROCURING_CAUSE_EXPORTS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { clientId: 1, createdAt: -1 }, options: { name: 'idx_pce_client_created' } },
  { collection: COLLECTION, spec: { ownerAgentId: 1, createdAt: -1 }, options: { name: 'idx_pce_owner_created' } },
  { collection: COLLECTION, spec: { documentHash: 1, createdAt: 1 }, options: { name: 'idx_pce_hash_created' } },
];
