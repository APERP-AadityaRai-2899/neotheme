import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'agent_procuring_cause_exports' as const;

export const PROCURING_CAUSE_DOWNLOADER_ROLES = ['Agent', 'Admin'] as const;
export type ProcuringCauseDownloaderRole = (typeof PROCURING_CAUSE_DOWNLOADER_ROLES)[number];

export interface AgentProcuringCauseExport {
  _id: Types.ObjectId;
  clientId: string;
  ownerAgent: Types.ObjectId;
  downloadedByUser: Types.ObjectId;
  downloadedByEmail: string;
  downloadedByRole: ProcuringCauseDownloaderRole;
  documentHash: string;
  eventCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export const AgentProcuringCauseExportSchema = new Schema<AgentProcuringCauseExport>(
  {
    clientId: { type: String, required: true },
    ownerAgent: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    downloadedByUser: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    downloadedByEmail: { type: String, required: true, trim: true, lowercase: true },
    downloadedByRole: { type: String, enum: PROCURING_CAUSE_DOWNLOADER_ROLES, required: true },
    documentHash: { type: String, required: true },
    eventCount: { type: Number, min: 0, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

AgentProcuringCauseExportSchema.index(
  { clientId: 1, createdAt: -1 },
  { name: 'idx_pce_client_created' },
);
AgentProcuringCauseExportSchema.index(
  { ownerAgent: 1, createdAt: -1 },
  { name: 'idx_pce_owner_created' },
);
AgentProcuringCauseExportSchema.index(
  { documentHash: 1, createdAt: 1 },
  { name: 'idx_pce_hash_created' },
);

export const AgentProcuringCauseExportModel =
  (models.AgentProcuringCauseExport as Model<AgentProcuringCauseExport>) ||
  model<AgentProcuringCauseExport>('AgentProcuringCauseExport', AgentProcuringCauseExportSchema);
