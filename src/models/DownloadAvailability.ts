/** *****************************************************************************
 * DownloadAvailability Model
 * (Captures buyer leads when downloading project availability, floor plans, and brochures)
 ******************************************************************************/

import { Schema, model, Types } from 'mongoose';

// --------------------------------------------------
// Main DownloadAvailability Interface (Plain Interface)
// --------------------------------------------------
export interface IDownloadAvailability {
  project: Types.ObjectId;
  builder?: Types.ObjectId | null;
  name: string;
  surname?: string;
  email: string;
  phone: string;
  isAgent: 'Y' | 'N';
  isLanding: 'Y' | 'N';
  digitalDelete: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

// --------------------------------------------------
// Main DownloadAvailability Schema
// --------------------------------------------------
const DownloadAvailabilitySchema = new Schema<IDownloadAvailability>({
  project: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
  builder: { type: Schema.Types.ObjectId, ref: 'User', default: null },
  name: { type: String, default: '', trim: true },
  surname: { type: String, default: '', trim: true },
  email: { type: String, default: '', trim: true, lowercase: true },
  phone: { type: String, default: '', trim: true },
  isAgent: { type: String, enum: ['Y', 'N'], default: 'N' },
  isLanding: { type: String, enum: ['Y', 'N'], default: 'N' },
  digitalDelete: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
DownloadAvailabilitySchema.index({ project: 1, createdAt: -1 });
DownloadAvailabilitySchema.index({ builder: 1, createdAt: -1 });
DownloadAvailabilitySchema.index({ email: 1 });
DownloadAvailabilitySchema.index({ digitalDelete: 1, createdAt: -1 });

export default model<IDownloadAvailability>('DownloadAvailability', DownloadAvailabilitySchema);
