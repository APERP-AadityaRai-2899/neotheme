import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'password_reset_tokens' as const;

export interface PasswordResetToken {
  _id: Types.ObjectId;
  user?: Types.ObjectId;
  email: string;
  tokenHash: string;
  used: boolean;
  expiresAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

export const PasswordResetTokenSchema = new Schema<PasswordResetToken>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User' },
    email: { type: String, required: true, trim: true, lowercase: true },
    tokenHash: { type: String, required: true },
    used: { type: Boolean, default: false, required: true },
    expiresAt: { type: Date, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

PasswordResetTokenSchema.index({ tokenHash: 1 }, { unique: true, name: 'uniq_pw_reset_token' });
PasswordResetTokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0, name: 'ttl_expiresAt' }); // needs to change for prod

export const PasswordResetTokenModel = (models.PasswordResetToken as Model<PasswordResetToken>) || model<PasswordResetToken>('PasswordResetToken', PasswordResetTokenSchema);
