import { Schema, model, models, type Model, type Types } from 'mongoose';
import { BILLING_PERIODS, type BillingPeriod } from './builder_project_billing';

export const COLLECTION = 'agent_referral_rewards' as const;

export const REFERRAL_REWARD_STATUSES = [
  'Attributed',
  'Pending',
  'Eligible',
  'CouponIssuing',
  'CouponIssued',
  'Applied',
] as const;
export type ReferralRewardStatus = (typeof REFERRAL_REWARD_STATUSES)[number];

export const REFERRAL_REWARD_TYPES = ['FreeMonth'] as const;
export type ReferralRewardType = (typeof REFERRAL_REWARD_TYPES)[number];

export interface AgentReferralReward {
  _id: Types.ObjectId;
  refereeAgent: Types.ObjectId;
  referrerAgent: Types.ObjectId;
  code: string;
  status: ReferralRewardStatus;
  rewardType: ReferralRewardType;
  rewardMonths: number;
  planId?: string;
  billing?: BillingPeriod;
  meetsAnnualRule: boolean;
  couponCode?: string;
  attributedAt: Date;
  convertedAt?: Date;
  eligibleAt?: Date;
  couponIssuedAt?: Date;
  appliedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export const AgentReferralRewardSchema = new Schema<AgentReferralReward>(
  {
    refereeAgent: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    referrerAgent: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    code: { type: String, required: true, trim: true },
    status: { type: String, enum: REFERRAL_REWARD_STATUSES, default: 'Attributed', required: true },
    rewardType: { type: String, enum: REFERRAL_REWARD_TYPES, default: 'FreeMonth', required: true },
    rewardMonths: { type: Number, default: 1, min: 1, required: true },
    planId: { type: String },
    billing: { type: String, enum: BILLING_PERIODS },
    meetsAnnualRule: { type: Boolean, default: false, required: true },
    couponCode: { type: String },
    attributedAt: { type: Date, required: true },
    convertedAt: { type: Date },
    eligibleAt: { type: Date },
    couponIssuedAt: { type: Date },
    appliedAt: { type: Date },
  },
  { timestamps: true, collection: COLLECTION },
);

AgentReferralRewardSchema.index({ refereeAgent: 1 }, { unique: true, name: 'refereeAgent_1' });
AgentReferralRewardSchema.index(
  { referrerAgent: 1, status: 1 },
  { name: 'referrerAgent_1_status_1' },
);

export const AgentReferralRewardModel =
  (models.AgentReferralReward as Model<AgentReferralReward>) ||
  model<AgentReferralReward>('AgentReferralReward', AgentReferralRewardSchema);
