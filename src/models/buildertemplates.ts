import { Schema, model, models, type Model, type Types } from 'mongoose';
import { MediaImageItemSchema, type MediaImageItem } from './common';

export const COLLECTION = 'buildertemplates' as const;

export interface BuilderTemplateColors {
  primary?: string;
  secondary?: string;
}

export interface BuilderTemplate {
  _id: Types.ObjectId;
  name: string;
  userName: string;
  companyName?: string;
  website?: string;
  phoneNumber?: string;
  projectManager?: Types.ObjectId;
  builder?: Types.ObjectId | null;
  branded: boolean;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  zipCode?: string;
  colors?: BuilderTemplateColors;
  logo?: MediaImageItem;
  banner?: MediaImageItem;
  backgroundImageId?: string;
  premiumLayoutId?: string;
  spokenLanguage: string[];
  defaultAreaSlug?: string;
  defaultAreaLabel?: string;
  defaultAreaState?: string;
  visibleProjects: Types.ObjectId[];
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const BuilderTemplateColorsSchema = new Schema<BuilderTemplateColors>(
  {
    primary: { type: String },
    secondary: { type: String },
  },
  { _id: false },
);

export const BuilderTemplateSchema = new Schema<BuilderTemplate>(
  {
    name: { type: String, required: true },
    userName: { type: String, required: true },
    companyName: { type: String },
    website: { type: String },
    phoneNumber: { type: String },
    projectManager: { type: Schema.Types.ObjectId, ref: 'User' }, // legacy: projectManagerId
    builder: { type: Schema.Types.ObjectId, ref: 'User', default: null }, // legacy: builderId
    branded: { type: Boolean, default: true, required: true },
    address: { type: String },
    city: { type: String },
    state: { type: String },
    country: { type: String },
    zipCode: { type: String },
    colors: { type: BuilderTemplateColorsSchema },
    logo: { type: MediaImageItemSchema },
    banner: { type: MediaImageItemSchema },
    backgroundImageId: { type: String },
    premiumLayoutId: { type: String },
    spokenLanguage: { type: [String], default: [] },
    defaultAreaSlug: { type: String },
    defaultAreaLabel: { type: String },
    defaultAreaState: { type: String },
    visibleProjects: [{ type: Schema.Types.ObjectId, ref: 'NewProject' }], // legacy: visibleProjectIds
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

BuilderTemplateSchema.index({ userName: 1 }, { name: 'idx_bt_username' });
BuilderTemplateSchema.index({ defaultAreaSlug: 1 }, { name: 'idx_bt_area_slug' });

export const BuilderTemplateModel =
  (models.BuilderTemplate as Model<BuilderTemplate>) ||
  model<BuilderTemplate>('BuilderTemplate', BuilderTemplateSchema);
