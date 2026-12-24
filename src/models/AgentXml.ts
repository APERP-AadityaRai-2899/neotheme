/** *****************************************************************************
 * AgentXml Model
 * (Manages external XML sync feeds for real estate brokerage agent groups)
 ******************************************************************************/

import { Schema, model, Types } from 'mongoose';

export interface IAgentXmlUser {
  userId: Types.ObjectId;
  email: string;
  fullName: string;
  userFound: boolean;
}

export interface IAgentXml {
  agentGroup: 'BHHS' | 'Keyes' | 'IPRE' | 'Platprops' | 'EWM-BHHS' | 'CanvasRE' | 'WEICHERT' | 'SmithAssociates' | string;
  date?: Date | null;
  status: boolean;
  xmlLink: string;
  digitalDelete: boolean;
  user: IAgentXmlUser[];
  createdAt?: Date;
  updatedAt?: Date;
}

const AgentXmlUserSchema = new Schema<IAgentXmlUser>({
  userId: { type: Schema.Types.ObjectId, ref: 'UserXml', required: true },
  email: { type: String, default: '', trim: true, lowercase: true },
  fullName: { type: String, default: '', trim: true },
  userFound: { type: Boolean, default: false }
}, { _id: false });

const AgentXmlSchema = new Schema<IAgentXml>({
  agentGroup: { type: String, enum: ['BHHS', 'Keyes', 'IPRE', 'Platprops', 'EWM-BHHS', 'CanvasRE', 'WEICHERT', 'SmithAssociates'], required: true, trim: true },
  date: { type: Date, default: null },
  status: { type: Boolean, default: false },
  xmlLink: { type: String, default: '', trim: true },
  digitalDelete: { type: Boolean, default: false },
  user: { type: [AgentXmlUserSchema], default: [] }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
AgentXmlSchema.index({ agentGroup: 1, status: 1 });
AgentXmlSchema.index({ digitalDelete: 1, createdAt: -1 });

export default model<IAgentXml>('AgentXml', AgentXmlSchema);
