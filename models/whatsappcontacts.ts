import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'whatsappcontacts' as const;

export const WhatsappContactSchema = z.object({
  _id: ObjectIdSchema,
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  name: z.string(),
  email: z.string(),
  mobile: z.string().optional(),
  city: z.string().nullable().optional(),
  state: z.string().optional(),
  country: z.string().optional(),
  message: z.string().optional(),
  link: z.string().optional(),
  agentOrBuyer: z.string().optional(),
  type: z.number().optional(),
  language: z.string().optional(),
  isPremium: z.string().optional(),
  isLennarProject: z.boolean(),
  areYouAgent: z.boolean().optional(),
  isReplied: z.boolean(),
  sendNewsletters: z.boolean(),
  sendCommercial: z.boolean(),
  sendBuilderEmailForFreeAndPro: z.boolean().optional(),
  dnum: z.string().optional(),
  cnum: z.string().optional(),
  cname: z.string().optional(),
  pnum: z.string().optional(),
  pname: z.string().optional(),
  digitalDelete: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type WhatsappContactDoc = z.infer<typeof WhatsappContactSchema>;

export const WHATSAPPCONTACTS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { createdAt: -1 }, options: { name: 'idx_wa_created' } },
  { collection: COLLECTION, spec: { email: 1 }, options: { name: 'idx_wa_email' } },
];
