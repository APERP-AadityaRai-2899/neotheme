import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'project_delete_audit' as const;

export const PROJECT_DELETE_MODES = ['Purge'] as const;
export type ProjectDeleteMode = (typeof PROJECT_DELETE_MODES)[number];

export interface ProjectDeleteAudit {
  _id: Types.ObjectId;
  at: Date;
  actor?: string | null;
  project: Types.ObjectId;
  slugTitle?: string | null;
  title?: string | null;
  mode: ProjectDeleteMode;
  deleted: {
    project: number;
    searchProjectInfos: number;
    pdpInventoryCatalog: number;
    searchProjectsCatalog: number;
    searchListingsCatalog: number;
    s3Objects: number;
  };
  s3: {
    referenced: number;
    failed: number;
    keptShared: number;
    keptProtected: number;
    skippedBucket: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

export const ProjectDeleteAuditSchema = new Schema<ProjectDeleteAudit>(
  {
    at: { type: Date, required: true },
    actor: { type: String, default: null },
    project: { type: Schema.Types.ObjectId, ref: 'NewProject', required: true },
    slugTitle: { type: String, default: null },
    title: { type: String, default: null },
    mode: { type: String, enum: PROJECT_DELETE_MODES, default: 'Purge', required: true },
    deleted: {
      project: { type: Number, required: true },
      searchProjectInfos: { type: Number, required: true },
      pdpInventoryCatalog: { type: Number, required: true },
      searchProjectsCatalog: { type: Number, required: true },
      searchListingsCatalog: { type: Number, required: true },
      s3Objects: { type: Number, required: true },
    },
    s3: {
      referenced: { type: Number, required: true },
      failed: { type: Number, required: true },
      keptShared: { type: Number, required: true },
      keptProtected: { type: Number, required: true },
      skippedBucket: { type: Number, required: true },
    },
  },
  { timestamps: true, collection: COLLECTION },
);

ProjectDeleteAuditSchema.index({ project: 1 }, { name: 'idx_pda_project' });
ProjectDeleteAuditSchema.index({ at: -1 }, { name: 'idx_pda_at' });

export const ProjectDeleteAuditModel =
  (models.ProjectDeleteAudit as Model<ProjectDeleteAudit>) ||
  model<ProjectDeleteAudit>('ProjectDeleteAudit', ProjectDeleteAuditSchema);
