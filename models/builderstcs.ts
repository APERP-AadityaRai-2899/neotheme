import { z } from 'zod';
import { LocalizedTextSchema, ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'builderstcs' as const;

export const BuilderTcsSchema = z.object({
  _id: ObjectIdSchema,
  version: z.string().optional(),
  descriptions: LocalizedTextSchema,
  degitalDeleted: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type BuilderTcsDoc = z.infer<typeof BuilderTcsSchema>;

export const BUILDERSTCS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { isDeleted: 1 }, options: { name: 'idx_builderstcs_active' } },
];
