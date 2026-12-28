import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'outbox_events' as const;

export const OutboxEventSchema = z.object({
  _id: ObjectIdSchema,
  aggregateType: z.enum([
    'newprojects',
    'home_designs',
    'cities',
    'seodatageolocations',
    'seocategorylocalitycities',
    'areas',
    'ad_placements',
    'featured_slots',
    'search_monetization_ads',
    'search_monetization_featured',
    'carousellogos',
    'youtubelogos',
    'users',
  ]),
  aggregateId: ObjectIdSchema,
  eventType: z.enum(['upsert', 'delete', 'reindex_all']),
  payload: z.record(z.string(), z.unknown()).optional(),
  status: z.enum(['pending', 'enqueued', 'processed', 'failed']),
  attempts: z.number(),
  lastError: z.string().nullable().optional(),
  createdAt: z.date(),
  enqueuedAt: z.date().nullable().optional(),
  processedAt: z.date().nullable().optional(),
});

export type OutboxEventDoc = z.infer<typeof OutboxEventSchema>;

export const OUTBOX_EVENTS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { status: 1, createdAt: 1 }, options: { name: 'idx_outbox_status_created' } },
  {
    collection: COLLECTION,
    spec: { processedAt: 1 },
    options: { expireAfterSeconds: 2592000, name: 'ttl_outbox_processed_30d' },
  },
];
