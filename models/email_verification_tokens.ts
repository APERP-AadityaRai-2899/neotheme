import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'email_verification_tokens' as const;

export const EmailVerificationTokenSchema = z.object({
  _id: ObjectIdSchema,
  userId: ObjectIdSchema.optional(),
  email: z.string().email(),
  tokenHash: z.string(),
  used: z.boolean(),
  usedAt: z.date().nullable().optional(),
  expiresAt: z.date(),
  createdAt: z.date(),
});

export type EmailVerificationTokenDoc = z.infer<typeof EmailVerificationTokenSchema>;

export const EMAIL_VERIFICATION_TOKENS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { tokenHash: 1 }, options: { unique: true, name: 'uniq_email_verify_token' } },
  { collection: COLLECTION, spec: { expiresAt: 1 }, options: { expireAfterSeconds: 0, name: 'ttl_expiresAt' } },
];
