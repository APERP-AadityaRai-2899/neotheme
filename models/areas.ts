import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'areas' as const;

export const AreaSchema = z.object({
  _id: ObjectIdSchema,
  title: z.string(),
  canonicalSlug: z.string().min(1),
  price: z.number(),
  homesCount: z.number(),
  counter: z.number(),
  pictureUrl: z.string().optional(),
  visibleToAgents: z.boolean(),
  locations: z.array(
    z.object({
      state: z.string(),
      stateCode: z.string(),
      county: z.string(),
      city: z.string(),
      country: z.string(),
      countryCode: z.string(),
      zipCode: z.string(),
      coordinates: z.tuple([z.number(), z.number()]),
      homesCount: z.number(),
    })
  ),
  isDeleted: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type AreaDoc = z.infer<typeof AreaSchema>;

export const AREAS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { canonicalSlug: 1 }, options: { unique: true, name: 'uniq_area_slug' } },
  { collection: COLLECTION, spec: { isDeleted: 1, visibleToAgents: 1 }, options: { name: 'idx_area_visible' } },
];
