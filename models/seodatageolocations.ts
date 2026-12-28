import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'seodatageolocations' as const;

export const SeoDataGeoLocationSchema = z.object({
  _id: ObjectIdSchema,
  cityOrState: z.string(),
  zipCode: z.string(),
  address: z.string(),
  addressType: z.string(),
  propertyType: z.string(),
  coordinates: z.tuple([z.number(), z.number()]),
  distance: z.number(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type SeoDataGeoLocationDoc = z.infer<typeof SeoDataGeoLocationSchema>;

export const SEODATAGEOLOCATIONS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { cityOrState: 1, propertyType: 1 }, options: { name: 'idx_seogeo_city' } },
  { collection: COLLECTION, spec: { zipCode: 1 }, options: { name: 'idx_seogeo_zip' } },
];
