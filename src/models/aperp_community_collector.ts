import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'aperp_community_collector' as const;

export interface AperpCommunityCollector {
  _id: Types.ObjectId;
  communityId: string;
  builderName: string;
  projectId?: string;
  mongoProject?: Types.ObjectId;
  title: string;
  city?: string;
  state: string;
  zipCode?: string;
  communityUrl?: string;
  priceLow: number | null;
  priceHigh: number | null;
  priceRange?: string;
  floorPlansCount: number;
  specsCount: number;
  photosCount: number;
  planimetryCount: number;
  status: string;
  lastRunId?: string;
  notes?: string;
  scrapedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

export const AperpCommunityCollectorSchema = new Schema<AperpCommunityCollector>(
  {
    communityId: { type: String, required: true },
    builderName: { type: String, required: true },
    projectId: { type: String },
    mongoProject: { type: Schema.Types.ObjectId, ref: 'NewProject' },
    title: { type: String, required: true },
    city: { type: String },
    state: { type: String, required: true },
    zipCode: { type: String },
    communityUrl: { type: String },
    priceLow: { type: Number, default: null },
    priceHigh: { type: Number, default: null },
    priceRange: { type: String },
    floorPlansCount: { type: Number, default: 0, required: true },
    specsCount: { type: Number, default: 0, required: true },
    photosCount: { type: Number, default: 0, required: true },
    planimetryCount: { type: Number, default: 0, required: true },
    status: { type: String, required: true },
    lastRunId: { type: String },
    notes: { type: String },
    scrapedAt: { type: Date, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

AperpCommunityCollectorSchema.index(
  { builderName: 1, state: 1, communityId: 1 },
  { unique: true, name: 'uniq_collector_builder_state_comm' },
);
AperpCommunityCollectorSchema.index({ projectId: 1 }, { name: 'idx_collector_project_id' });

export const AperpCommunityCollectorModel =
  (models.AperpCommunityCollector as Model<AperpCommunityCollector>) ||
  model<AperpCommunityCollector>('AperpCommunityCollector', AperpCommunityCollectorSchema);
