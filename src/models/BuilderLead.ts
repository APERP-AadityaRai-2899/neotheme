/** *****************************************************************************
 * BuilderLead Model
 * (Tracks direct buyer inquiries to builders and email notifications)
 ******************************************************************************/

import { Schema, model, Types } from 'mongoose';

// --------------------------------------------------
// Main BuilderLead Interface (Plain Interface)
// --------------------------------------------------
export interface IBuilderLead {
  user: Types.ObjectId;
  project: Types.ObjectId;
  digitalDelete: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

// --------------------------------------------------
// Main BuilderLead Schema
// --------------------------------------------------
const BuilderLeadSchema = new Schema<IBuilderLead>({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  project: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
  digitalDelete: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
BuilderLeadSchema.index({ project: 1, user: 1 });
BuilderLeadSchema.index({ user: 1 });
BuilderLeadSchema.index({ digitalDelete: 1, createdAt: -1 });

export default model<IBuilderLead>('BuilderLead', BuilderLeadSchema);
