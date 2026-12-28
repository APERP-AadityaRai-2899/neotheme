import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'downloadavailabilities' as const;

export const DownloadAvailabilitySchema = z.object({
  _id: ObjectIdSchema,
  firstName: z.string(),
  lastName: z.string(),
  email: z.string(),
  phone: z.string().optional(),
  projectId: ObjectIdSchema.nullable().optional(),
  projectTitle: z.string().optional(),
  builderId: ObjectIdSchema.nullable().optional(),
  agentId: ObjectIdSchema.nullable().optional(),
  projectManagerId: ObjectIdSchema.nullable().optional(),
  isPremium: z.boolean(),
  isAgent: z.boolean(),
  isIframe: z.boolean(),
  isLanding: z.boolean(),
  sourcePath: z.string().optional(),
  eventType: z.string().optional(),
  isDeleted: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type DownloadAvailabilityDoc = z.infer<typeof DownloadAvailabilitySchema>;

export const DOWNLOADAVAILABILITIES_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { projectId: 1, createdAt: -1 }, options: { name: 'idx_dl_project' } },
  { collection: COLLECTION, spec: { agentId: 1, createdAt: -1 }, options: { name: 'idx_dl_agent' } },
  { collection: COLLECTION, spec: { email: 1 }, options: { name: 'idx_dl_email' } },
];
