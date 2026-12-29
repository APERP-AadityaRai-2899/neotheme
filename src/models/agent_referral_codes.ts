import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'agent_referral_codes' as const;

export interface AgentReferralCode {
  _id: Types.ObjectId;
  agent: Types.ObjectId;
  code: string;
  createdAt: Date;
  updatedAt: Date;
}

export const AgentReferralCodeSchema = new Schema<AgentReferralCode>(
  {
    agent: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    code: { type: String, required: true, trim: true },
  },
  { timestamps: true, collection: COLLECTION },
);

AgentReferralCodeSchema.index({ agent: 1 }, { unique: true, name: 'agent_1' });
AgentReferralCodeSchema.index({ code: 1 }, { unique: true, name: 'code_1' });

export const AgentReferralCodeModel =
  (models.AgentReferralCode as Model<AgentReferralCode>) ||
  model<AgentReferralCode>('AgentReferralCode', AgentReferralCodeSchema);
