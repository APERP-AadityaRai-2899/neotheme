import { Schema, model, models, type Model, type Types } from 'mongoose';
import { FEATURED_SLOT_TYPES, type FeaturedSlotType } from './featured_slots';

export const COLLECTION = 'search_monetization_featured' as const;

export const SEARCH_FEATURED_STATUSES = ['Active', 'Scheduled', 'Expired', 'Paused'] as const;
export type SearchFeaturedStatus = (typeof SEARCH_FEATURED_STATUSES)[number];

export interface SearchMonetizationFeatured {
  _id: Types.ObjectId;
  kind: FeaturedSlotType;
  project: Types.ObjectId;
  projectName?: string;
  homeDesign?: Types.ObjectId | null;
  homeDesignName?: string | null;
  builder?: Types.ObjectId | null;
  builderName?: string;
  builderEmail?: string;
  status: SearchFeaturedStatus;
  startDate: Date;
  endDate: Date;
  counties: string[];
  countyGroup: Types.ObjectId[];
  displayOrder: number;
  expirationEmailAdminSentAt?: Date | null;
  expirationEmailBuilderSentAt?: Date | null;
  createdBy?: string | null;
  updatedBy?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export const SearchMonetizationFeaturedSchema = new Schema<SearchMonetizationFeatured>(
  {
    kind: { type: String, enum: FEATURED_SLOT_TYPES, required: true },
    project: { type: Schema.Types.ObjectId, ref: 'NewProject', required: true },
    projectName: { type: String },
    homeDesign: { type: Schema.Types.ObjectId, ref: 'HomeDesign', default: null },
    homeDesignName: { type: String, default: null },
    builder: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    builderName: { type: String },
    builderEmail: { type: String, trim: true, lowercase: true },
    status: { type: String, enum: SEARCH_FEATURED_STATUSES, default: 'Active', required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    counties: { type: [String], default: [] },
    countyGroup: [{ type: Schema.Types.ObjectId, ref: 'Area' }],
    displayOrder: { type: Number, default: 0, required: true },
    expirationEmailAdminSentAt: { type: Date, default: null },
    expirationEmailBuilderSentAt: { type: Date, default: null },
    createdBy: { type: String, default: null },
    updatedBy: { type: String, default: null },
  },
  { timestamps: true, collection: COLLECTION },
);

SearchMonetizationFeaturedSchema.index({ status: 1, endDate: 1 }, { name: 'idx_smf_status_end' });
SearchMonetizationFeaturedSchema.index({ project: 1 }, { name: 'idx_smf_project' });

export const SearchMonetizationFeaturedModel =
  (models.SearchMonetizationFeatured as Model<SearchMonetizationFeatured>) ||
  model<SearchMonetizationFeatured>('SearchMonetizationFeatured', SearchMonetizationFeaturedSchema);
