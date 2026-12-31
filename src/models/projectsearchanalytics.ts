import { Schema, model, models, type Model, type Types } from 'mongoose';
import {
  ResultCountsSchema,
  SearchFiltersSchema,
  type ResultCounts,
  type SearchFilters,
} from './common';
import { SearchAiMetadataSchema, type SearchAiMetadata } from './iframesearchanalytics';

export const COLLECTION = 'projectsearchanalytics' as const;

export interface ProjectSearchAnalytics {
  _id: Types.ObjectId;
  origin?: string;
  source?: string;
  sourcePath?: string;
  searchView?: string;
  stateCounty?: string | null;
  zipCode?: string | null;
  query?: string | null; // legacy: query | q | searchQuery
  queryNorm?: string | null;
  price?: string | null;
  homeType?: string | null;
  status?: string | null;
  filtersSnapshot?: SearchFilters;
  resultCounts?: ResultCounts;
  ai?: SearchAiMetadata | null;
  dwellMs?: number;
  joinKey?: string | null;
  sessionId?: string | null; // legacy: sessionId | session_id
  visitorId?: string | null; // legacy: visitor_id
  internal?: boolean;
  internalReasons?: string[]; // legacy: internal_reasons
  userIp?: string;
  userAgent?: string;
  userCity?: string | null;
  userState?: string | null;
  userCountry?: string | null;
  userLat?: number | null;
  userLng?: number | null;
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const ProjectSearchAnalyticsSchema = new Schema<ProjectSearchAnalytics>(
  {
    origin: { type: String },
    source: { type: String },
    sourcePath: { type: String },
    searchView: { type: String },
    stateCounty: { type: String, default: null },
    zipCode: { type: String, default: null },
    query: { type: String, default: null },
    queryNorm: { type: String, default: null },
    price: { type: Schema.Types.Mixed, default: null },
    homeType: { type: String, default: null },
    status: { type: String, default: null },
    filtersSnapshot: { type: SearchFiltersSchema },
    resultCounts: { type: ResultCountsSchema },
    ai: { type: SearchAiMetadataSchema, default: null },
    dwellMs: { type: Number },
    joinKey: { type: String, default: null },
    sessionId: { type: String, default: null },
    visitorId: { type: String, default: null },
    internal: { type: Boolean, default: false },
    internalReasons: { type: [String], default: undefined },
    userIp: { type: String },
    userAgent: { type: String },
    userCity: { type: String, default: null },
    userState: { type: String, default: null },
    userCountry: { type: String, default: null },
    userLat: { type: Number, default: null },
    userLng: { type: Number, default: null },
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

ProjectSearchAnalyticsSchema.index({ createdAt: -1 }, { name: 'idx_project_search_created' });
ProjectSearchAnalyticsSchema.index({ stateCounty: 1, createdAt: -1 }, { name: 'idx_project_search_state' });

export const ProjectSearchAnalyticsModel =
  (models.ProjectSearchAnalytics as Model<ProjectSearchAnalytics>) ||
  model<ProjectSearchAnalytics>('ProjectSearchAnalytics', ProjectSearchAnalyticsSchema);
