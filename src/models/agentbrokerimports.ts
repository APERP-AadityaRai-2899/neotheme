import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'agentbrokerimports' as const;

// legacy: lowercase ('pending' | 'processing' | 'completed' | 'partial' | 'failed') -> PascalCase
export const BROKER_IMPORT_STATUSES = ['Pending', 'Processing', 'Completed', 'Partial', 'Failed'] as const;
export type BrokerImportStatus = (typeof BROKER_IMPORT_STATUSES)[number];

export interface ImportedAgentRow {
  _id?: Types.ObjectId;
  email: string;
  user?: Types.ObjectId;
  status: string;
  error?: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  source?: string;
  welcomeEmailSent?: boolean;
  welcomeEmailSentAt?: Date;
}

export interface AgentBrokerImportConfig {
  sendWelcomeEmail?: boolean;
  customization?: {
    primaryColor?: string;
    secondaryColor?: string;
    companyLogo?: string;
    bannerImage?: string;
  };
}

export interface AgentBrokerImport {
  _id: Types.ObjectId;
  adminUser: Types.ObjectId;
  coupon?: Types.ObjectId;
  fileName: string;
  status: BrokerImportStatus;
  importConfig?: AgentBrokerImportConfig;
  importedAgents: ImportedAgentRow[];
  totalRecords: number;
  successfulRecords: number;
  failedRecords: number;
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const ImportedAgentRowSchema = new Schema<ImportedAgentRow>({
  email: { type: String, required: true, trim: true, lowercase: true },
  user: { type: Schema.Types.ObjectId, ref: 'User' },
  status: { type: String, required: true },
  error: { type: String },
  firstName: { type: String },
  lastName: { type: String },
  phone: { type: String },
  source: { type: String },
  welcomeEmailSent: { type: Boolean },
  welcomeEmailSentAt: { type: Date },
});

const AgentBrokerImportConfigSchema = new Schema<AgentBrokerImportConfig>(
  {
    sendWelcomeEmail: { type: Boolean },
    customization: {
      primaryColor: { type: String },
      secondaryColor: { type: String },
      companyLogo: { type: String },
      bannerImage: { type: String },
    },
  },
  { _id: false },
);

export const AgentBrokerImportSchema = new Schema<AgentBrokerImport>(
  {
    adminUser: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    coupon: { type: Schema.Types.ObjectId, ref: 'Coupon' }, // legacy: couponId
    fileName: { type: String, required: true },
    status: { type: String, enum: BROKER_IMPORT_STATUSES, default: 'Pending', required: true },
    importConfig: { type: AgentBrokerImportConfigSchema },
    importedAgents: { type: [ImportedAgentRowSchema], default: [] },
    totalRecords: { type: Number, default: 0, required: true },
    successfulRecords: { type: Number, default: 0, required: true },
    failedRecords: { type: Number, default: 0, required: true },
    completedAt: { type: Date },
  },
  { timestamps: true, collection: COLLECTION },
);

AgentBrokerImportSchema.index({ createdAt: -1 }, { name: 'idx_abi_created' });
AgentBrokerImportSchema.index({ adminUser: 1 }, { name: 'idx_abi_admin' });

export const AgentBrokerImportModel =
  (models.AgentBrokerImport as Model<AgentBrokerImport>) ||
  model<AgentBrokerImport>('AgentBrokerImport', AgentBrokerImportSchema);
