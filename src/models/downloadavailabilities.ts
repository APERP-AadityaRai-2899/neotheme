import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'downloadavailabilities' as const;

export interface DownloadAvailability {
  _id: Types.ObjectId;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  project?: Types.ObjectId | null;
  projectTitle?: string;
  builder?: Types.ObjectId | null;
  builderName?: string;
  agent?: Types.ObjectId | null;
  projectManager?: Types.ObjectId | null;
  premium: boolean;
  isAgent: boolean;
  isIframe: boolean;
  isLanding: boolean;
  sourcePath?: string;
  eventType?: string;
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const DownloadAvailabilitySchema = new Schema<DownloadAvailability>(
  {
    firstName: { type: String, required: true }, // name
    lastName: { type: String, required: true }, // surname
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String }, // or mobile
    project: { type: Schema.Types.ObjectId, ref: 'NewProject', default: null }, // projectiId
    projectTitle: { type: String }, // project
    builder: { type: Schema.Types.ObjectId, ref: 'User', default: null }, // builderId
    builderName: { type: Schema.Types.ObjectId, ref: 'User', default: null }, // builder
    agent: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    projectManager: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    premium: { type: Boolean, default: false, required: true },
    isAgent: { type: Boolean, default: false, required: true },
    isIframe: { type: Boolean, default: false, required: true },
    isLanding: { type: Boolean, default: false, required: true },
    sourcePath: { type: String },
    eventType: { type: String },
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

DownloadAvailabilitySchema.index({ project: 1, createdAt: -1 }, { name: 'idx_dl_project' });
DownloadAvailabilitySchema.index({ agent: 1, createdAt: -1 }, { name: 'idx_dl_agent' });
DownloadAvailabilitySchema.index({ email: 1 }, { name: 'idx_dl_email' });
DownloadAvailabilitySchema.index({ digitalDelete: 1 }, { name: 'idx_dl_deleted' });

export const DownloadAvailabilityModel =
  (models.DownloadAvailability as Model<DownloadAvailability>) ||
  model<DownloadAvailability>('DownloadAvailability', DownloadAvailabilitySchema);
