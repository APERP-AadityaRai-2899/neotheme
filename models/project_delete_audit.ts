import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'project_delete_audit' as const;

export const ProjectDeleteAuditSchema = z.object({
  _id: ObjectIdSchema,
  at: z.union([z.date(), z.string()]),
  actor: z.string().nullable(),
  projectId: z.union([ObjectIdSchema, z.string()]),
  slugTitle: z.string().nullable(),
  title: z.string().nullable(),
  mode: z.literal('purge'),
  deleted: z.object({
    project: z.number(),
    searchProjectInfos: z.number(),
    pdpInventoryCatalog: z.number(),
    searchProjectsCatalog: z.number(),
    searchListingsCatalog: z.number(),
    s3Objects: z.number(),
  }),
  s3: z.object({
    referenced: z.number(),
    failed: z.number(),
    keptShared: z.number(),
    keptProtected: z.number(),
    skippedBucket: z.number(),
  }),
});

export type ProjectDeleteAuditDoc = z.infer<typeof ProjectDeleteAuditSchema>;

export const PROJECT_DELETE_AUDIT_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { projectId: 1 }, options: { name: 'idx_pda_project' } },
  { collection: COLLECTION, spec: { at: -1 }, options: { name: 'idx_pda_at' } },
];

