import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'agentEmbedVisitors' as const;

export const AgentEmbedVisitorSchema = z.object({
  _id: ObjectIdSchema,
  legacyId: z.string().optional(), // in old DB it was id
  crmLeadId: z.string().optional(),
  agentId: z.union([ObjectIdSchema, z.string()]),
  surfaceType: z.string(),
  landingSlug: z.string().optional(),
  email: z.string(),
  phone: z.string().optional(),
  emailVerifiedAt: z.date().optional(),
  savedSearches: z.array(z.unknown()),
  savedListingIds: z.array(z.string()),
  feedback: z.array(z.unknown()),
  firstSeenAt: z.date(),
  lastSeenAt: z.date(),
  lastSessionAt: z.date()
});

export type AgentEmbedVisitorDoc = z.infer<typeof AgentEmbedVisitorSchema>;

export const AGENT_EMBED_VISITORS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { id: 1 }, options: { unique: true, sparse: true, name: 'uniq_embed_visitor_id' } },
  { collection: COLLECTION, spec: { agentId: 1, email: 1 }, options: { name: 'idx_embed_visitor' } },
  { collection: COLLECTION, spec: { lastSeenAt: -1 }, options: { name: 'idx_embed_last_seen' } },
];
