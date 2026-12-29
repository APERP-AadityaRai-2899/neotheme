import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'contactus' as const;

export const ContactUsSchema = z.object({
  _id: ObjectIdSchema,
  messageType: z.string().optional(),
  inquiryType: z.string().optional(),
  inquiryLabel: z.string().optional(),
  intent: z.enum(['contact', 'brochure_download']).optional(),
  name: z.string(),
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  email: z.string(),
  phone: z.string().optional(),
  companyName: z.string().optional(),
  visitorRole: z.string().optional(),
  subject: z.string().optional(),
  message: z.string().optional(),
  userMessage: z.string().optional(),
  projectId: ObjectIdSchema.nullable().optional(),
  projectName: z.string().optional(),
  floorPlanName: z.string().optional(),
  listingId: z.string().optional(),
  builderId: ObjectIdSchema.nullable().optional(),
  builderName: z.string().optional(),
  agentId: ObjectIdSchema.nullable().optional(),
  agentEmail: z.string().optional(),
  source: z.string().optional(),
  sourcePath: z.string().optional(),
  origin: z.string().optional(),
  link: z.string().optional(),
  state: z.string().optional(),
  country: z.string().optional(),
  isPremium: z.boolean().optional(),
  sendBuilderEmailForFreeAndPro: z.boolean().optional(),
  consent: z.object({ ads: z.boolean(), newsletter: z.boolean(), terms: z.boolean() }),
  deskTicketId: z.string().optional(),
  deskError: z.string().optional(),
  crmOutboundPayload: z.record(z.string(), z.string()).nullable().optional(),
  crmWebhookStatus: z.enum(['sent', 'failed']).nullable().optional(),
  emailSent: z.boolean().optional(),
  emailSentAt: z.date().optional(),
  isReplied: z.boolean(),
  hubArchive: z.boolean(),
  isDeleted: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type ContactUsDoc = z.infer<typeof ContactUsSchema>;

export const CONTACTUS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { messageType: 1, createdAt: -1 }, options: { name: 'idx_contactus_type' } },
  { collection: COLLECTION, spec: { agentId: 1, createdAt: -1 }, options: { name: 'idx_contactus_agent' } },
  { collection: COLLECTION, spec: { email: 1 }, options: { name: 'idx_contactus_email' } },
];
