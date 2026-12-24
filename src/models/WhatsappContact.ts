/** *****************************************************************************
 * WhatsappContact Model
 * (Tracks direct WhatsApp and chat inquiries between buyers and builders/agents)
 ******************************************************************************/

import { Schema, model } from 'mongoose';

// --------------------------------------------------
// Main WhatsappContact Interface (Plain Interface)
// --------------------------------------------------
export interface IWhatsappContact {
  name: string;
  firstName?: string;
  lastName?: string;
  mobile?: string;
  city?: string;
  state?: string;
  country?: string;
  message?: string;
  email?: string;
  link?: string;
  type?: 1 | 2 | 3; // 1 => whatsapp, 2 => chat message, 3 => Landing page Agent
  isReplied: boolean;
  sendNewsletters: boolean;
  sendCommercial: boolean;
  digitalDelete: boolean;
  agentOrBuyer?: 'agent' | 'buyer' | '';
  language?: 'en' | 'es' | 'pt' | 'zh' | 'it' | 'fr' | 'hi' | 'de';
  isPremium?: 'Y' | 'N';
  isLennarProject: boolean;
  areYouAgent: boolean;
  dnum?: string;
  cnum?: string;
  cname?: string;
  pnum?: string;
  pname?: string;
  sendBuilderEmailForFreeAndPro: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

// --------------------------------------------------
// Main WhatsappContact Schema
// --------------------------------------------------
const WhatsappContactSchema = new Schema<IWhatsappContact>({
  name: { type: String, required: true, trim: true },
  firstName: { type: String, default: '', trim: true },
  lastName: { type: String, default: '', trim: true },
  mobile: { type: String, default: '', trim: true },
  city: { type: String, default: '', trim: true },
  state: { type: String, default: '', trim: true },
  country: { type: String, default: '', trim: true },
  message: { type: String, default: '', trim: true },
  email: { type: String, default: '', trim: true, lowercase: true },
  link: { type: String, default: '', trim: true },
  type: { type: Number, enum: [1, 2, 3], default: 1 },
  isReplied: { type: Boolean, default: false },
  sendNewsletters: { type: Boolean, default: false },
  sendCommercial: { type: Boolean, default: false },
  digitalDelete: { type: Boolean, default: false },
  agentOrBuyer: { type: String, enum: ['agent', 'buyer', ''], default: '' },
  language: { type: String, enum: ['en', 'es', 'pt', 'zh', 'it', 'fr', 'hi', 'de'], default: 'en' },
  isPremium: { type: String, enum: ['Y', 'N'], default: 'N' },
  isLennarProject: { type: Boolean, default: false },
  areYouAgent: { type: Boolean, default: false },
  dnum: { type: String, default: '', trim: true },
  cnum: { type: String, default: '', trim: true },
  cname: { type: String, default: '', trim: true },
  pnum: { type: String, default: '', trim: true },
  pname: { type: String, default: '', trim: true },
  sendBuilderEmailForFreeAndPro: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
WhatsappContactSchema.index({ type: 1, isReplied: 1, createdAt: -1 });
WhatsappContactSchema.index({ email: 1 });
WhatsappContactSchema.index({ mobile: 1 });
WhatsappContactSchema.index({ digitalDelete: 1, createdAt: -1 });

export default model<IWhatsappContact>('WhatsappContact', WhatsappContactSchema);
