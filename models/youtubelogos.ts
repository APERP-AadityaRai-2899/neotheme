import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'youtubelogos' as const;

export const YoutubeLogoSchema = z.object({
  _id: ObjectIdSchema,
  url: z.string(),
  image: z.string().optional(),
  name: z.string().optional(),
  title: z.string().optional(),
  description: z.string().optional(),
  order: z.number(),
  isDeleted: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type YoutubeLogoDoc = z.infer<typeof YoutubeLogoSchema>;

export const YOUTUBELOGOS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { isDeleted: 1, order: 1 }, options: { name: 'idx_ytl_active_order' } },
];
