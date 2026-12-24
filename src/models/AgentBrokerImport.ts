/** *****************************************************************************
 * AgentBrokerImport Model
 * (Tracks bulk agent invitations, CSV/Excel broker imports, and email dispatch status)
 ******************************************************************************/

import { Schema, model, Types } from 'mongoose';

export interface IAgentImportCustomization {
  primaryColor: string;
  secondaryColor: string;
  companyLogo?: string;
  bannerImage?: string;
}

export interface IAgentImportConfig {
  sendWelcomeEmail: boolean;
  customization: IAgentImportCustomization;
}

export interface IImportedAgent {
  userId?: Types.ObjectId | null;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  brokerId: string;
  status: 'success' | 'failed';
  errorMessage: string;
  source?: 'new' | 'existing';
  welcomeEmailSent: boolean;
  welcomeEmailSentAt?: Date | null;
  welcomeEmailError: string;
}

export interface IAgentBrokerImport {
  adminUser: Types.ObjectId;
  fileName: string;
  totalRecords: number;
  successfulRecords: number;
  failedRecords: number;
  importConfig: IAgentImportConfig;
  couponId?: Types.ObjectId | null;
  importedAgents: IImportedAgent[];
  status: 'processing' | 'completed' | 'failed';
  completedAt?: Date | null;
  createdAt?: Date;
  updatedAt?: Date;
}

const AgentImportCustomizationSchema = new Schema<IAgentImportCustomization>({
  primaryColor: { type: String, default: '#ff532f', trim: true },
  secondaryColor: { type: String, default: '#ffb004', trim: true },
  companyLogo: { type: String, default: '', trim: true },
  bannerImage: { type: String, default: '', trim: true }
}, { _id: false });

const AgentImportConfigSchema = new Schema<IAgentImportConfig>({
  sendWelcomeEmail: { type: Boolean, default: true },
  customization: { type: AgentImportCustomizationSchema, default: () => ({}) }
}, { _id: false });

const ImportedAgentSchema = new Schema<IImportedAgent>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', default: null },
  email: { type: String, default: '', trim: true, lowercase: true },
  firstName: { type: String, default: '', trim: true },
  lastName: { type: String, default: '', trim: true },
  phone: { type: String, default: '', trim: true },
  brokerId: { type: String, default: '', trim: true },
  status: { type: String, enum: ['success', 'failed'], required: true },
  errorMessage: { type: String, default: '', trim: true },
  source: { type: String, enum: ['new', 'existing'] },
  welcomeEmailSent: { type: Boolean, default: false },
  welcomeEmailSentAt: { type: Date, default: null },
  welcomeEmailError: { type: String, default: '', trim: true }
}, { _id: false });

const AgentBrokerImportSchema = new Schema<IAgentBrokerImport>({
  adminUser: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  fileName: { type: String, required: true, trim: true },
  totalRecords: { type: Number, required: true, default: 0 },
  successfulRecords: { type: Number, default: 0 },
  failedRecords: { type: Number, default: 0 },
  importConfig: { type: AgentImportConfigSchema, default: () => ({}) },
  couponId: { type: Schema.Types.ObjectId, ref: 'Coupon', default: null },
  importedAgents: { type: [ImportedAgentSchema], default: [] },
  status: { type: String, enum: ['processing', 'completed', 'failed'], default: 'processing' },
  completedAt: { type: Date, default: null }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
AgentBrokerImportSchema.index({ adminUser: 1, createdAt: -1 });
AgentBrokerImportSchema.index({ status: 1, createdAt: -1 });

export default model<IAgentBrokerImport>('AgentBrokerImport', AgentBrokerImportSchema);
