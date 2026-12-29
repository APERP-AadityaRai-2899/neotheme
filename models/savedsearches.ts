import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'savedsearches' as const;

export const SavedSearchSchema = z.object({
  _id: ObjectIdSchema,
  legacyId: z.string().optional(),
  user: z.union([ObjectIdSchema, z.string()]),
  agent: ObjectIdSchema.nullable().optional(),
  sourceType: z.string().optional(),
  name: z.string(),
  filters: z.record(z.string(), z.unknown()),
  url: z.string(),
  notify: z.boolean(),
  openCount: z.number(),
  firstOpenedAt: z.date().optional(),
  lastOpenedAt: z.date().optional(),
  schemaVersion: z.number(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type SavedSearchDoc = z.infer<typeof SavedSearchSchema>;

export const SAVEDSEARCHES_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { id: 1 }, options: { unique: true, sparse: true, name: 'uniq_saved_id' } },
  { collection: COLLECTION, spec: { userId: 1, updatedAt: -1 }, options: { name: 'idx_saved_user' } },
  { collection: COLLECTION, spec: { agentId: 1, updatedAt: -1 }, options: { name: 'idx_saved_agent' } },
];
