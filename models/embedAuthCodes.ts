import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'embedAuthCodes' as const;

export const EmbedAuthCodeSchema = z.object({
  _id: ObjectIdSchema,
  surfaceKey: z.string(),
  surfaceType: z.string(),
  agentId: ObjectIdSchema,
  landingSlug: z.string().optional(),
  email: z.string().email(),
  codeHash: z.string(),
  expiresAt: z.date(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type EmbedAuthCodeDoc = z.infer<typeof EmbedAuthCodeSchema>;

export const EMBED_AUTH_CODES_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { codeHash: 1 }, options: { unique: true, name: 'uniq_embed_codeHash' } },
  { collection: COLLECTION, spec: { expiresAt: 1 }, options: { expireAfterSeconds: 0, name: 'ttl_expiresAt' } },
];
