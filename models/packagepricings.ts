import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'packagepricings' as const;

export const PackagePricingSchema = z.object({
  _id: ObjectIdSchema,
  title: z.string(),
  discount: z.number(),
  status: z.union([z.number(), z.string(), z.boolean()]),
  isDeleted: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type PackagePricingDoc = z.infer<typeof PackagePricingSchema>;

export const PACKAGEPRICINGS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { isDeleted: 1 }, options: { name: 'idx_pkg_active' } },
];
