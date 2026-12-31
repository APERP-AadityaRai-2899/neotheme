import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'buildersxmls' as const;

export interface BuilderXmlProjectRef {
  project?: Types.ObjectId;
  name?: string;
  collectionName?: string;
  projectFound?: boolean;
  xmlProjectId?: string;
  homedesign?: string[];
}

export interface BuilderXmlCustomRules {
  slug?: string;
  persistTarget?: string;
  floorplanImages?: boolean;
  projectOnline?: boolean;
  virtualTour?: boolean;
  contactsByProject?: boolean;
  specs?: boolean;
  hdOnlyNoCollections?: boolean;
  notes?: string;
}

export interface BuilderXmlRawMeta {
  customRules?: BuilderXmlCustomRules;
}

export interface BuildersXml {
  _id: Types.ObjectId;
  builder: Types.ObjectId;
  builderName: string;
  state?: string;
  xmlLink: string;
  status: string;
  errorMessage?: string;
  projects: BuilderXmlProjectRef[];
  rawMeta?: BuilderXmlRawMeta;
  date?: Date;
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const BuilderXmlProjectRefSchema = new Schema<BuilderXmlProjectRef>(
  {
    project: { type: Schema.Types.ObjectId, ref: 'NewProject' },
    name: { type: String },
    collectionName: { type: String },
    projectFound: { type: Boolean },
    xmlProjectId: { type: String },
    homedesign: { type: [String] },
  },
  { _id: false },
);

const BuilderXmlRawMetaSchema = new Schema<BuilderXmlRawMeta>(
  {
    customRules: {
      slug: { type: String },
      persistTarget: { type: String },
      floorplanImages: { type: Boolean },
      projectOnline: { type: Boolean },
      virtualTour: { type: Boolean },
      contactsByProject: { type: Boolean },
      specs: { type: Boolean },
      hdOnlyNoCollections: { type: Boolean },
      notes: { type: String },
    },
  },
  { _id: false },
);

export const BuildersXmlSchema = new Schema<BuildersXml>(
  {
    builder: { type: Schema.Types.ObjectId, ref: 'User', required: true }, // legacy: builderId
    builderName: { type: String, required: true },
    state: { type: String },
    xmlLink: { type: String, default: '', required: true },
    status: { type: String, required: true }, // legacy: boolean true -> 'Success', or Neo2 'pending'|'success'|'error' -> PascalCase
    errorMessage: { type: String },
    projects: { type: [BuilderXmlProjectRefSchema], default: [] }, // legacy: project[]
    rawMeta: { type: BuilderXmlRawMetaSchema },
    date: { type: Date },
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

BuildersXmlSchema.index({ createdAt: -1 }, { name: 'idx_bxml_created' });
BuildersXmlSchema.index({ builder: 1, digitalDelete: 1 }, { name: 'idx_bxml_builder' });

export const BuildersXmlModel =
  (models.BuildersXml as Model<BuildersXml>) || model<BuildersXml>('BuildersXml', BuildersXmlSchema);
