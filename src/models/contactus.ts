import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'contactus' as const;

export const CONTACT_US_INTENTS = ['Contact', 'BrochureDownload'] as const;
export type ContactUsIntent = (typeof CONTACT_US_INTENTS)[number];

export const CRM_WEBHOOK_STATUSES = ['Sent', 'Failed'] as const;
export type CrmWebhookStatus = (typeof CRM_WEBHOOK_STATUSES)[number];

export interface ContactUs {
  _id: Types.ObjectId;
  messageType?: string;
  inquiryType?: string;
  inquiryLabel?: string;
  intent?: ContactUsIntent;
  name: string;
  firstName?: string;
  lastName?: string;
  email: string;
  phone?: string;
  companyName?: string;
  visitorRole?: string;
  subject?: string;
  message?: string;
  userMessage?: string;
  project?: Types.ObjectId | null;
  projectName?: string;
  floorPlanName?: string;
  listingId?: string;
  builder?: Types.ObjectId | null;
  builderName?: string;
  agent?: Types.ObjectId | null;
  agentEmail?: string;
  source?: string;
  sourcePath?: string;
  origin?: string;
  link?: string;
  state?: string;
  country?: string;
  isPremium?: boolean;
  sendBuilderEmailForFreeAndPro?: boolean;
  consent: {
    ads: boolean;
    newsletter: boolean;
    terms: boolean;
  };
  deskTicketId?: string;
  deskError?: string;
  crmOutboundPayload?: Map<string, string> | null;
  crmWebhookStatus?: CrmWebhookStatus | null;
  emailSent?: boolean;
  emailSentAt?: Date;
  isReplied: boolean;
  hubArchive: boolean;
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const ContactUsSchema = new Schema<ContactUs>(
  {
    messageType: { type: String },
    inquiryType: { type: String },
    inquiryLabel: { type: String },
    intent: { type: String, enum: CONTACT_US_INTENTS },
    name: { type: String, required: true },
    firstName: { type: String },
    lastName: { type: String },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String },
    companyName: { type: String },
    visitorRole: { type: String },
    subject: { type: String },
    message: { type: String },
    userMessage: { type: String },
    project: { type: Schema.Types.ObjectId, ref: 'NewProject', default: null },
    projectName: { type: String },
    floorPlanName: { type: String },
    listingId: { type: String },
    builder: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    builderName: { type: String },
    agent: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    agentEmail: { type: String },
    source: { type: String },
    sourcePath: { type: String },
    origin: { type: String },
    link: { type: String },
    state: { type: String },
    country: { type: String },
    isPremium: { type: Boolean },
    sendBuilderEmailForFreeAndPro: { type: Boolean },
    consent: {
      ads: { type: Boolean, default: false, required: true },
      newsletter: { type: Boolean, default: false, required: true },
      terms: { type: Boolean, default: false, required: true },
    },
    deskTicketId: { type: String },
    deskError: { type: String },
    crmOutboundPayload: { type: Map, of: String, default: null },
    crmWebhookStatus: { type: String, enum: CRM_WEBHOOK_STATUSES, default: null },
    emailSent: { type: Boolean },
    emailSentAt: { type: Date },
    isReplied: { type: Boolean, default: false, required: true },
    hubArchive: { type: Boolean, default: false, required: true },
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

ContactUsSchema.index({ messageType: 1, createdAt: -1 }, { name: 'idx_contactus_type' });
ContactUsSchema.index({ agent: 1, createdAt: -1 }, { name: 'idx_contactus_agent' });
ContactUsSchema.index({ email: 1 }, { name: 'idx_contactus_email' });

export const ContactUsModel =
  (models.ContactUs as Model<ContactUs>) || model<ContactUs>('ContactUs', ContactUsSchema);
