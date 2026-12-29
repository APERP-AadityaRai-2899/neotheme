import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'analytics_ai_log' as const;

export const AnalyticsAiToolRunSchema = z.object({
  name: z.string(),
  ok: z.boolean(),
  ms: z.number(),
});

export const AnalyticsAiLogSchema = z.object({
  _id: ObjectIdSchema,
  id: z.string(),
  createdAt: z.union([z.date(), z.string()]),
  userId: z.union([ObjectIdSchema, z.string()]),
  email: z.string(),
  role: z.string(),
  question: z.string(),
  filters: z.record(z.string(), z.unknown()),
  tools: z.array(AnalyticsAiToolRunSchema),
  model: z.string(),
  inputTokens: z.number(),
  outputTokens: z.number(),
  latencyMs: z.number(),
  cacheHit: z.boolean(),
  vote: z.enum(['up', 'down']).nullable(),
  votedAt: z.union([z.date(), z.string()]).optional(),
});

export type AnalyticsAiLogDoc = z.infer<typeof AnalyticsAiLogSchema>;

export const ANALYTICS_AI_LOG_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { id: 1, userId: 1 }, options: { name: 'idx_aal_id_user' } },
  { collection: COLLECTION, spec: { createdAt: -1 }, options: { name: 'idx_aal_created' } },
];
