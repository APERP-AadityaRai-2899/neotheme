import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'builder_project_billing' as const;

export const BuilderProjectBillingSchema = z.object({
  _id: ObjectIdSchema,
  builderEmail: z.string().email(),
  builderUserId: ObjectIdSchema.nullable(),
  projectId: ObjectIdSchema,
  projectName: z.string(),
  projectType: z.string(),
  projectStatus: z.string(),
  billingPeriod: z.enum(['monthly', 'yearly']),
  monthlyRate: z.number(),
  setupFeePaid: z.boolean(),
  isActive: z.boolean(),
  periodEnd: z.date().nullable(),
  enterpriseInvoiceId: ObjectIdSchema.nullable(),
  customPriceOverride: z.number().nullable(),
  isPromoFree: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type BuilderProjectBillingDoc = z.infer<typeof BuilderProjectBillingSchema>;

export const BUILDER_PROJECT_BILLING_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { projectId: 1 }, options: { unique: true, name: 'uniq_bpb_projectId' } },
  { collection: COLLECTION, spec: { builderEmail: 1, isActive: 1 }, options: { name: 'idx_bpb_email' } },
  { collection: COLLECTION, spec: { builderUserId: 1 }, options: { sparse: true, name: 'idx_bpb_user' } },
];
