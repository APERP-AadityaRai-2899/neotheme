import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'agent_sales' as const;

export const AGENT_SALE_BUYER_TYPES = ['Domestic', 'International'] as const;
export type AgentSaleBuyerType = (typeof AGENT_SALE_BUYER_TYPES)[number];

export interface AgentSale {
  _id: Types.ObjectId;
  id: string;
  ownerAgent: Types.ObjectId;
  ownerEmail: string;
  amountUsd: number;
  builderName: string;
  projectName: string;
  project: Types.ObjectId;
  homeDesign: Types.ObjectId;
  homeDesignName: string;
  unitNumber: string;
  address: string;
  buyerType: AgentSaleBuyerType;
  closingDate: string;
  notes: string;
  digitalDelete: boolean;
  deletedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export const AgentSaleSchema = new Schema<AgentSale>(
  {
    id: { type: String, required: true },
    ownerAgent: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    ownerEmail: { type: String, required: true, trim: true, lowercase: true },
    amountUsd: { type: Number, min: 0, required: true },
    builderName: { type: String, required: true },
    projectName: { type: String, required: true },
    project: { type: Schema.Types.ObjectId, ref: 'NewProject', required: true },
    homeDesign: { type: Schema.Types.ObjectId, ref: 'HomeDesign', required: true },
    homeDesignName: { type: String, required: true },
    unitNumber: { type: String, default: '', required: true },
    address: { type: String, default: '', required: true },
    buyerType: { type: String, enum: AGENT_SALE_BUYER_TYPES, required: true },
    closingDate: { type: String, required: true },
    notes: { type: String, default: '' },
    digitalDelete: { type: Boolean, default: false, required: true },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true, collection: COLLECTION },
);

AgentSaleSchema.index({ id: 1 }, { unique: true, name: 'uniq_agent_sale_id' });
AgentSaleSchema.index(
  { ownerAgent: 1, digitalDelete: 1, closingDate: -1 },
  { name: 'idx_agent_sales_owner_closing' },
);

export const AgentSaleModel =
  (models.AgentSale as Model<AgentSale>) || model<AgentSale>('AgentSale', AgentSaleSchema);
