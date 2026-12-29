import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'agent_referral_codes' as const;

export const AgentReferralCodeSchema = z.object({
  _id: ObjectIdSchema,
  agentId: z.union([ObjectIdSchema, z.string()]),
  code: z.string().min(1),
  createdAt: z.date(),
});

export type AgentReferralCodeDoc = z.infer<typeof AgentReferralCodeSchema>;

export const AGENT_REFERRAL_CODES_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { agentId: 1 }, options: { unique: true, name: 'agentId_1' } },
  { collection: COLLECTION, spec: { code: 1 }, options: { unique: true, name: 'code_1' } },
];
