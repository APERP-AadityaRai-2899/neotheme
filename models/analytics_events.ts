import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'analytics_events' as const;

export const AnalyticsEventSchema = z.object({
  _id: ObjectIdSchema,
  event_type: z.enum([
    'project_view',
    'project_dwell',
    'search_submit',
    'search.executed',
    'search_ai_parse',
    'outbound_click',
    'lead_submit',
    'iframe_view',
    'iframe_dwell',
    'iframe_search',
  ]),

  source: z.enum(['web', 'iframe', 'landing', 'admin', 'api', 'platform']),
  session_id: z.string(),
  visitor_id: z.string().optional(),
  agent_id: ObjectIdSchema.nullable().optional(),
  view_id: z.string().optional(),
  view_identity: z.string().optional(),
  project_id: ObjectIdSchema.optional(),
  project_ref: z.string().optional(),
  properties: z.record(z.string(), z.unknown()).optional(),
  filters: z.record(z.string(), z.unknown()).optional(),
  result_counts: z.object({ nc: z.number().optional(), qmi: z.number().optional() }).optional(),
  dwell_ms: z.number().optional(),
  attribution: z.object({
    agent_id: ObjectIdSchema.optional(),
    brokerage_id: ObjectIdSchema.optional(),
    utm_source: z.string().optional(),
    utm_medium: z.string().optional(),
    utm_campaign: z.string().optional(),
    referrer: z.string().optional(),
  }).optional(),
  geo: z.object({ city: z.string().optional(), state: z.string().optional(), lat: z.number().optional(), lng: z.number().optional() }).optional(),
  country_code: z.string().optional(),
  state: z.string().optional(),
  county: z.string().optional(),
  ip_hash: z.string().nullable().optional(),
  device: z.string().optional(),
  user_agent: z.string().optional(),
  internal: z.boolean().default(false),
  internal_reasons: z.array(z.string()).optional(),
  digital_delete: z.boolean().default(false),
  created_at: z.date(),
});

export type AnalyticsEventDoc = z.infer<typeof AnalyticsEventSchema>;

export const ANALYTICS_EVENTS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { created_at: -1 }, options: { name: 'idx_ae_created' } },
  { collection: COLLECTION, spec: { event_type: 1, created_at: -1 }, options: { name: 'idx_ae_type_created' } },
  { collection: COLLECTION, spec: { project_id: 1, event_type: 1, created_at: -1 }, options: { name: 'idx_ae_project_type_created' } },
  { collection: COLLECTION, spec: { 'attribution.agent_id': 1, created_at: -1 }, options: { name: 'idx_ae_agent_created' } },
];
