import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'defaultprices' as const;

export const DefaultPriceSchema = z.object({
  _id: ObjectIdSchema,
  type: z.string(),
  price: z.number(),
  digitalDeleted: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type DefaultPriceDoc = z.infer<typeof DefaultPriceSchema>;

export const DEFAULTPRICES_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { type: 1 }, options: { name: 'idx_defaultprice_type' } },
];
