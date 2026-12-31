import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'agentsxmls' as const;

export interface AgentsXml {
  _id: Types.ObjectId;
  user: Types.ObjectId;
  agentGroup: string;
  xmlLink: string;
  status: string;
  date?: Date;
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const AgentsXmlSchema = new Schema<AgentsXml>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    agentGroup: { type: String, required: true },
    xmlLink: { type: String, default: '', required: true },
    status: { type: String, required: true }, // legacy: boolean true -> 'Success', or 'pending'|'success'|'error' -> PascalCase
    date: { type: Date },
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

AgentsXmlSchema.index({ createdAt: -1 }, { name: 'idx_axml_created' });
AgentsXmlSchema.index({ user: 1, digitalDelete: 1 }, { name: 'idx_axml_user' });

export const AgentsXmlModel =
  (models.AgentsXml as Model<AgentsXml>) || model<AgentsXml>('AgentsXml', AgentsXmlSchema);
