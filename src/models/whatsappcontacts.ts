import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'whatsappcontacts' as const;

export interface WhatsappContact {
  _id: Types.ObjectId;
  firstName?: string;
  lastName?: string;
  name: string;
  email: string;
  phone?: string;
  city?: string;
  state?: string;
  country?: string;
  message?: string;
  link?: string;
  visitorRole?: string;
  language?: string;
  projectName?: string;
  builderName?: string;
  isPremium: boolean;
  isLennarProject: boolean;
  sendCommercial: boolean;
  sendNewsletters: boolean;
  isReplied: boolean;
  externalIds?: {
    dnum?: string;
    cnum?: string;
    pnum?: string;
  };
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const WhatsappContactSchema = new Schema<WhatsappContact>(
  {
    firstName: { type: String },
    lastName: { type: String },
    name: { type: String, required: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String },
    city: { type: String },
    state: { type: String },
    country: { type: String },
    message: { type: String },
    link: { type: String },
    visitorRole: { type: String },
    language: { type: String },
    projectName: { type: String },
    builderName: { type: String },
    isPremium: { type: Boolean, default: false, required: true },
    isLennarProject: { type: Boolean, default: false, required: true },
    sendCommercial: { type: Boolean, default: false, required: true },
    sendNewsletters: { type: Boolean, default: false, required: true },
    isReplied: { type: Boolean, default: false, required: true },
    externalIds: {
      dnum: { type: String },
      cnum: { type: String },
      pnum: { type: String },
    },
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

WhatsappContactSchema.index({ createdAt: -1 }, { name: 'idx_wa_created' });
WhatsappContactSchema.index({ email: 1 }, { name: 'idx_wa_email' });

export const WhatsappContactModel =
  (models.WhatsappContact as Model<WhatsappContact>) ||
  model<WhatsappContact>('WhatsappContact', WhatsappContactSchema);
