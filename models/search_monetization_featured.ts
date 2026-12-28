import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'search_monetization_featured' as const;

export const SearchMonetizationFeaturedSchema = z.object({
  _id: ObjectIdSchema,
  kind: z.enum(['community', 'plan', 'qmi']),
  projectId: ObjectIdSchema,
  projectName: z.string().optional(),
  homeDesignId: ObjectIdSchema.optional(),
  homeDesignName: z.string().optional(),
  builderId: ObjectIdSchema.optional(),
  builderName: z.string().optional(),
  builderEmail: z.string().email().optional(),
  status: z.enum(['active', 'scheduled', 'expired', 'paused']),
  startDate: z.date(),
  endDate: z.date(),
  counties: z.array(z.string()),
  countyGroupIds: z.array(ObjectIdSchema),
  displayOrder: z.number(),
  expirationEmailAdminSentAt: z.date().nullable().optional(),
  expirationEmailBuilderSentAt: z.date().nullable().optional(),
  createdBy: z.string().optional(),
  updatedBy: z.string().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type SearchMonetizationFeaturedDoc = z.infer<typeof SearchMonetizationFeaturedSchema>;

export const SEARCH_MONETIZATION_FEATURED_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { status: 1, endDate: 1 }, options: { name: 'idx_smf_status_end' } },
  { collection: COLLECTION, spec: { projectId: 1 }, options: { name: 'idx_smf_project' } },
];
