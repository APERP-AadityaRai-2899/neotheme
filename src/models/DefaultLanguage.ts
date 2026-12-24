/** *****************************************************************************
 * DefaultLanguage Model
 ******************************************************************************/

import { Schema, model } from 'mongoose';

// --------------------------------------------------
// Main DefaultLanguage Interface (Plain Interface)
// --------------------------------------------------
export interface IDefaultLanguage {
  language: 'en' | 'es' | 'pt' | 'zh' | 'it' | 'fr' | 'hi' | 'de';
  userAgent: string;
  user: string;
  digitalDelete: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

// --------------------------------------------------
// Main DefaultLanguage Schema
// --------------------------------------------------
const DefaultLanguageSchema = new Schema<IDefaultLanguage>({
  language: { type: String, enum: ['en', 'es', 'pt', 'zh', 'it', 'fr', 'hi', 'de'], default: 'en' },
  userAgent: { type: String, default: '', trim: true },
  user: { type: String, default: '', trim: true },
  digitalDelete: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
DefaultLanguageSchema.index({ user: 1, digitalDelete: 1 });

export default model<IDefaultLanguage>('DefaultLanguage', DefaultLanguageSchema);

