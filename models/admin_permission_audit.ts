import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'admin_permission_audit' as const;

export const AdminAccessLevelSchema = z.enum(['off', 'read', 'write']);

export const AdminAccessChangeSchema = z.object({
  menuKey: z.string(),
  from: AdminAccessLevelSchema,
  to: AdminAccessLevelSchema,
});

const BaseAuditFields = {
  _id: ObjectIdSchema,
  at: z.date(),
  actorEmail: z.string().email(),
  actorUserId: z.union([ObjectIdSchema, z.string()]).nullable(),
  targetUserId: z.union([ObjectIdSchema, z.string()]).nullable(),
  targetEmail: z.string().email(),
  applied: z.boolean(),
};

export const AdminPermissionAuditSchema = z.discriminatedUnion('type', [
  z.object({
    ...BaseAuditFields,
    type: z.literal('admin_menu_access_changed'),
    before: z.record(z.string(), AdminAccessLevelSchema),
    after: z.record(z.string(), AdminAccessLevelSchema),
    changes: z.array(AdminAccessChangeSchema),
  }),
  z.object({
    ...BaseAuditFields,
    type: z.literal('admin_account_created'),
  }),
  z.object({
    ...BaseAuditFields,
    type: z.literal('admin_account_active_changed'),
    active: z.boolean().optional(),
  }),
  z.object({
    ...BaseAuditFields,
    type: z.literal('admin_account_password_changed'),
  }),
]);

export type AdminPermissionAuditDoc = z.infer<typeof AdminPermissionAuditSchema>;

export const ADMIN_PERMISSION_AUDIT_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { targetUserId: 1, at: -1 }, options: { name: 'idx_apa_target_at' } },
  { collection: COLLECTION, spec: { actorEmail: 1, at: -1 }, options: { name: 'idx_apa_actor_at' } },
];
