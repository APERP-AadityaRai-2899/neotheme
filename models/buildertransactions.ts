import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'buildertransactions' as const;

export const BuilderTransactionSchema = z.object({
  _id: ObjectIdSchema,
  user: ObjectIdSchema,
  project: ObjectIdSchema,
  userName: z.string(),
  projectTitle: z.string(),
  projectLocation: z.string(),
  transactionId: z.string(),
  invoiceNumber: z.string(),
  planType: z.string(),
  planName: z.string(),
  productDescription: z.string(),
  price: z.number(),
  currencySymbol: z.string(),
  currency: z.string(),
  specialOffer: z.boolean(),
  paymentMode: z.string().optional(),
  subscriptionCycle: z.string().optional(),
  isRecurring: z.boolean(),
  termOfUse: z.boolean().optional(),
  status: z.unknown(),
  startDate: z.date().optional(),
  endDate: z.date().optional(),
  userInformation: z.record(z.string(), z.unknown()).optional(),
  webhookEventId: z.string().optional(),
  txnCancelReason: z.string().optional(),
  digitalDelete: z.boolean().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type BuilderTransactionDoc = z.infer<typeof BuilderTransactionSchema>;

export const BUILDERTRANSACTIONS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { userId: 1, createdAt: -1 }, options: { name: 'idx_btxn_user' } },
  { collection: COLLECTION, spec: { projectId: 1, createdAt: -1 }, options: { name: 'idx_btxn_project' } },
  { collection: COLLECTION, spec: { transactionId: 1 }, options: { sparse: true, name: 'idx_btxn_id' } },
];
