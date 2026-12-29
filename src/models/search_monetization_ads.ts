import { Schema, model, models, type Model, type Types } from 'mongoose';
import { AD_PLACEMENT_STATUSES, type AdPlacementStatus } from './ad_placements';

export const COLLECTION = 'search_monetization_ads' as const;

export interface SearchMonetizationAd {
  _id: Types.ObjectId;
  title: string;
  creativeUrl: string;
  clickUrl: string;
  label?: string;
  target?: string;
  status: AdPlacementStatus;
  startDate: Date;
  endDate: Date;
  displayOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

export const SearchMonetizationAdSchema = new Schema<SearchMonetizationAd>(
  {
    title: { type: String, required: true },
    creativeUrl: { type: String, required: true },
    clickUrl: { type: String, required: true },
    label: { type: String },
    target: { type: String },
    status: { type: String, enum: AD_PLACEMENT_STATUSES, default: 'Draft', required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    displayOrder: { type: Number, default: 0, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

SearchMonetizationAdSchema.index(
  { status: 1, endDate: 1, displayOrder: 1 },
  { name: 'idx_sma_status_end' },
);

export const SearchMonetizationAdModel =
  (models.SearchMonetizationAd as Model<SearchMonetizationAd>) ||
  model<SearchMonetizationAd>('SearchMonetizationAd', SearchMonetizationAdSchema);
