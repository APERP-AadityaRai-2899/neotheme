import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'password_reset_tokens' as const;

export const PasswordResetTokenSchema = z.object({
  _id: ObjectIdSchema,
  userId: ObjectIdSchema.optional(),
  email: z.string().email(),
  tokenHash: z.string(),
  used: z.boolean(),
  expiresAt: z.date(),
  createdAt: z.date(),
});

export type PasswordResetTokenDoc = z.infer<typeof PasswordResetTokenSchema>;

export const PASSWORD_RESET_TOKENS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { tokenHash: 1 }, options: { unique: true, name: 'uniq_pw_reset_token' } },
  { collection: COLLECTION, spec: { expiresAt: 1 }, options: { expireAfterSeconds: 0, name: 'ttl_expiresAt' } },
];
