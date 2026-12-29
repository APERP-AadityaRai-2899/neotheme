import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'whatsappcontacts' as const;

export const WhatsappContactSchema = z.object({
  _id: ObjectIdSchema,
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  name: z.string(),
  email: z.string(),
  phone: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().optional(),
  message: z.string().optional(),
  link: z.string().optional(),
  visitorRole: z.string().optional(),
  language: z.string().optional(),
  projectName: z.string().optional(),
  builderName: z.string().optional(),
  isPremium: z.boolean(),
  isLennarProject: z.boolean(),
  sendCommercial: z.boolean(),
  sendNewsletters: z.boolean(),
  isReplied: z.boolean(),
  externalIds: z.object({ dnum: z.string().optional(), cnum: z.string().optional(), pnum: z.string().optional() }).optional(),
  digitalDelete: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type WhatsappContactDoc = z.infer<typeof WhatsappContactSchema>;

export const WHATSAPPCONTACTS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { createdAt: -1 }, options: { name: 'idx_wa_created' } },
  { collection: COLLECTION, spec: { email: 1 }, options: { name: 'idx_wa_email' } },
];
