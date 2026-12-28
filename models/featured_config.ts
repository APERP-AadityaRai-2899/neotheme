import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'featured_config' as const;

export const FeaturedConfigSchema = z.object({
  _id: ObjectIdSchema,
  maxFeaturedCommunities: z.number(),
  maxFeaturedPlans: z.number(),
  maxFeaturedQMI: z.number(),
  updatedAt: z.date(),
  updatedBy: z.string().optional(),
});

export type FeaturedConfigDoc = z.infer<typeof FeaturedConfigSchema>;

export const FEATURED_CONFIG_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { updatedAt: -1 }, options: { name: 'idx_fc_updated' } },
];
