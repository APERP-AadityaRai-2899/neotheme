/** *****************************************************************************
 * ProjectUpdateDetail Model
 * (Tracks project construction updates, unit availability changes, and pricing history)
 ******************************************************************************/

import { Schema, model, Types } from 'mongoose';

export interface IProjectUpdateType {
  oldPrice: number;
  newPrice: number;
  type: string;
  name: string;
  link: string;
}

export interface IProjectUpdateDetail {
  projectId: Types.ObjectId;
  link: string;
  title: string;
  img: string;
  location: string;
  homedesign: IProjectUpdateType[];
  building: IProjectUpdateType[];
  residence: IProjectUpdateType[];
  availablityChanged: IProjectUpdateType[];
  isHomeDesignUploaded: boolean;
  isCollectionUploaded: boolean;
  isAgentDetailUpdated: boolean;
  digitalDelete: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const ProjectUpdateTypeSchema = new Schema<IProjectUpdateType>({
  oldPrice: { type: Number, default: -1 },
  newPrice: { type: Number, default: -1 },
  type: { type: String, default: '', trim: true },
  name: { type: String, default: '', trim: true },
  link: { type: String, default: '', trim: true }
}, { _id: false });

const ProjectUpdateDetailSchema = new Schema<IProjectUpdateDetail>({
  projectId: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
  link: { type: String, default: '', trim: true },
  title: { type: String, default: '', trim: true },
  img: { type: String, default: '', trim: true },
  location: { type: String, default: '', trim: true },
  homedesign: { type: [ProjectUpdateTypeSchema], default: [] },
  building: { type: [ProjectUpdateTypeSchema], default: [] },
  residence: { type: [ProjectUpdateTypeSchema], default: [] },
  availablityChanged: { type: [ProjectUpdateTypeSchema], default: [] },
  isHomeDesignUploaded: { type: Boolean, default: false },
  isCollectionUploaded: { type: Boolean, default: false },
  isAgentDetailUpdated: { type: Boolean, default: false },
  digitalDelete: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
ProjectUpdateDetailSchema.index({ projectId: 1, createdAt: -1 });
ProjectUpdateDetailSchema.index({ digitalDelete: 1, createdAt: -1 });

export default model<IProjectUpdateDetail>('ProjectUpdateDetail', ProjectUpdateDetailSchema);
