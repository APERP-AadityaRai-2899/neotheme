import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'featured_slots' as const;

// legacy: lowercase ('community' | 'plan' | 'qmi') -> PascalCase
export const FEATURED_SLOT_TYPES = ['Community', 'Plan', 'Qmi'] as const;
export type FeaturedSlotType = (typeof FEATURED_SLOT_TYPES)[number];

// legacy: lowercase ('active' | 'scheduled' | 'expired' | 'paused' | 'draft') -> PascalCase
export const FEATURED_SLOT_STATUSES = ['Active', 'Scheduled', 'Expired', 'Paused', 'Draft'] as const;
export type FeaturedSlotStatus = (typeof FEATURED_SLOT_STATUSES)[number];

export interface FeaturedSlotAudit {
  action: string;
  actor?: string;
  at: Date;
  note?: string;
}

export interface FeaturedSlot {
  _id: Types.ObjectId;
  type: FeaturedSlotType;
  project: Types.ObjectId;
  homeDesign?: Types.ObjectId | null;
  homeDesignSlugTitle?: string;
  fromDate: Date;
  toDate: Date;
  counties: string[];
  countyGroups: string[];
  state?: string;
  status: FeaturedSlotStatus;
  slotIndex: number;
  createdBy?: string;
  emailSent7Day: boolean;
  expiryAlertKey?: string;
  auditLog: FeaturedSlotAudit[];
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const FeaturedSlotAuditSchema = new Schema<FeaturedSlotAudit>(
  {
    action: { type: String, required: true },
    actor: { type: String }, // by
    at: { type: Date, required: true },
    note: { type: String },
  },
  { _id: false },
);

export const FeaturedSlotSchema = new Schema<FeaturedSlot>(
  {
    type: { type: String, enum: FEATURED_SLOT_TYPES, required: true },
    project: { type: Schema.Types.ObjectId, ref: 'NewProject', required: true }, // legacy: projectId
    homeDesign: { type: Schema.Types.ObjectId, ref: 'HomeDesign', default: null }, // legacy: homeDesignId
    homeDesignSlugTitle: { type: String },
    fromDate: { type: Date, required: true },
    toDate: { type: Date, required: true },
    counties: { type: [String], default: [] },
    countyGroups: { type: [String], default: [] },
    state: { type: String },
    status: { type: String, enum: FEATURED_SLOT_STATUSES, default: 'Draft', required: true },
    slotIndex: { type: Number, default: 0, required: true },
    createdBy: { type: String },
    emailSent7Day: { type: Boolean, default: false, required: true },
    expiryAlertKey: { type: String },
    auditLog: { type: [FeaturedSlotAuditSchema], default: [] },
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

FeaturedSlotSchema.index({ status: 1, toDate: 1 }, { name: 'idx_fs_status_to' });
FeaturedSlotSchema.index({ project: 1 }, { name: 'idx_fs_project' });
FeaturedSlotSchema.index({ status: 1, type: 1, slotIndex: 1 }, { name: 'idx_fs_status_type_slot' });
FeaturedSlotSchema.index({ digitalDelete: 1 }, { name: 'idx_fs_deleted' });

export const FeaturedSlotModel =
  (models.FeaturedSlot as Model<FeaturedSlot>) ||
  model<FeaturedSlot>('FeaturedSlot', FeaturedSlotSchema);
