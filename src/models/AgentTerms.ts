/** *****************************************************************************
 * AgentTerms Model
 * (Manages multilingual Terms & Conditions legal copies for Agents)
 ******************************************************************************/

import { Schema, model } from 'mongoose';

export interface IAgentTerms {
  descriptionEN: string;
  descriptionES: string;
  descriptionPT: string;
  descriptionIT: string;
  descriptionFR: string;
  descriptionHI: string;
  descriptionZH: string;
  descriptionDE: string;
  digitalDelete: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const AgentTermsSchema = new Schema<IAgentTerms>({
  descriptionEN: { type: String, default: '', trim: true },
  descriptionES: { type: String, default: '', trim: true },
  descriptionPT: { type: String, default: '', trim: true },
  descriptionIT: { type: String, default: '', trim: true },
  descriptionFR: { type: String, default: '', trim: true },
  descriptionHI: { type: String, default: '', trim: true },
  descriptionZH: { type: String, default: '', trim: true },
  descriptionDE: { type: String, default: '', trim: true },
  digitalDelete: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
AgentTermsSchema.index({ digitalDelete: 1, createdAt: -1 });

export default model<IAgentTerms>('AgentTerms', AgentTermsSchema);
