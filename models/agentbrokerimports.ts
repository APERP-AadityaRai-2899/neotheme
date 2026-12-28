import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'agentbrokerimports' as const;

export const ImportedAgentRowSchema = z.object({
  email: z.string(),
  userId: ObjectIdSchema.optional(),
  status: z.string(),
  error: z.string().optional(),
});

export const AgentBrokerImportSchema = z.object({
  _id: ObjectIdSchema,
  adminUserId: ObjectIdSchema,
  couponId: ObjectIdSchema.optional(),
  fileName: z.string(),
  status: z.enum(['pending', 'processing', 'completed', 'failed']),
  importConfig: z.record(z.string(), z.unknown()).optional(),
  importedAgents: z.array(ImportedAgentRowSchema),
  totalRecords: z.number(),
  successfulRecords: z.number(),
  failedRecords: z.number(),
  completedAt: z.date().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type AgentBrokerImportDoc = z.infer<typeof AgentBrokerImportSchema>;

export const AGENTBROKERIMPORTS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { createdAt: -1 }, options: { name: 'idx_abi_created' } },
  { collection: COLLECTION, spec: { adminUserId: 1 }, options: { name: 'idx_abi_admin' } },
];
