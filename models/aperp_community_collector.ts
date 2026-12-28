import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'aperp_community_collector' as const;

export const AperpCommunityCollectorSchema = z.object({
  _id: ObjectIdSchema,
  communityId: z.string(),
  builderName: z.string(),
  projectId: z.string().optional(),
  mongoProjectId: ObjectIdSchema.optional(),
  title: z.string(),
  city: z.string().optional(),
  state: z.string(),
  zipCode: z.string().optional(),
  communityUrl: z.string().optional(),
  priceLow: z.number().nullable(),
  priceHigh: z.number().nullable(),
  priceRange: z.string().optional(),
  floorPlansCount: z.number(),
  specsCount: z.number(),
  photosCount: z.number(),
  planimetryCount: z.number(),
  status: z.string(),
  lastRunId: z.string().optional(),
  notes: z.string().optional(),
  scrapedAt: z.date(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type AperpCommunityCollectorDoc = z.infer<typeof AperpCommunityCollectorSchema>;

export const APERP_COMMUNITY_COLLECTOR_INDEXES: ModelIndexDef[] = [
  {
    collection: COLLECTION,
    spec: { builderName: 1, state: 1, communityId: 1 },
    options: { unique: true, name: 'uniq_collector_builder_state_comm' },
  },
  { collection: COLLECTION, spec: { projectId: 1 }, options: { name: 'idx_collector_project_id' } },
];
