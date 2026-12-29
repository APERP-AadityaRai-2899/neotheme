import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'buildersxmls' as const;

export const BuilderXmlProjectRefSchema = z.object({
  projectId: ObjectIdSchema.optional(),
  name: z.string().optional(),
  xmlProjectId: z.string().optional(),
});

export const BuildersXmlSchema = z.object({
  _id: ObjectIdSchema,
  builder: ObjectIdSchema,
  builderName: z.string(),
  state: z.string().optional(),
  xmlLink: z.string(),
  status: z.string(),
  projects: z.array(BuilderXmlProjectRefSchema),
  date: z.date().optional(),
  digitalDeleted: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type BuildersXmlDoc = z.infer<typeof BuildersXmlSchema>;

export const BUILDERSXMLS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { createdAt: -1 }, options: { name: 'idx_bxml_created' } },
  { collection: COLLECTION, spec: { builderId: 1, isDeleted: 1 }, options: { name: 'idx_bxml_builder' } },
];
