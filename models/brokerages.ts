import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'brokerages' as const;

export const BrokerageSchema = z.object({
  _id: ObjectIdSchema,
  name: z.string().min(1),
  status: z.enum(['active', 'suspended', 'archived']),
  licenseCap: z.number().int().nonnegative(),
  codeId: ObjectIdSchema.nullable().optional(),
  ownerMembershipId: ObjectIdSchema.nullable().optional(),
  dataOwnershipEnabled: z.boolean(),
  ownershipPolicyVersion: z.string().nullable().optional(),
  branding: z.record(z.string(), z.unknown()).optional(),
  billing: z.record(z.string(), z.unknown()).optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type BrokerageDoc = z.infer<typeof BrokerageSchema>;

export const BROKERAGES_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { status: 1 }, options: { name: 'idx_brokerage_status' } },
  { collection: COLLECTION, spec: { codeId: 1 }, options: { sparse: true, name: 'idx_brokerage_code' } },
];

