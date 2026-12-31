import { Schema, model, models, type Model, type Types } from 'mongoose';
import {
  ResultCountsSchema,
  SearchFiltersSchema,
  type ResultCounts,
  type SearchFilters,
} from './common';

export const COLLECTION = 'analytics_events' as const;

// legacy: dot/snake strings (e.g. 'community.dwell', 'contact.email_sent', 'contact.phone_click',
// 'contact.whatsapp_click', 'floorplan.interact', 'home_design.click', 'page.engaged',
// 'page.scroll', 'page.view', 'promotion_click', 'search.executed', 'search.result_click',
// 'share.click', 'site.page_view') -> PascalCase
export const ANALYTICS_EVENT_TYPES = [
  'ProjectView',
  'ProjectDwell',
  'SearchSubmit',
  'SearchExecuted',
  'SearchAiParse',
  'SearchResultClick',
  'OutboundClick',
  'LeadSubmit',
  'IframeView',
  'IframeDwell',
  'IframeSearch',
  'CommunityDwell',
  'ContactEmailSent',
  'ContactPhoneClick',
  'ContactWhatsappClick',
  'FloorplanInteract',
  'FloorplanElevation',
  'FloorplanInteractiveSession',
  'FloorplanFurniturePlanner',
  'FloorplanOptionToggle',
  'FloorplanSession',
  'FloorplanZoom',
  'HomeDesignClick',
  'PageEngaged',
  'PageScroll',
  'PageView',
  'PromotionClick',
  'ShareClick',
  'SitePageView',
  'BuilderWebsiteClick',
  'GalleryOpen',
  'LinkClick',
] as const;
export type AnalyticsEventType = (typeof ANALYTICS_EVENT_TYPES)[number];

// legacy: lowercase ('web', 'iframe', 'landing', 'admin', 'api', 'platform') -> PascalCase
export const ANALYTICS_EVENT_SOURCES = [
  'Web',
  'Iframe',
  'Landing',
  'AgentLanding',
  'Admin',
  'Api',
  'Platform',
] as const;
export type AnalyticsEventSource = (typeof ANALYTICS_EVENT_SOURCES)[number];

export interface AnalyticsEventProperties {
  attribution?: string;
  share_method?: string | null;
  filters?: SearchFilters;
  search_view?: string;
  q?: string | null;
  home_type?: string | null;
  zip_code?: string | null;
  state_county?: string;
  result_counts?: ResultCounts;
  dwell_ms?: number;
  target_url?: string;
}

export interface AnalyticsEventAttribution {
  agent?: Types.ObjectId;
  brokerage?: Types.ObjectId;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  referrer?: string;
  landing_path?: string;
  channel?: string;
  first_seen?: number;
}

export interface AnalyticsEventGeo {
  countryCode?: string;
  countryName?: string;
  flag?: string;
  city?: string;
  region?: string;
  state?: string;
  lat?: number;
  lng?: number;
}

export interface AnalyticsEventDevice {
  os?: string;
  browser?: string;
  isMobile?: boolean;
  deviceType?: string;
}

export interface AnalyticsEvent {
  _id: Types.ObjectId;
  event_type: AnalyticsEventType;
  source: AnalyticsEventSource;
  session_id: string;
  visitor_id?: string;
  search_id?: string;
  agent?: Types.ObjectId | null;
  view_id?: string;
  view_identity?: string;
  project?: Types.ObjectId;
  project_ref?: string;
  properties?: AnalyticsEventProperties;
  filters?: SearchFilters;
  result_counts?: ResultCounts;
  dwell_ms?: number;
  attribution?: AnalyticsEventAttribution;
  geo?: AnalyticsEventGeo;
  country_code?: string;
  state?: string | null;
  county?: string;
  ip_hash?: string | null;
  device?: AnalyticsEventDevice;
  user_agent?: string;
  internal: boolean;
  internal_reasons?: string[];
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const AnalyticsEventPropertiesSchema = new Schema<AnalyticsEventProperties>(
  {
    attribution: { type: String },
    share_method: { type: String, default: null },
    filters: { type: SearchFiltersSchema },
    search_view: { type: String },
    q: { type: String, default: null },
    home_type: { type: String, default: null },
    zip_code: { type: String, default: null },
    state_county: { type: String },
    result_counts: { type: ResultCountsSchema },
    dwell_ms: { type: Number },
    target_url: { type: String },
  },
  { _id: false },
);

const AnalyticsEventAttributionSchema = new Schema<AnalyticsEventAttribution>(
  {
    agent: { type: Schema.Types.ObjectId, ref: 'User' },
    brokerage: { type: Schema.Types.ObjectId, ref: 'Brokerage' },
    utm_source: { type: String },
    utm_medium: { type: String },
    utm_campaign: { type: String },
    referrer: { type: String },
    landing_path: { type: String },
    channel: { type: String },
    first_seen: { type: Number },
  },
  { _id: false },
);

const AnalyticsEventGeoSchema = new Schema<AnalyticsEventGeo>(
  {
    countryCode: { type: String },
    countryName: { type: String },
    flag: { type: String },
    city: { type: String },
    region: { type: String },
    state: { type: String },
    lat: { type: Number },
    lng: { type: Number },
  },
  { _id: false },
);

const AnalyticsEventDeviceSchema = new Schema<AnalyticsEventDevice>(
  {
    os: { type: String },
    browser: { type: String },
    isMobile: { type: Boolean },
    deviceType: { type: String },
  },
  { _id: false },
);

export const AnalyticsEventSchema = new Schema<AnalyticsEvent>(
  {
    event_type: { type: String, enum: ANALYTICS_EVENT_TYPES, required: true },
    source: { type: String, enum: ANALYTICS_EVENT_SOURCES, required: true },
    session_id: { type: String, required: true },
    visitor_id: { type: String },
    search_id: { type: String },
    agent: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    view_id: { type: String },
    view_identity: { type: String },
    project: { type: Schema.Types.ObjectId, ref: 'NewProject' },
    project_ref: { type: String },
    properties: { type: AnalyticsEventPropertiesSchema },
    filters: { type: SearchFiltersSchema },
    result_counts: { type: ResultCountsSchema },
    dwell_ms: { type: Number },
    attribution: { type: AnalyticsEventAttributionSchema },
    geo: { type: AnalyticsEventGeoSchema },
    country_code: { type: String },
    state: { type: String, default: null },
    county: { type: String },
    ip_hash: { type: String, default: null },
    device: { type: AnalyticsEventDeviceSchema },
    user_agent: { type: String },
    internal: { type: Boolean, default: false, required: true },
    internal_reasons: { type: [String] },
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

AnalyticsEventSchema.index({ createdAt: -1 }, { name: 'idx_ae_created' });
AnalyticsEventSchema.index({ event_type: 1, createdAt: -1 }, { name: 'idx_ae_type_created' });
AnalyticsEventSchema.index(
  { project: 1, event_type: 1, createdAt: -1 },
  { name: 'idx_ae_project_type_created' },
);
AnalyticsEventSchema.index(
  { 'attribution.agent': 1, createdAt: -1 },
  { name: 'idx_ae_agent_created' },
);

export const AnalyticsEventModel =
  (models.AnalyticsEvent as Model<AnalyticsEvent>) ||
  model<AnalyticsEvent>('AnalyticsEvent', AnalyticsEventSchema);
