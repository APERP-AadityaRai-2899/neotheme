import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'newprojectviews' as const;

export interface NewProjectView {
  _id: Types.ObjectId;
  project: Types.ObjectId;
  agent?: Types.ObjectId | string | null; // legacy: agentId | agent_id
  count: number;
  phoneCount: number;
  whatsappCount: number;
  emailLeads: number;
  shareCount: number;
  linkCount: number;
  galleryOpenCount: number;
  eventType?: string;
  source: string;
  date: Date;
  ip?: string;
  ipHash?: string; // legacy: ip_hash
  countryCode?: string; // legacy: country_code
  visitorId?: string | null; // legacy: visitor_id
  sessionId?: string | null; // legacy: session_id
  internal?: boolean;
  internalReasons?: string[]; // legacy: internal_reasons
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const NewProjectViewSchema = new Schema<NewProjectView>(
  {
    project: { type: Schema.Types.ObjectId, ref: 'NewProject', required: true },
    agent: { type: Schema.Types.Mixed, ref: 'User', default: null },
    count: { type: Number, default: 0, required: true },
    phoneCount: { type: Number, default: 0, required: true },
    whatsappCount: { type: Number, default: 0, required: true },
    emailLeads: { type: Number, default: 0, required: true },
    shareCount: { type: Number, default: 0, required: true },
    linkCount: { type: Number, default: 0, required: true },
    galleryOpenCount: { type: Number, default: 0, required: true },
    eventType: { type: String },
    source: { type: String, default: 'neo2', required: true },
    date: { type: Date, default: Date.now, required: true },
    ip: { type: String },
    ipHash: { type: String },
    countryCode: { type: String },
    visitorId: { type: String, default: null },
    sessionId: { type: String, default: null },
    internal: { type: Boolean, default: false },
    internalReasons: { type: [String], default: undefined },
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

NewProjectViewSchema.index({ project: 1, date: -1 }, { name: 'idx_newprojectviews_project_date' });
NewProjectViewSchema.index({ project: 1, createdAt: -1 }, { name: 'idx_newprojectviews_project_created' });

export const NewProjectViewModel =
  (models.NewProjectView as Model<NewProjectView>) ||
  model<NewProjectView>('NewProjectView', NewProjectViewSchema);
