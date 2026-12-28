import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'builder_enterprise_invoices' as const;

export const BuilderEnterpriseInvoiceSchema = z.object({
  _id: ObjectIdSchema,
  builderEmail: z.string().email(),
  projectIds: z.array(ObjectIdSchema),
  totalPrice: z.number(),
  sharedExpiration: z.date(),
  paymentStatus: z.enum(['pending', 'paid', 'overdue', 'cancelled']),
  notes: z.string().nullable(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type BuilderEnterpriseInvoiceDoc = z.infer<typeof BuilderEnterpriseInvoiceSchema>;

export const BUILDER_ENTERPRISE_INVOICES_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { builderEmail: 1, paymentStatus: 1 }, options: { name: 'idx_bei_email' } },
];
