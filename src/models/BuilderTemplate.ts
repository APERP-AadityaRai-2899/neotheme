/** *****************************************************************************
 * Builder Template Model
 * (Defines branding, logos, color themes, and settings for builder microsites)
 ******************************************************************************/

import { Schema, model, Types } from 'mongoose';

export interface IPicture {
  small?: string;
  original?: string;
}

export interface IColors {
  primary?: string;
  secondary?: string;
}

// --------------------------------------------------
// Main BuilderTemplate Interface
// --------------------------------------------------
export interface IBuilderTemplate {
  name: string;
  logo?: IPicture | null;
  banner?: IPicture | null;
  colors?: IColors | null;
  userName: string;
  companyName: string;
  address: string;
  phoneNumber: string;
  city: string;
  state: string;
  country: string;
  zipCode: string;
  website: string;
  spokenLanguage: string[];
  projectManager: Types.ObjectId;
  description: string;
  digitalDelete: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

// --------------------------------------------------
// Subdocument Schemas
// --------------------------------------------------
const PictureSchema = new Schema<IPicture>({
  small: { type: String, default: '' },
  original: { type: String, default: '' }
}, { _id: false });

const ColorsSchema = new Schema<IColors>({
  primary: { type: String, default: '' },
  secondary: { type: String, default: '' }
}, { _id: false });

// --------------------------------------------------
// Main BuilderTemplate Schema
// --------------------------------------------------
const BuilderTemplateSchema = new Schema<IBuilderTemplate>({
  name: { type: String, required: true, trim: true, default: '' },
  logo: { type: PictureSchema },
  banner: { type: PictureSchema },
  colors: { type: ColorsSchema },
  userName: { type: String, required: true, trim: true },
  companyName: { type: String, required: true, trim: true },
  address: { type: String, trim: true, default: '' },
  phoneNumber: { type: String, trim: true, default: '' },
  city: { type: String, trim: true, default: '' },
  state: { type: String, trim: true, default: '' },
  country: { type: String, trim: true, default: '' },
  zipCode: { type: String, trim: true, default: '' },
  website: { type: String, trim: true, default: '' },
  spokenLanguage: { type: [String], default: [] },
  projectManager: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  description: { type: String, trim: true, default: '' },
  digitalDelete: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
BuilderTemplateSchema.index({ userName: 1 }, { unique: true });
BuilderTemplateSchema.index({ companyName: 1 }, { unique: true });
BuilderTemplateSchema.index({ projectManager: 1 });
BuilderTemplateSchema.index({ digitalDelete: 1, createdAt: -1 });

export default model<IBuilderTemplate>('BuilderTemplate', BuilderTemplateSchema);
