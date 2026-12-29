import { z } from 'zod';
import { LocalizedTextSchema, ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'seocategorylocalitycities' as const;

export const SeoCategoryLocalityCitySchema = z.object({
  _id: ObjectIdSchema,
  title: z.string().optional(),
  state: z.string().optional(),
  propertyType: z.string(),
  categoryType: z.string(),
  descriptions: LocalizedTextSchema,
  imageUrl: z.string().optional(),
  digitalDelete: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type SeoCategoryLocalityCityDoc = z.infer<typeof SeoCategoryLocalityCitySchema>;

export const SEOCATEGORYLOCALITYCITIES_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { state: 1, categoryType: 1 }, options: { name: 'idx_seocat_state' } },
];
