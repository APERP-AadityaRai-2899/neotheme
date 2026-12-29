import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'agentsxmls' as const;

export const AgentsXmlSchema = z.object({
  _id: ObjectIdSchema,
  user: ObjectIdSchema,
  agentGroup: z.string(),
  xmlLink: z.string(),
  status: z.string(),
  date: z.date().optional(),
  digitalDeleted: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type AgentsXmlDoc = z.infer<typeof AgentsXmlSchema>;

export const AGENTSXMLS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { createdAt: -1 }, options: { name: 'idx_axml_created' } },
  { collection: COLLECTION, spec: { userId: 1, isDeleted: 1 }, options: { name: 'idx_axml_user' } },
];
