import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'agent_billing_invoices' as const;

export const AgentBillingInvoiceSchema = z.object({
  _id: ObjectIdSchema,
  email: z.string().email(),
  invoiceId: z.string(),
  number: z.string(),
  status: z.string(),
  invoiceDate: z.string(),
  dueDate: z.string().nullable(),
  total: z.number(),
  balance: z.number(),
  currencyCode: z.string(),
  currencySymbol: z.string().nullable(),
  detail: z.record(z.string(), z.unknown()).optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type AgentBillingInvoiceDoc = z.infer<typeof AgentBillingInvoiceSchema>;

export const AGENT_BILLING_INVOICES_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { email: 1, invoiceId: 1 }, options: { unique: true, name: 'email_1_invoiceId_1' } },
  { collection: COLLECTION, spec: { email: 1, invoiceDate: -1 }, options: { name: 'email_1_invoiceDate_-1' } },
];
