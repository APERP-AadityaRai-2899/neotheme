import { z } from 'zod';
import { LocalizedTextSchema, ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'agentstcs' as const;

export const AgentTcsSchema = z.object({
  _id: ObjectIdSchema,
  descriptions: LocalizedTextSchema,
  digitalDeleted: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type AgentTcsDoc = z.infer<typeof AgentTcsSchema>;

export const AGENTSTCS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { isDeleted: 1 }, options: { name: 'idx_agentstcs_active' } },
];
