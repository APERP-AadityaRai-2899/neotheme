import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'adminsubscriptions' as const;

export const AdminSubscriptionSchema = z.object({
  _id: ObjectIdSchema,
  project: ObjectIdSchema,
  user: ObjectIdSchema.nullable().optional(),
  builder: ObjectIdSchema.nullable().optional(),
  projectTitle: z.string(),
  projectLocation: z.string(),
  userName: z.string().optional(),
  subscriptionType: z.number(),
  planName: z.string().optional(),
  price: z.number(),
  currency: z.string(),
  currencySymbol: z.string(),
  specialOffer: z.boolean(),
  status: z.unknown(),
  subscriptionStatus: z.unknown().optional(),
  proStatus: z.unknown().optional(),
  startDate: z.date().optional(),
  endDate: z.date().optional(),
  isSuspended: z.boolean(),
  suspendedId: z.string().optional(),
  askUpdateCard: z.boolean(),
  editContact: z.boolean(),
  isCancelSubscriptionByUser: z.boolean(),
  isCancelSubscriptionByServer: z.boolean(),
  cancelSubscriptionByUserDate: z.date().optional(),
  subscriptionId: z.string().optional(),
  transactionId: z.string().optional(),
  digitalDeleted: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type AdminSubscriptionDoc = z.infer<typeof AdminSubscriptionSchema>;

export const ADMINSUBSCRIPTIONS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { projectId: 1, status: 1, endDate: -1 }, options: { name: 'idx_adminsub_proj' } },
  { collection: COLLECTION, spec: { userId: 1 }, options: { name: 'idx_adminsub_user' } },
];
