import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'carousellogos' as const;

export const CarouselLogoSchema = z.object({
  _id: ObjectIdSchema,
  url: z.string().optional(),
  image: z.string(),
  order: z.number(),
  digitalDeleted: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type CarouselLogoDoc = z.infer<typeof CarouselLogoSchema>;

export const CAROUSELLOGOS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { isDeleted: 1, order: 1 }, options: { name: 'idx_cl_active_order' } },
];
