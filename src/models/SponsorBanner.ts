/** *****************************************************************************
 * SponsorBanner Model
 * (Manages sponsored advertising banners, positions, tracking clicks, and target URLs)
 ******************************************************************************/

import { Schema, model, Types } from 'mongoose';

export interface ISponsorBanner {
  user: Types.ObjectId;
  title: string;
  type: 'full' | 'small';
  order: number;
  count: number;
  description: string;
  link: string;
  logoUrl: string;
  adminType?: 1 | 2 | 3 | 4 | 5 | null; // 1=>Admin 2=>Builder, 3=>Agent, 4=>Project Manager, 5=>Lennar Agent
  digitalDelete: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const SponsorBannerSchema = new Schema<ISponsorBanner>({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, default: '', trim: true },
  type: { type: String, enum: ['full', 'small'], default: 'full' },
  order: { type: Number, default: 0 },
  count: { type: Number, default: 0 },
  description: { type: String, default: '', trim: true },
  link: { type: String, required: true, trim: true },
  logoUrl: { type: String, required: true, trim: true },
  adminType: { type: Number, enum: [1, 2, 3, 4, 5, null], default: null }, // 1=>Admin 2=>Builder, 3=>Agent, 4=>Project Manager, 5=>Lennar Agent
  digitalDelete: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
SponsorBannerSchema.index({ type: 1, order: 1 });
SponsorBannerSchema.index({ user: 1, digitalDelete: 1 });
SponsorBannerSchema.index({ digitalDelete: 1, createdAt: -1 });

export default model<ISponsorBanner>('SponsorBanner', SponsorBannerSchema);
