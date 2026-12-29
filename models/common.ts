import { ObjectId, type CreateIndexesOptions, type IndexSpecification } from 'mongodb';
import { z } from 'zod';

export const ObjectIdSchema = z.instanceof(ObjectId);

export const LocalizedTextSchema = z.record(z.string(), z.string());

export const GeoLocationSchema = z.object({
  type: z.literal('Point').optional(),
  coordinates: z.tuple([z.number(), z.number()]).optional(),
  formattedAddress: z.string(),
  city: z.string(),
  county: z.string().optional(),
  state: z.string(),
  stateCode: z.string(),
  country: z.string(),
  countryCode: z.string(),
  zipCode: z.string(),
});

export const NamedImageSchema = z.object({
  url: z.string(),
  name: z.string().optional(),
});

export const DevelopmentAmenitySchema = z.object({
  id: z.string(),
  name: z.string(),
  status: z.enum(['completed', 'coming_soon']),
});

export interface ModelIndexDef {
  collection: string;
  spec: IndexSpecification;
  options?: CreateIndexesOptions;
}

