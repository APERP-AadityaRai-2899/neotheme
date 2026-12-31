import { Schema, model, models, type Model, type Types } from 'mongoose';
import { SearchFiltersSchema, type SearchFilters } from './common';

export const COLLECTION = 'savedsearches' as const;

export interface SavedSearch {
  _id: Types.ObjectId;
  legacyId?: string;
  user: Types.ObjectId;
  agent?: Types.ObjectId | null;
  sourceType?: string;
  name: string;
  filters: SearchFilters;
  url: string;
  notify: boolean;
  openCount: number;
  firstOpenedAt?: Date;
  lastOpenedAt?: Date;
  schemaVersion: number;
  createdAt: Date;
  updatedAt: Date;
}

export const SavedSearchSchema = new Schema<SavedSearch>(
  {
    legacyId: { type: String }, // legacy: id
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true }, // legacy: userId
    agent: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    sourceType: { type: String },
    name: { type: String, required: true },
    filters: { type: SearchFiltersSchema, default: () => ({}) },
    url: { type: String, required: true },
    notify: { type: Boolean, default: false },
    openCount: { type: Number, default: 0 },
    firstOpenedAt: { type: Date },
    lastOpenedAt: { type: Date },
    schemaVersion: { type: Number, default: 1 },
  },
  { timestamps: true, collection: COLLECTION },
);

SavedSearchSchema.index({ legacyId: 1 }, { unique: true, sparse: true, name: 'uniq_saved_legacy_id' });
SavedSearchSchema.index({ user: 1, updatedAt: -1 }, { name: 'idx_saved_user' });
SavedSearchSchema.index({ agent: 1, updatedAt: -1 }, { name: 'idx_saved_agent' });

export const SavedSearchModel = (models.SavedSearch as Model<SavedSearch>) || model<SavedSearch>('SavedSearch', SavedSearchSchema);
