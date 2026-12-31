import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'whatsappcontacts' as const;

export interface WhatsappContact {
  _id: Types.ObjectId;
  firstName?: string;
  lastName?: string;
  name: string;
  email: string;
  mobile?: string;
  city?: string | null;
  state?: string;
  country?: string;
  message?: string;
  link?: string;
  visitorRole?: string;
  projectName?: string;
  builderName?: string;
  agentOrBuyer?: string;
  type?: number;
  language?: string;
  isPremium?: boolean | string;
  isLennarProject: boolean;
  areYouAgent?: boolean;
  isReplied: boolean;
  sendNewsletters: boolean;
  sendCommercial: boolean;
  sendBuilderEmailForFreeAndPro?: boolean;
  dnum?: string;
  cnum?: string;
  cname?: string;
  pnum?: string;
  pname?: string;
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
    mobile: { type: String },
    city: { type: String, default: null },
    state: { type: String },
    country: { type: String },
    message: { type: String },
    link: { type: String },
    visitorRole: { type: String },
    projectName: { type: String },
    builderName: { type: String },
    agentOrBuyer: { type: String },
    type: { type: Number }, // legacy: 2=Project inquiry (/project/...), 3=Agent landing inquiry (/landing/...)
    language: { type: String },
    isPremium: { type: String },
    isLennarProject: { type: Boolean, default: false, required: true },
    areYouAgent: { type: Boolean, default: false },
    isReplied: { type: Boolean, default: false, required: true },
    sendNewsletters: { type: Boolean, default: false, required: true },
    sendCommercial: { type: Boolean, default: false, required: true },
    sendBuilderEmailForFreeAndPro: { type: Boolean, default: false, required: true },
    dnum: { type: String },
    cnum: { type: String },
    cname: { type: String },
    pnum: { type: String },
    pname: { type: String },
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

WhatsappContactSchema.index({ createdAt: -1 }, { name: 'idx_wa_created' });
WhatsappContactSchema.index({ email: 1 }, { name: 'idx_wa_email' });

export const WhatsappContactModel = (models.WhatsappContact as Model<WhatsappContact>) || model<WhatsappContact>('WhatsappContact', WhatsappContactSchema);
