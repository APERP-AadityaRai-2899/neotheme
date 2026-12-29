import { z } from 'zod';
import { LocalizedTextSchema, ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'cities' as const;

export const CitySchema = z.object({
  _id: ObjectIdSchema,
  title: z.string(),
  canonicalSlug: z.string().min(1),
  state: z.string(),
  stateCode: z.string(),
  descriptions: LocalizedTextSchema,
  images: z.array(z.record(z.string(), z.unknown())),
  digitalDeleted: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type CityDoc = z.infer<typeof CitySchema>;

export const CITIES_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { canonicalSlug: 1 }, options: { unique: true, name: 'uniq_city_slug' } },
  { collection: COLLECTION, spec: { isDeleted: 1, stateCode: 1, title: 1 }, options: { name: 'idx_city_state' } },
];

