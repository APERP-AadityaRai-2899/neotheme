/** *****************************************************************************
 * Assistance Model
 * (Tracks project-specific assistance requests, helpdesk tickets & replies)
 ******************************************************************************/

import { Schema, model, Types } from 'mongoose';

// --------------------------------------------------
// Main Assistance Interface (Plain Interface)
// --------------------------------------------------
export interface IAssistance {
  name: string;
  phoneNumber: string;
  type: 'assistance' | 'helpDesk';
  email: string;
  projectTitle: string;
  user: Types.ObjectId;
  project: Types.ObjectId;
  descriptionIssue: string;
  descriptionAnswer?: string;
  isReply: boolean;
  digitalDelete: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

// --------------------------------------------------
// Main Assistance Schema
// --------------------------------------------------
const AssistanceSchema = new Schema<IAssistance>({
  name: { type: String, default: '', trim: true },
  phoneNumber: { type: String, default: '', trim: true },
  type: { type: String, enum: ['assistance', 'helpDesk'], default: 'assistance' },
  email: { type: String, default: '', trim: true, lowercase: true },
  projectTitle: { type: String, default: '', trim: true },
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  project: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
  descriptionIssue: { type: String, default: '', trim: true },
  descriptionAnswer: { type: String, default: '', trim: true },
  isReply: { type: Boolean, default: false },
  digitalDelete: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
AssistanceSchema.index({ user: 1, type: 1 });
AssistanceSchema.index({ project: 1, isReply: 1 });
AssistanceSchema.index({ digitalDelete: 1, createdAt: -1 });

export default model<IAssistance>('Assistance', AssistanceSchema);
