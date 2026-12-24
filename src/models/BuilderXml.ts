/** *****************************************************************************
 * BuilderXml Model
 * (Manages automated XML data ingestion feeds for builder projects, plans, and spec units)
 ******************************************************************************/

import { Schema, model, Types } from 'mongoose';

export interface IBuilderXmlUnit {
  name: string;
  specType: string;
  specBeds: string;
  specBath: string;
  underConstruction: boolean;
  quickMoveIn: boolean;
  specPrice: number;
  info: string;
  unitFound: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IBuilderXmlHomeDesign {
  name: string;
  pnum: string;
  hdPlanAvailable?: number;
  hdBasePrice: number;
  hdBaseSqft: number;
  hdBaths: number;
  hdBeds: number;
  hdGarage: number;
  units: IBuilderXmlUnit[];
  hdFound: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IBuilderXmlProject {
  name: string;
  collectionName: string;
  homedesign: IBuilderXmlHomeDesign[];
  projectFound: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IBuilderXml {
  builderName: string;
  builderId?: Types.ObjectId | null;
  date?: Date | null;
  status: boolean;
  project: IBuilderXmlProject[];
  xmlLink: string;
  digitalDelete: boolean;
  state: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const BuilderXmlUnitSchema = new Schema<IBuilderXmlUnit>({
  name: { type: String, default: '', trim: true },
  specType: { type: String, default: '', trim: true },
  specBeds: { type: String, default: '', trim: true },
  specBath: { type: String, default: '', trim: true },
  underConstruction: { type: Boolean, default: false },
  quickMoveIn: { type: Boolean, default: false },
  specPrice: { type: Number, default: 0 },
  info: { type: String, default: '', trim: true },
  unitFound: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { _id: false });

const BuilderXmlHomeDesignSchema = new Schema<IBuilderXmlHomeDesign>({
  name: { type: String, default: '', trim: true },
  pnum: { type: String, default: '', trim: true },
  hdPlanAvailable: { type: Number, default: 0 },
  hdBasePrice: { type: Number, default: 0 },
  hdBaseSqft: { type: Number, default: 0 },
  hdBaths: { type: Number, default: 0 },
  hdBeds: { type: Number, default: 0 },
  hdGarage: { type: Number, default: 0 },
  units: { type: [BuilderXmlUnitSchema], default: [] },
  hdFound: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { _id: false });

const BuilderXmlProjectSchema = new Schema<IBuilderXmlProject>({
  name: { type: String, default: '', trim: true },
  collectionName: { type: String, default: '', trim: true },
  homedesign: { type: [BuilderXmlHomeDesignSchema], default: [] },
  projectFound: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { _id: false });

const BuilderXmlSchema = new Schema<IBuilderXml>({
  builderName: { type: String, default: '', trim: true },
  builderId: { type: Schema.Types.ObjectId, ref: 'User', default: null },
  date: { type: Date, default: null },
  status: { type: Boolean, default: false },
  project: { type: [BuilderXmlProjectSchema], default: [] },
  xmlLink: { type: String, default: '', trim: true },
  digitalDelete: { type: Boolean, default: false },
  state: { type: String, default: '', trim: true }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
BuilderXmlSchema.index({ builderId: 1, status: 1 });
BuilderXmlSchema.index({ digitalDelete: 1, createdAt: -1 });

export default model<IBuilderXml>('BuilderXml', BuilderXmlSchema);
