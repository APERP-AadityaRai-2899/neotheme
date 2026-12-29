import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'email_verification_tokens' as const;

export interface EmailVerificationToken {
  _id: Types.ObjectId;
  user?: Types.ObjectId;
  email: string;
  tokenHash: string;
  used: boolean;
  usedAt?: Date | null;
  expiresAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

export const EmailVerificationTokenSchema = new Schema<EmailVerificationToken>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User' },
    email: { type: String, required: true, trim: true, lowercase: true },
    tokenHash: { type: String, required: true },
    used: { type: Boolean, default: false, required: true },
    usedAt: { type: Date, default: null },
    expiresAt: { type: Date, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

EmailVerificationTokenSchema.index({ tokenHash: 1 }, { unique: true, name: 'uniq_email_verify_token' });
EmailVerificationTokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0, name: 'ttl_expiresAt' });

export const EmailVerificationTokenModel =
  (models.EmailVerificationToken as Model<EmailVerificationToken>) ||
  model<EmailVerificationToken>('EmailVerificationToken', EmailVerificationTokenSchema);
