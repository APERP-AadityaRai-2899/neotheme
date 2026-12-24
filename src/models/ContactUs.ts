/** *****************************************************************************
 * ContactUs Model
 * (Stores general contact inquiries, buyer questions, and support messages)
 ******************************************************************************/

import { Schema, model } from 'mongoose';

// --------------------------------------------------
// Main ContactUs Interface (Plain Interface)
// --------------------------------------------------
export interface IContactUs {
  fullName: string;
  companyName?: string;
  email: string;
  topic: string;
  mobile?: string;
  description?: string;
  isReplied: boolean;
  acceptTerms: boolean;
  acceptNewsletter: boolean;
  digitalDelete: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

// --------------------------------------------------
// Main ContactUs Schema
// --------------------------------------------------
const ContactUsSchema = new Schema<IContactUs>({
  fullName: { type: String, required: true, trim: true },
  companyName: { type: String, default: '', trim: true },
  email: { type: String, required: true, trim: true, lowercase: true },
  topic: { type: String, required: true, trim: true },
  mobile: { type: String, default: '', trim: true },
  description: { type: String, default: '', trim: true },
  isReplied: { type: Boolean, default: false },
  acceptTerms: { type: Boolean, default: false },
  acceptNewsletter: { type: Boolean, default: false },
  digitalDelete: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
ContactUsSchema.index({ isReplied: 1, createdAt: -1 });
ContactUsSchema.index({ email: 1 });
ContactUsSchema.index({ digitalDelete: 1, createdAt: -1 });

export default model<IContactUs>('ContactUs', ContactUsSchema, 'contactus');
