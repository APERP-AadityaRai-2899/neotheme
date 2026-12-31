import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'get_core_email_codes' as const;

// Note: collection has 0 docs in neo-db/neo-staging-db and 0 direct DB calls in NEOHOMEPAGE;
// modeled after EmailVerificationToken / EmbedAuthCode for email OTP verification during Get Core flow.
export interface GetCoreEmailCode {
  _id: Types.ObjectId;
  user?: Types.ObjectId | null;
  checkout?: Types.ObjectId | null;
  email: string;
  codeHash: string;
  used: boolean;
  usedAt?: Date | null;
  attempts: number;
  expiresAt: Date;
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const GetCoreEmailCodeSchema = new Schema<GetCoreEmailCode>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    checkout: { type: Schema.Types.ObjectId, ref: 'GetCoreCheckout', default: null },
    email: { type: String, required: true, trim: true, lowercase: true },
    codeHash: { type: String, required: true },
    used: { type: Boolean, default: false, required: true },
    usedAt: { type: Date, default: null },
    attempts: { type: Number, default: 0, required: true },
    expiresAt: { type: Date, required: true },
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

GetCoreEmailCodeSchema.index({ codeHash: 1 }, { unique: true, name: 'uniq_get_core_email_codeHash' });
GetCoreEmailCodeSchema.index({ email: 1, used: 1, createdAt: -1 }, { name: 'idx_get_core_email_code_email' });
GetCoreEmailCodeSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0, name: 'ttl_get_core_email_code_expiresAt' });

export const GetCoreEmailCodeModel =
  (models.GetCoreEmailCode as Model<GetCoreEmailCode>) ||
  model<GetCoreEmailCode>('GetCoreEmailCode', GetCoreEmailCodeSchema);
