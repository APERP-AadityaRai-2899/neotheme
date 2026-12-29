import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'buildertemplates' as const;

export const BuilderTemplateSchema = z.object({
  _id: ObjectIdSchema,
  name: z.string(),
  userName: z.string(),
  companyName: z.string().optional(),
  website: z.string().optional(),
  phoneNumber: z.string().optional(),
  projectManagerId: ObjectIdSchema.optional(),
  builder: ObjectIdSchema.nullable().optional(),
  branded: z.boolean().default(true),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().optional(),
  zipCode: z.string().optional(),
  colors: z.record(z.string(), z.string()).optional(),
  logo: z.string().optional(),
  banner: z.string().optional(),
  backgroundImageId: z.string().optional(),
  premiumLayoutId: z.string().optional(),
  spokenLanguage: z.array(z.string()),
  defaultAreaSlug: z.string().optional(),
  defaultAreaLabel: z.string().optional(),
  defaultAreaState: z.string().optional(),
  visibleProjectIds: z.array(ObjectIdSchema),
  digitalDeleted: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type BuilderTemplateDoc = z.infer<typeof BuilderTemplateSchema>;

export const BUILDERTEMPLATES_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { userName: 1 }, options: { name: 'idx_bt_username' } },
  { collection: COLLECTION, spec: { defaultAreaSlug: 1 }, options: { name: 'idx_bt_area_slug' } },
];
