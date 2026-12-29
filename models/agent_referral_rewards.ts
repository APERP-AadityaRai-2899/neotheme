import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'agent_referral_rewards' as const;

export const ReferralRewardStatusSchema = z.enum([
  'attributed',
  'pending',
  'eligible',
  'coupon_issuing',
  'coupon_issued',
  'applied',
]);

export const AgentReferralRewardSchema = z.object({
  _id: ObjectIdSchema,
  refereeAgentId: z.union([ObjectIdSchema, z.string()]),
  referrerAgentId: z.union([ObjectIdSchema, z.string()]),
  code: z.string().min(1),
  status: ReferralRewardStatusSchema,
  rewardType: z.literal('free_month'),
  rewardMonths: z.number().int().positive(),
  planId: z.string().optional(),
  billing: z.enum(['monthly', 'yearly']).optional(),
  meetsAnnualRule: z.boolean(),
  couponCode: z.string().optional(),
  attributedAt: z.date(),
  convertedAt: z.date().optional(),
  eligibleAt: z.date().optional(),
  couponIssuedAt: z.date().optional(),
  appliedAt: z.date().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type AgentReferralRewardDoc = z.infer<typeof AgentReferralRewardSchema>;

export const AGENT_REFERRAL_REWARDS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { refereeAgentId: 1 }, options: { unique: true, name: 'refereeAgentId_1' } },
  { collection: COLLECTION, spec: { referrerAgentId: 1, status: 1 }, options: { name: 'referrerAgentId_1_status_1' } },
];
