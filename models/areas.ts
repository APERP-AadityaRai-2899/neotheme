import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'areas' as const;

export const AreaSchema = z.object({
  _id: ObjectIdSchema,
  title: z.string(),
  price: z.number(),
  homes: z.number(),
  counter: z.number(),
  locations: z.array(
    z.object({
      _id: ObjectIdSchema,
      county: z.string(), // in old schema it is county we need to rename it as "country"
      state: z.string(),
      homes: z.number(),
    })
  ),
  visibleToAgents: z.boolean(),
  digitalDelete: z.boolean(),
  created_at: z.date(),
  updated_at: z.date(),
});

export type AreaDoc = z.infer<typeof AreaSchema>;

export const AREAS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { digitalDelete: 1, visibleToAgents: 1 }, options: { name: 'idx_area_visible' } },
];
