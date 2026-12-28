import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'brokerage_memberships' as const;

export const BrokerageMembershipSchema = z.object({
  _id: ObjectIdSchema,
  brokerageId: ObjectIdSchema,
  userId: ObjectIdSchema.nullable().optional(),
  invitedEmail: z.string().email(),
  firstName: z.string(),
  lastName: z.string(),
  role: z.enum(['owner', 'admin', 'agent']),
  status: z.enum(['pending', 'active', 'removed', 'cancelled', 'expired']),
  invitedBy: ObjectIdSchema.nullable().optional(),
  inviteTokenHash: z.string().nullable().optional(),
  inviteExpiresAt: z.date().nullable().optional(),
  joinedAt: z.date().nullable().optional(),
  removedAt: z.date().nullable().optional(),
  closedAt: z.date().nullable().optional(),
  ownershipAcceptedAt: z.date().nullable().optional(),
  ownershipPolicyVersion: z.string().nullable().optional(),
  ownershipAcceptanceIp: z.string().nullable().optional(),
  createdAt: z.date(),
});

export type BrokerageMembershipDoc = z.infer<typeof BrokerageMembershipSchema>;

export const BROKERAGE_MEMBERSHIPS_INDEXES: ModelIndexDef[] = [
  {
    collection: COLLECTION,
    spec: { userId: 1 },
    options: { unique: true, partialFilterExpression: { status: 'active' }, name: 'uniq_active_membership_user' },
  },
  {
    collection: COLLECTION,
    spec: { brokerageId: 1, invitedEmail: 1 },
    options: { unique: true, partialFilterExpression: { status: 'pending' }, name: 'uniq_pending_invite_email' },
  },
  { collection: COLLECTION, spec: { inviteTokenHash: 1 }, options: { unique: true, sparse: true, name: 'uniq_invite_token' } },
];

