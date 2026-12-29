import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'agentplanentitlementoverrides' as const;

export const AgentPlanEntitlementOverrideSchema = z.object({
  _id: ObjectIdSchema,
  key: z.string(),
  overrides: z.record(z.string(), z.unknown()),
  platformVisibility: z.record(z.string(), z.unknown()).optional(),
  planCatalog: z.record(z.string(), z.unknown()).optional(),
  digitalDelete: z.boolean(),
  created_at: z.date(),
  updated_at: z.date(),
});

export type AgentPlanEntitlementOverrideDoc = z.infer<typeof AgentPlanEntitlementOverrideSchema>;

export const AGENTPLANENTITLEMENTOVERRIDES_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { key: 1 }, options: { unique: true, name: 'uniq_entitlement_key' } },
];
