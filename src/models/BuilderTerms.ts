/** *****************************************************************************
 * BuilderTerms Model
 * (Manages versioned multilingual Terms & Conditions legal copies for Builders)
 ******************************************************************************/

import { Schema, model } from 'mongoose';

export interface IBuilderTerms {
  version: string;
  descriptionEN: string;
  descriptionES: string;
  descriptionPT: string;
  descriptionIT: string;
  descriptionFR: string;
  descriptionHI: string;
  descriptionZH: string;
  descriptionDE: string;
  digitalDelete: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const BuilderTermsSchema = new Schema<IBuilderTerms>({
  version: { type: String, default: '', trim: true },
  descriptionEN: { type: String, default: '', trim: true },
  descriptionES: { type: String, default: '', trim: true },
  descriptionPT: { type: String, default: '', trim: true },
  descriptionIT: { type: String, default: '', trim: true },
  descriptionFR: { type: String, default: '', trim: true },
  descriptionHI: { type: String, default: '', trim: true },
  descriptionZH: { type: String, default: '', trim: true },
  descriptionDE: { type: String, default: '', trim: true },
  digitalDelete: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
BuilderTermsSchema.index({ version: 1 });
BuilderTermsSchema.index({ digitalDelete: 1, createdAt: -1 });

export default model<IBuilderTerms>('BuilderTerms', BuilderTermsSchema);
