import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'iframepromocodes' as const;

export interface IframePromoCode {
  _id: Types.ObjectId;
  code: string;
  description?: string;
  duration_days: number;
  is_single_use: boolean;
  max_uses?: number | null;
  use_count: number;
  redeemed_by: Types.ObjectId[];
  redeemed_at?: Date | null;
  expires_at?: Date | null;
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const IframePromoCodeSchema = new Schema<IframePromoCode>(
  {
    code: { type: String, required: true, trim: true },
    description: { type: String },
    duration_days: { type: Number, required: true },
    is_single_use: { type: Boolean, default: false, required: true },
    max_uses: { type: Number, default: null },
    use_count: { type: Number, default: 0, required: true },
    redeemed_by: { type: [Schema.Types.ObjectId], ref: 'User', default: [] },
    redeemed_at: { type: Date, default: null },
    expires_at: { type: Date, default: null },
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

IframePromoCodeSchema.index({ code: 1 }, { unique: true, name: 'uniq_ifpc_code' });
IframePromoCodeSchema.index({ digitalDelete: 1 }, { name: 'idx_ifpc_deleted' });

export const IframePromoCodeModel =
  (models.IframePromoCode as Model<IframePromoCode>) ||
  model<IframePromoCode>('IframePromoCode', IframePromoCodeSchema);
