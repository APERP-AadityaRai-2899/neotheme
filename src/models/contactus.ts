import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'contactus' as const;

export const CONTACT_US_INTENTS = ['Contact', 'BrochureDownload'] as const;
export type ContactUsIntent = (typeof CONTACT_US_INTENTS)[number];

export const CRM_WEBHOOK_STATUSES = ['Sent', 'Failed'] as const;
export type CrmWebhookStatus = (typeof CRM_WEBHOOK_STATUSES)[number];

export interface ContactUs {
  _id: Types.ObjectId;
  messageType?: string; // e.g. 'client_agent' | 'contact_us' | 'platform_builder_lead'
  inquiryType?: string;
  inquiryLabel?: string;
  sessionRole?: string; // e.g. 'agent' | 'guest'
  sessionRoleLabel?: string;
  intent?: ContactUsIntent; // legacy: 'contact' -> 'Contact', 'brochure_download' -> 'BrochureDownload'
  name: string; // legacy: name | fullName
  firstName?: string;
  lastName?: string;
  email: string;
  phone?: string; // legacy: phone | mobile
  companyName?: string;
  visitorRole?: string; // legacy: agentOrBuyer ('agent' | 'buyer')
  topic?: string; // legacy: topic (e.g. inquiry category or 'Brochure Request — <community>')
  subject?: string | null;
  message?: string; // legacy: message | description
  userMessage?: string;
  project?: Types.ObjectId | null;
  projectName?: string | null;
  floorPlanName?: string;
  listingId?: string | null;
  builder?: Types.ObjectId | null; // legacy: contactus.builder in DB stores string name (e.g. 'Pulte Homes'); resolve to User._id or null and store text in builderName
  builderName?: string | null;
  agent?: Types.ObjectId | null; // legacy: agentId (24-char hex string -> Types.ObjectId)
  agentEmail?: string;
  source?: string;
  sourcePath?: string | null;
  origin?: string;
  link?: string | null;
  state?: string | null;
  country?: string;
  isPremium?: boolean;
  sendBuilderEmailForFreeAndPro?: boolean;
  consent: {
    ads: boolean; // legacy: ads
    newsletter: boolean; // legacy: newsletter | acceptNewsletter
    terms: boolean; // legacy: acceptTerms
  };
  deskTicketId?: string;
  deskError?: string | null;
  crmOutboundPayload?: Map<string, string> | null;
  crmWebhookStatus?: CrmWebhookStatus | null;
  emailSent?: boolean;
  emailSentAt?: Date | null;
  isReplied: boolean;
  hubArchive: boolean;
  digitalDelete: boolean;
  createdAt: Date; // legacy: created_at | createdAt
  updatedAt: Date; // legacy: updated_at | updatedAt
}

export const ContactUsSchema = new Schema<ContactUs>(
  {
    messageType: { type: String },
    inquiryType: { type: String },
    inquiryLabel: { type: String },
    sessionRole: { type: String },
    sessionRoleLabel: { type: String },
    intent: { type: String, enum: CONTACT_US_INTENTS },
    name: { type: String, required: true },
    firstName: { type: String },
    lastName: { type: String },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String },
    companyName: { type: String },
    visitorRole: { type: String },
    topic: { type: String },
    subject: { type: String, default: null },
    message: { type: String },
    userMessage: { type: String },
    project: { type: Schema.Types.ObjectId, ref: 'NewProject', default: null },
    projectName: { type: String, default: null },
    floorPlanName: { type: String },
    listingId: { type: String, default: null },
    builder: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    builderName: { type: String, default: null },
    agent: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    agentEmail: { type: String },
    source: { type: String },
    sourcePath: { type: String, default: null },
    origin: { type: String },
    link: { type: String, default: null },
    state: { type: String, default: null },
    country: { type: String },
    isPremium: { type: Boolean },
    sendBuilderEmailForFreeAndPro: { type: Boolean },
    consent: {
      ads: { type: Boolean, default: false, required: true },
      newsletter: { type: Boolean, default: false, required: true },
      terms: { type: Boolean, default: false, required: true },
    },
    deskTicketId: { type: String },
    deskError: { type: String, default: null },
    crmOutboundPayload: { type: Map, of: String, default: null },
    crmWebhookStatus: { type: String, enum: CRM_WEBHOOK_STATUSES, default: null },
    emailSent: { type: Boolean },
    emailSentAt: { type: Date, default: null },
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
