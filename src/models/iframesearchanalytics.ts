import { Schema, model, models, type Model, type Types } from 'mongoose';
import {
  ResultCountsSchema,
  SearchFiltersSchema,
  type ResultCounts,
  type SearchFilters,
} from './common';

export const COLLECTION = 'iframesearchanalytics' as const;

export interface SearchAiMetadata {
  query?: string;
  source?: string;
  decision?: string;
  catalogMatch?: string;
  joinKey?: string;
  parseId?: string;
  parseOk?: boolean;
}

export interface IframeSearchAnalytics {
  _id: Types.ObjectId;
  agent: Types.ObjectId | string; // legacy: agent | agentId
  domain?: string;
  origin?: string;
  source?: string;
  sourcePath?: string;
  searchView?: string;
  state?: string | null;
  stateCounty?: string | null;
  county?: string | null;
  address?: string;
  zipCode?: string | null;
  query?: string | null; // legacy: query | q | searchQuery
  queryNorm?: string | null;
  price?: string | null;
  priceMin?: string; // legacy: priceMin | price_min
  priceMax?: string; // legacy: priceMax | price_max
  noOfBed?: string;
  noOfBath?: string;
  propertyType?: string | null; // legacy: propertyType | property_type
  homeType?: string | null;
  builderName?: string;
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
  userBrowser?: string;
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

export const SearchAiMetadataSchema = new Schema<SearchAiMetadata>(
  {
    query: { type: String },
    source: { type: String },
    decision: { type: String },
    catalogMatch: { type: String },
    joinKey: { type: String },
    parseId: { type: String },
    parseOk: { type: Boolean },
  },
  { _id: false },
);

export const IframeSearchAnalyticsSchema = new Schema<IframeSearchAnalytics>(
  {
    agent: { type: Schema.Types.Mixed, ref: 'User', required: true },
    domain: { type: String },
    origin: { type: String },
    source: { type: String },
    sourcePath: { type: String },
    searchView: { type: String },
    state: { type: String, default: null },
    stateCounty: { type: String, default: null },
    county: { type: String, default: null },
    address: { type: String },
    zipCode: { type: String, default: null },
    query: { type: String, default: null },
    queryNorm: { type: String, default: null },
    price: { type: Schema.Types.Mixed, default: null },
    priceMin: { type: String },
    priceMax: { type: String },
    noOfBed: { type: String },
    noOfBath: { type: String },
    propertyType: { type: String, default: null },
    homeType: { type: String, default: null },
    builderName: { type: String },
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
    userBrowser: { type: String },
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

IframeSearchAnalyticsSchema.index({ agent: 1, createdAt: -1 }, { name: 'idx_iframe_search_agent' });
IframeSearchAnalyticsSchema.index({ createdAt: -1 }, { name: 'idx_iframe_search_created' });

export const IframeSearchAnalyticsModel =
  (models.IframeSearchAnalytics as Model<IframeSearchAnalytics>) ||
  model<IframeSearchAnalytics>('IframeSearchAnalytics', IframeSearchAnalyticsSchema);
