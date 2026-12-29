import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'brokerage_memberships' as const;

export const BROKERAGE_ROLES = ['Owner', 'Admin', 'Agent'] as const;
export type BrokerageRole = (typeof BROKERAGE_ROLES)[number];

export const BROKERAGE_MEMBERSHIP_STATUSES = [
  'Pending',
  'Active',
  'Removed',
  'Cancelled',
  'Expired',
] as const;
export type BrokerageMembershipStatus = (typeof BROKERAGE_MEMBERSHIP_STATUSES)[number];

export interface BrokerageMembership {
  _id: Types.ObjectId;
  brokerage: Types.ObjectId;
  user?: Types.ObjectId | null;
  invitedEmail: string;
  firstName: string;
  lastName: string;
  role: BrokerageRole;
  status: BrokerageMembershipStatus;
  invitedBy?: Types.ObjectId | null;
  inviteTokenHash?: string | null;
  inviteExpiresAt?: Date | null;
  joinedAt?: Date | null;
  removedAt?: Date | null;
  closedAt?: Date | null;
  ownershipAcceptedAt?: Date | null;
  ownershipPolicyVersion?: string | null;
  ownershipAcceptanceIp?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export const BrokerageMembershipSchema = new Schema<BrokerageMembership>(
  {
    brokerage: { type: Schema.Types.ObjectId, ref: 'Brokerage', required: true },
    user: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    invitedEmail: { type: String, required: true, trim: true, lowercase: true },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    role: { type: String, enum: BROKERAGE_ROLES, required: true },
    status: { type: String, enum: BROKERAGE_MEMBERSHIP_STATUSES, default: 'Pending', required: true },
    invitedBy: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    inviteTokenHash: { type: String, default: null },
    inviteExpiresAt: { type: Date, default: null },
    joinedAt: { type: Date, default: null },
    removedAt: { type: Date, default: null },
    closedAt: { type: Date, default: null },
    ownershipAcceptedAt: { type: Date, default: null },
    ownershipPolicyVersion: { type: String, default: null },
    ownershipAcceptanceIp: { type: String, default: null },
  },
  { timestamps: true, collection: COLLECTION },
);

BrokerageMembershipSchema.index(
  { user: 1 },
  { unique: true, partialFilterExpression: { status: 'Active' }, name: 'uniq_active_membership_user' },
);
BrokerageMembershipSchema.index(
  { brokerage: 1, invitedEmail: 1 },
  { unique: true, partialFilterExpression: { status: 'Pending' }, name: 'uniq_pending_invite_email' },
);
BrokerageMembershipSchema.index({ inviteTokenHash: 1 }, { unique: true, sparse: true, name: 'uniq_invite_token' });

export const BrokerageMembershipModel =
  (models.BrokerageMembership as Model<BrokerageMembership>) ||
  model<BrokerageMembership>('BrokerageMembership', BrokerageMembershipSchema);
