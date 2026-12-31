import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'marketing_utm_by_email' as const;

// Note: collection has 0 docs in neo-db/neo-staging-db and 0 direct DB calls in NEOHOMEPAGE;
// modeled from UtmPayload in NEOHOMEPAGE (lib/marketing/utm-capture.ts, lib/zoho/zoho-crm-types.ts).
export interface MarketingUtmByEmail {
  _id: Types.ObjectId;
  email: string;
  user?: Types.ObjectId | null;
  utmSource?: string | null;
  utmMedium?: string | null;
  utmCampaign?: string | null;
  utmTerm?: string | null;
  utmContent?: string | null;
  landingPath?: string | null;
  referrer?: string | null;
  source?: string | null;
  firstCapturedAt?: Date | null;
  lastCapturedAt?: Date | null;
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const MarketingUtmByEmailSchema = new Schema<MarketingUtmByEmail>(
  {
    email: { type: String, required: true, trim: true, lowercase: true },
    user: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    utmSource: { type: String, default: null },
    utmMedium: { type: String, default: null },
    utmCampaign: { type: String, default: null },
    utmTerm: { type: String, default: null },
    utmContent: { type: String, default: null },
    landingPath: { type: String, default: null },
    referrer: { type: String, default: null },
    source: { type: String, default: null },
    firstCapturedAt: { type: Date, default: null },
    lastCapturedAt: { type: Date, default: null },
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

MarketingUtmByEmailSchema.index({ email: 1 }, { unique: true, name: 'uniq_marketing_utm_email' });

export const MarketingUtmByEmailModel =
  (models.MarketingUtmByEmail as Model<MarketingUtmByEmail>) ||
  model<MarketingUtmByEmail>('MarketingUtmByEmail', MarketingUtmByEmailSchema);
