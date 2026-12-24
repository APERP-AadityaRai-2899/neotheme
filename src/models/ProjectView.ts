/** *****************************************************************************
 * ProjectView Model
 * (Aggregate all-time view counts, phone inquiries, and WhatsApp clicks per project)
 ******************************************************************************/

import { Schema, model, Types } from 'mongoose';

export interface IProjectView {
  project: Types.ObjectId;
  count: number;
  phoneCount: number;
  whatsappCount: number;
  digitalDelete: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const ProjectViewSchema = new Schema<IProjectView>({
  project: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
  count: { type: Number, default: 0 },
  phoneCount: { type: Number, default: 0 },
  whatsappCount: { type: Number, default: 0 },
  digitalDelete: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
ProjectViewSchema.index({ project: 1, digitalDelete: 1 });
ProjectViewSchema.index({ count: -1 });

export default model<IProjectView>('ProjectView', ProjectViewSchema);
