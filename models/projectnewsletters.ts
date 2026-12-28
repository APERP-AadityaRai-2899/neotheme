import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'projectnewsletters' as const;

export const ProjectNewsletterSchema = z.object({
  _id: ObjectIdSchema,
  projectId: ObjectIdSchema.nullable().optional(),
  name: z.string(),
  email: z.string(),
  isDeleted: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type ProjectNewsletterDoc = z.infer<typeof ProjectNewsletterSchema>;

export const PROJECTNEWSLETTERS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { projectId: 1, createdAt: -1 }, options: { name: 'idx_newsletter_proj' } },
  { collection: COLLECTION, spec: { email: 1 }, options: { name: 'idx_newsletter_email' } },
];
