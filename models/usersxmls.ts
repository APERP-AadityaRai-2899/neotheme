import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'usersxmls' as const;

export const UsersXmlSchema = z.object({
  _id: ObjectIdSchema,
  userId: ObjectIdSchema.optional(),
  group: z.string().optional(),
  email: z.string().email(),
  userName: z.string().optional(),
  xmlLink: z.string().optional(),
  date: z.date().optional(),
  isDeleted: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type UsersXmlDoc = z.infer<typeof UsersXmlSchema>;

export const USERSXMLS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { createdAt: -1 }, options: { name: 'idx_uxml_created' } },
  { collection: COLLECTION, spec: { userId: 1 }, options: { name: 'idx_uxml_user' } },
  { collection: COLLECTION, spec: { email: 1 }, options: { name: 'idx_uxml_email' } },
];
