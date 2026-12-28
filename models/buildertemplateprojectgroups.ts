import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'buildertemplateprojectgroups' as const;

export const BuilderTemplateProjectGroupSchema = z.object({
  _id: ObjectIdSchema,
  name: z.string(),
  projectIds: z.array(ObjectIdSchema),
  isDeleted: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type BuilderTemplateProjectGroupDoc = z.infer<typeof BuilderTemplateProjectGroupSchema>;

export const BUILDERTEMPLATEPROJECTGROUPS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { name: 1, isDeleted: 1 }, options: { name: 'idx_btpg_name' } },
];
