import { Schema, model, models, type Model, type Types } from 'mongoose';
import { ADMIN_ACCESS_LEVELS, type AdminAccessLevel } from './users';

export const COLLECTION = 'admin_permission_audit' as const;

export const ADMIN_PERMISSION_AUDIT_TYPES = [
  'AdminMenuAccessChanged',
  'AdminAccountCreated',
  'AdminAccountActiveChanged',
  'AdminAccountPasswordChanged',
] as const;
export type AdminPermissionAuditType = (typeof ADMIN_PERMISSION_AUDIT_TYPES)[number];

export interface AdminAccessChange {
  menuKey: string;
  from: AdminAccessLevel;
  to: AdminAccessLevel;
}

export interface AdminPermissionAudit {
  _id: Types.ObjectId;
  at: Date;
  actorEmail: string;
  actorUser?: Types.ObjectId | null;
  targetUser?: Types.ObjectId | null;
  targetEmail: string;
  applied: boolean;
  type: AdminPermissionAuditType;
  before?: Map<string, AdminAccessLevel>;
  after?: Map<string, AdminAccessLevel>;
  changes?: AdminAccessChange[];
  active?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const AdminAccessChangeSchema = new Schema<AdminAccessChange>(
  {
    menuKey: { type: String, required: true },
    from: { type: String, enum: ADMIN_ACCESS_LEVELS, required: true },
    to: { type: String, enum: ADMIN_ACCESS_LEVELS, required: true },
  },
  { _id: false },
);

export const AdminPermissionAuditSchema = new Schema<AdminPermissionAudit>(
  {
    at: { type: Date, required: true },
    actorEmail: { type: String, required: true, trim: true, lowercase: true },
    actorUser: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    targetUser: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    targetEmail: { type: String, required: true, trim: true, lowercase: true },
    applied: { type: Boolean, default: true, required: true },
    type: { type: String, enum: ADMIN_PERMISSION_AUDIT_TYPES, required: true },
    before: { type: Map, of: { type: String, enum: ADMIN_ACCESS_LEVELS } },
    after: { type: Map, of: { type: String, enum: ADMIN_ACCESS_LEVELS } },
    changes: { type: [AdminAccessChangeSchema] },
    active: { type: Boolean },
  },
  { timestamps: true, collection: COLLECTION },
);

AdminPermissionAuditSchema.index({ targetUser: 1, at: -1 }, { name: 'idx_apa_target_at' });
AdminPermissionAuditSchema.index({ actorEmail: 1, at: -1 }, { name: 'idx_apa_actor_at' });

export const AdminPermissionAuditModel =
  (models.AdminPermissionAudit as Model<AdminPermissionAudit>) ||
  model<AdminPermissionAudit>('AdminPermissionAudit', AdminPermissionAuditSchema);
