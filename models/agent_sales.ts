import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'agent_sales' as const;

export const AgentSaleSchema = z.object({
  _id: ObjectIdSchema,
  id: z.string(),
  ownerAgentId: z.union([ObjectIdSchema, z.string()]),
  ownerEmail: z.string().email(),
  amountUsd: z.number().positive(),
  builderName: z.string().min(1),
  projectName: z.string().min(1),
  projectId: z.string(),
  homeDesignId: z.string(),
  homeDesignName: z.string(),
  unitNumber: z.string(),
  address: z.string(),
  buyerType: z.enum(['domestic', 'international']),
  closingDate: z.string(),
  notes: z.string(),
  createdAt: z.date(),
  updatedAt: z.date(),
  deletedAt: z.date().nullable(),
});

export type AgentSaleDoc = z.infer<typeof AgentSaleSchema>;

export const AGENT_SALES_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { id: 1 }, options: { unique: true, name: 'uniq_agent_sale_id' } },
  {
    collection: COLLECTION,
    spec: { ownerAgentId: 1, deletedAt: 1, closingDate: -1 },
    options: { name: 'idx_agent_sales_owner_closing' },
  },
];
