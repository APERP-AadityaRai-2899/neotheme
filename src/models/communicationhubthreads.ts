import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'communicationhubthreads' as const;

export const COMM_HUB_CHANNELS = [
  'ClientAgent',
  'ClientBuilder',
  'PmBuilder',
  'NhcBuilder',
  'NhcAgent',
] as const;
export type CommHubChannel = (typeof COMM_HUB_CHANNELS)[number];

export interface CommHubMessage {
  role: string;
  body: string;
  at: Date;
}

export interface CommunicationHubThreadMeta {
  messages: CommHubMessage[];
}

export interface CommunicationHubThread {
  _id: Types.ObjectId;
  channel: CommHubChannel;
  client?: Types.ObjectId | null;
  client_display_name?: string;
  agent?: Types.ObjectId | null;
  agent_display_name?: string;
  builder?: Types.ObjectId | null;
  builder_display_name?: string;
  projectManager?: Types.ObjectId | null;
  pm_display_name?: string;
  nhc?: Types.ObjectId | null;
  nhc_display_name?: string;
  last_message_preview: string;
  message_count: number;
  unread_by_admin: boolean;
  unread_by_agent: boolean;
  meta: CommunicationHubThreadMeta;
  last_activity_at: Date;
  createdAt: Date;
  updatedAt: Date;
}

const CommHubMessageSchema = new Schema<CommHubMessage>(
  {
    role: { type: String, required: true },
    body: { type: String, required: true },
    at: { type: Date, required: true },
  },
  { _id: false },
);

const CommunicationHubThreadMetaSchema = new Schema<CommunicationHubThreadMeta>(
  {
    messages: { type: [CommHubMessageSchema], default: [] },
  },
  { _id: false },
);

export const CommunicationHubThreadSchema = new Schema<CommunicationHubThread>(
  {
    channel: { type: String, enum: COMM_HUB_CHANNELS, required: true }, // legacy: 'client_agent' | 'contact_us' | 'whatsapp' | 'project_contact' -> PascalCase
    client: { type: Schema.Types.ObjectId, ref: 'User', default: null }, // client_user_id
    client_display_name: { type: String },
    agent: { type: Schema.Types.ObjectId, ref: 'User', default: null }, // agent_user_id
    agent_display_name: { type: String },
    builder: { type: Schema.Types.ObjectId, ref: 'User', default: null }, // builder_user_id
    builder_display_name: { type: String },
    projectManager: { type: Schema.Types.ObjectId, ref: 'User', default: null }, // pm_user_id
    pm_display_name: { type: String },
    nhc: { type: Schema.Types.ObjectId, ref: 'User', default: null }, // nhc_user_id
    nhc_display_name: { type: String },
    last_message_preview: { type: String, default: '', required: true },
    message_count: { type: Number, default: 0, required: true },
    unread_by_admin: { type: Boolean, default: false, required: true },
    unread_by_agent: { type: Boolean, default: false, required: true },
    meta: { type: CommunicationHubThreadMetaSchema, default: () => ({ messages: [] }) },
    last_activity_at: { type: Date, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

CommunicationHubThreadSchema.index({ channel: 1, last_activity_at: -1 }, { name: 'idx_comm_channel' });
CommunicationHubThreadSchema.index({ agent: 1, unread_by_agent: 1 }, { name: 'idx_comm_agent_unread' });

export const CommunicationHubThreadModel =
  (models.CommunicationHubThread as Model<CommunicationHubThread>) ||
  model<CommunicationHubThread>('CommunicationHubThread', CommunicationHubThreadSchema);
