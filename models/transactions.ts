import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'transactions' as const;

export const TransactionSchema = z.object({
  _id: ObjectIdSchema,
  userId: ObjectIdSchema,
  subscriptionId: z.union([ObjectIdSchema, z.string()]).optional(),
  transactionId: z.string(),
  invoiceNumber: z.string().optional(),
  zohoInvoiceId: z.string().optional(),
  zohoInvoiceNumber: z.string().optional(),
  planId: z.string().optional(),
  planName: z.string().optional(),
  price: z.number(),
  discount: z.number(),
  finalPrice: z.number(),
  currency: z.string(),
  paymentMode: z.string().optional(),
  paymentMethod: z.string().optional(),
  subscriptionCycle: z.string().optional(),
  months: z.number().optional(),
  isRecurring: z.boolean(),
  status: z.unknown(),
  couponCode: z.string().optional(),
  couponType: z.string().optional(),
  areaNames: z.string().optional(),
  startDate: z.date().optional(),
  endDate: z.date().optional(),
  userInformation: z.record(z.string(), z.unknown()).optional(),
  webhookEventId: z.string().optional(),
  txnCancelReason: z.string().optional(),
  isDeleted: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type TransactionDoc = z.infer<typeof TransactionSchema>;

export const TRANSACTIONS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { userId: 1, createdAt: -1 }, options: { name: 'idx_txn_user' } },
  { collection: COLLECTION, spec: { transactionId: 1 }, options: { sparse: true, name: 'idx_txn_id' } },
  { collection: COLLECTION, spec: { zohoInvoiceId: 1 }, options: { sparse: true, name: 'idx_txn_zoho' } },
];
