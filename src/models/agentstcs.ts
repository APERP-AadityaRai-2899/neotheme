import { Schema, model, models, type Model, type Types } from 'mongoose';
import { LocalizedTextSchema, type LocalizedText } from './common';

export const COLLECTION = 'agentstcs' as const;

export interface AgentTcs {
  _id: Types.ObjectId;
  descriptions: LocalizedText;
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const AgentTcsSchema = new Schema<AgentTcs>(
  {
    descriptions: { type: LocalizedTextSchema, default: () => ({}) }, // legacy: descriptionEN, descriptionES, descriptionPT, descriptionFR, descriptionIT, descriptionDE, descriptionHI, descriptionZH
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

AgentTcsSchema.index({ digitalDelete: 1 }, { name: 'idx_agentstcs_active' });

export const AgentTcsModel =
  (models.AgentTcs as Model<AgentTcs>) || model<AgentTcs>('AgentTcs', AgentTcsSchema);
