import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'featured_slots' as const;

export const FeaturedSlotAuditSchema = z.object({
  action: z.string(),
  actor: z.string().optional(),
  at: z.date(),
  note: z.string().optional(),
});

export const FeaturedSlotSchema = z.object({
  _id: ObjectIdSchema,
  type: z.enum(['community', 'plan', 'qmi']),
  projectId: ObjectIdSchema,
  homeDesignId: ObjectIdSchema.optional(),
  homeDesignSlugTitle: z.string().optional(),
  fromDate: z.date(),
  toDate: z.date(),
  counties: z.array(z.string()),
  countyGroups: z.array(z.string()),
  state: z.string().optional(),
  status: z.enum(['active', 'scheduled', 'expired', 'paused', 'draft']),
  slotIndex: z.number(),
  createdBy: z.string().optional(),
  emailSent7Day: z.boolean(),
  expiryAlertKey: z.string().optional(),
  auditLog: z.array(FeaturedSlotAuditSchema),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type FeaturedSlotDoc = z.infer<typeof FeaturedSlotSchema>;

export const FEATURED_SLOTS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { status: 1, toDate: 1 }, options: { name: 'idx_fs_status_to' } },
  { collection: COLLECTION, spec: { projectId: 1 }, options: { name: 'idx_fs_project' } },
];
