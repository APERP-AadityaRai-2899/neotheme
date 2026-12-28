import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'videotutorials' as const;

export const VideoTutorialSchema = z.object({
  _id: ObjectIdSchema,
  title: z.string(),
  description: z.string().optional(),
  url: z.string(),
  category: z.string().optional(),
  audience: z.enum(['admin', 'agent', 'builder', 'buyer', 'all']).optional(),
  displayOrder: z.number(),
  active: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type VideoTutorialDoc = z.infer<typeof VideoTutorialSchema>;

export const VIDEOTUTORIALS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { active: 1, displayOrder: 1 }, options: { name: 'idx_vt_active_order' } },
];
