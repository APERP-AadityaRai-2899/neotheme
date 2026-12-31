import { Schema, model, models, type Model, type Types } from 'mongoose';
import { FeaturedSlotAuditSchema, type FeaturedSlotAudit } from './featured_slots';

export const COLLECTION = 'ad_placements' as const;

// legacy: lowercase ('active' | 'paused' | 'expired' | 'draft') -> PascalCase
export const AD_PLACEMENT_STATUSES = ['Active', 'Paused', 'Expired', 'Draft'] as const;
export type AdPlacementStatus = (typeof AD_PLACEMENT_STATUSES)[number];

export const AD_PLACEMENT_SURFACES = ['Iframe', 'Landing', 'SearchResults'] as const;
export type AdPlacementSurface = (typeof AD_PLACEMENT_SURFACES)[number];

export const AD_WIDTH_OPTIONS = ['Card', 'Double', 'Full'] as const;
export type AdWidthOption = (typeof AD_WIDTH_OPTIONS)[number];

export interface AdPlacement {
  _id: Types.ObjectId;
  creativeId: string;
  imageUrl: string;
  linkUrl: string;
  headline?: string;
  target?: string;
  fromDate: Date;
  toDate: Date;
  status: AdPlacementStatus;
  placements?: AdPlacementSurface[];
  widthOption?: AdWidthOption;
  label?: string;
  advertiserName?: string;
  expiryAlertKey?: string;
  auditLog?: FeaturedSlotAudit[];
  createdAt: Date;
  updatedAt: Date;
}

export const AdPlacementSchema = new Schema<AdPlacement>(
  {
    creativeId: { type: String, required: true },
    imageUrl: { type: String, required: true },
    linkUrl: { type: String, required: true },
    headline: { type: String },
    target: { type: String },
    fromDate: { type: Date, required: true },
    toDate: { type: Date, required: true },
    status: { type: String, enum: AD_PLACEMENT_STATUSES, default: 'Draft', required: true },
    placements: { type: [String], enum: AD_PLACEMENT_SURFACES },
    widthOption: { type: String, enum: AD_WIDTH_OPTIONS },
    label: { type: String },
    advertiserName: { type: String },
    expiryAlertKey: { type: String },
    auditLog: { type: [FeaturedSlotAuditSchema] },
  },
  { timestamps: true, collection: COLLECTION },
);

AdPlacementSchema.index({ status: 1, toDate: 1 }, { name: 'idx_adp_status_to' });
AdPlacementSchema.index({ creativeId: 1 }, { name: 'idx_adp_creative' });

export const AdPlacementModel =
  (models.AdPlacement as Model<AdPlacement>) || model<AdPlacement>('AdPlacement', AdPlacementSchema);
