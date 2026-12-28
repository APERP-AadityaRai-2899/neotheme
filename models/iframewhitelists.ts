import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'iframewhitelists' as const;

export const IframeWhitelistSchema = z.object({
  _id: ObjectIdSchema,
  agent_id: ObjectIdSchema,
  domain: z.string(),
  isDeleted: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type IframeWhitelistDoc = z.infer<typeof IframeWhitelistSchema>;

export const IFRAMEWHITELISTS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { domain: 1 }, options: { name: 'idx_ifw_domain' } },
  { collection: COLLECTION, spec: { agent_id: 1, isDeleted: 1 }, options: { name: 'idx_ifw_agent' } },
];
