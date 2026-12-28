import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'neo2_sessions' as const;

export const Neo2SessionSchema = z.object({
  _id: ObjectIdSchema,
  userId: ObjectIdSchema,
  tokenHash: z.string(),
  role: z.string(),
  ipHash: z.string().optional(),
  userAgent: z.string().optional(),
  expiresAt: z.date(),
  createdAt: z.date(),
});

export type Neo2SessionDoc = z.infer<typeof Neo2SessionSchema>;

export const NEO2_SESSIONS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { tokenHash: 1 }, options: { unique: true, name: 'uniq_session_token' } },
  { collection: COLLECTION, spec: { userId: 1 }, options: { name: 'idx_session_user' } },
  { collection: COLLECTION, spec: { expiresAt: 1 }, options: { expireAfterSeconds: 0, name: 'ttl_expiresAt' } },
];
