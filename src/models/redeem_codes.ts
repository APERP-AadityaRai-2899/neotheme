import { Schema, model, models, type Model, type Types } from 'mongoose';
import { EXPIRY_TYPES, type ExpiryType } from './coupons';

export const COLLECTION = 'redeem_codes' as const;

export interface RedeemCode {
  _id: Types.ObjectId;
  code: string;
  name: string;
  planId: string;
  durationMonths: number | null;
  addons: string[];
  perks: string[];
  isPartnership: boolean;
  partnershipSource?: string | null;
  expiryType: ExpiryType;
  fixedExp: boolean;
  fixedExpiryDate?: Date | null;
  validFrom?: Date | null;
  validUntil?: Date | null;
  maxUses?: number;
  currentUses: number;
  disabled: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const RedeemCodeSchema = new Schema<RedeemCode>(
  {
    code: { type: String, required: true, trim: true },
    name: { type: String, required: true },
    planId: { type: String, required: true },
    durationMonths: { type: Number, default: null },
    addons: { type: [String], default: [] },
    perks: { type: [String], default: [] },
    isPartnership: { type: Boolean, default: false, required: true },
    partnershipSource: { type: String, default: null },
    expiryType: { type: String, enum: EXPIRY_TYPES, required: true }, // legacy: 'relative' | 'fixed' (lowercase)
    fixedExp: { type: Boolean, default: false, required: true },
    fixedExpiryDate: { type: Date, default: null },
    validFrom: { type: Date, default: null },
    validUntil: { type: Date, default: null },
    maxUses: { type: Number },
    currentUses: { type: Number, default: 0, required: true },
    disabled: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

RedeemCodeSchema.index({ code: 1 }, { unique: true, name: 'uniq_redeem_code' });
RedeemCodeSchema.index({ disabled: 1 }, { name: 'idx_redeem_disabled' });

export const RedeemCodeModel =
  (models.RedeemCode as Model<RedeemCode>) || model<RedeemCode>('RedeemCode', RedeemCodeSchema);
