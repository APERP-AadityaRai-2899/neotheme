import { Schema, model, models, type Model, type Types } from 'mongoose';
import { SearchFiltersSchema, type SearchFilters } from './common';

export const COLLECTION = 'agentcrm' as const;

export interface CrmMessage {
  id: string;
  role: string;
  body: string;
  sentAt: Date;
  listingName?: string;
  sourcePath?: string;
  floorPlanName?: string;
}

export interface CrmNoteHistoryEntry {
  id: string;
  body: string;
  savedAt: Date;
}

export interface CrmSavedSearchEntry {
  id: string;
  name: string;
  filters: SearchFilters;
  url: string;
  sourceType?: string;
  openCount?: number | null;
  firstOpenedAt?: Date | null;
  lastOpenedAt?: Date | null;
  createdAt: Date;
}

export interface CrmLead {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string | null;
  sourceType?: string;
  sourceLabel?: string;
  sourcePath?: string;
  initialMessage?: string;
  receivedAtLabel?: string;
  monthKey?: string;
  status?: string;
  notes?: string;
  messages: CrmMessage[];
  country?: string;
  state?: string | null;
  visitorRole?: string | null;
  leadCaptureKind?: string;
  embedVisitorId?: string | null;
  emailVerifiedAt?: Date | null;
  landingSlug?: string | null;
  savedSearches: CrmSavedSearchEntry[];
  convertedToClientId?: string;
}

export interface CrmClient {
  id: string;
  convertedFromLeadId?: string;
  emailThreadLeadId?: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string | null;
  sourceType?: string;
  sourceLabel?: string;
  sourcePath?: string;
  status?: string;
  notes?: string;
  noteHistory: CrmNoteHistoryEntry[];
  messages: CrmMessage[];
  savedSearches: CrmSavedSearchEntry[];
  country?: string | null;
  state?: string | null;
  visitorRole?: string | null;
  monthKey?: string;
  createdAt?: Date;
}

export interface AgentCrm {
  _id: Types.ObjectId;
  agent: Types.ObjectId;
  email: string;
  leads: CrmLead[];
  clients: CrmClient[];
  createdAt: Date;
  updatedAt: Date;
}

const CrmMessageSchema = new Schema<CrmMessage>(
  {
    id: { type: String, required: true },
    role: { type: String, required: true },
    body: { type: String, required: true },
    sentAt: { type: Date, required: true },
    listingName: { type: String },
    sourcePath: { type: String },
    floorPlanName: { type: String },
  },
  { _id: false },
);

const CrmNoteHistoryEntrySchema = new Schema<CrmNoteHistoryEntry>(
  {
    id: { type: String, required: true },
    body: { type: String, required: true },
    savedAt: { type: Date, required: true },
  },
  { _id: false },
);

const CrmSavedSearchEntrySchema = new Schema<CrmSavedSearchEntry>(
  {
    id: { type: String, required: true },
    name: { type: String, required: true },
    filters: { type: SearchFiltersSchema, default: () => ({}) },
    url: { type: String, required: true },
    sourceType: { type: String },
    openCount: { type: Number, default: null },
    firstOpenedAt: { type: Date, default: null },
    lastOpenedAt: { type: Date, default: null },
    createdAt: { type: Date, required: true },
  },
  { _id: false },
);

const CrmLeadSchema = new Schema<CrmLead>(
  {
    id: { type: String, required: true },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, default: null },
    sourceType: { type: String },
    sourceLabel: { type: String },
    sourcePath: { type: String },
    initialMessage: { type: String },
    receivedAtLabel: { type: String },
    monthKey: { type: String },
    status: { type: String },
    notes: { type: String },
    messages: { type: [CrmMessageSchema], default: [] },
    country: { type: String },
    state: { type: String, default: null },
    visitorRole: { type: String, default: null },
    leadCaptureKind: { type: String },
    embedVisitorId: { type: String, default: null },
    emailVerifiedAt: { type: Date, default: null },
    landingSlug: { type: String, default: null },
    savedSearches: { type: [CrmSavedSearchEntrySchema], default: [] },
    convertedToClientId: { type: String },
  },
  { _id: false },
);

const CrmClientSchema = new Schema<CrmClient>(
  {
    id: { type: String, required: true },
    convertedFromLeadId: { type: String },
    emailThreadLeadId: { type: String },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, default: null },
    sourceType: { type: String },
    sourceLabel: { type: String },
    sourcePath: { type: String },
    status: { type: String },
    notes: { type: String },
    noteHistory: { type: [CrmNoteHistoryEntrySchema], default: [] },
    messages: { type: [CrmMessageSchema], default: [] },
    savedSearches: { type: [CrmSavedSearchEntrySchema], default: [] },
    country: { type: String, default: null },
    state: { type: String, default: null },
    visitorRole: { type: String, default: null },
    monthKey: { type: String },
    createdAt: { type: Date },
  },
  { _id: false },
);

export const AgentCrmSchema = new Schema<AgentCrm>(
  {
    agent: { type: Schema.Types.ObjectId, ref: 'User', required: true }, // legacy: agentId
    email: { type: String, required: true, trim: true, lowercase: true },
    leads: { type: [CrmLeadSchema], default: [] },
    clients: { type: [CrmClientSchema], default: [] },
  },
  { timestamps: true, collection: COLLECTION },
);

AgentCrmSchema.index({ agent: 1 }, { unique: true, name: 'uniq_crm_agent' });
AgentCrmSchema.index({ email: 1 }, { name: 'idx_crm_email' });

export const AgentCrmModel =
  (models.AgentCrm as Model<AgentCrm>) || model<AgentCrm>('AgentCrm', AgentCrmSchema);
