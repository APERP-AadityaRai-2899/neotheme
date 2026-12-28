import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'iframelanguagepreferences' as const;

export const IframeLanguagePreferenceSchema = z.object({
  _id: ObjectIdSchema,
  agent_id: ObjectIdSchema,
  auto_detect: z.boolean(),
  language: z.string(),
  updatedAt: z.date(),
});

export type IframeLanguagePreferenceDoc = z.infer<typeof IframeLanguagePreferenceSchema>;

export const IFRAMELANGUAGEPREFERENCES_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { agent_id: 1 }, options: { unique: true, name: 'uniq_iflp_agent' } },
];
