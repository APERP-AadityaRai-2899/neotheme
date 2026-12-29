import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'neo2_sessions' as const;

export interface Neo2Session {
  _id: Types.ObjectId;
  user: Types.ObjectId;
  email?: string;
  tokenHash?: string;
  role: string;
  ipHash?: string;
  userAgent?: string;
  lastSeenAt?: Date;
  revokedAt?: Date | null;
  expiresAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export const Neo2SessionSchema = new Schema<Neo2Session>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    email: { type: String, trim: true, lowercase: true },
    tokenHash: { type: String },
    role: { type: String, required: true },
    ipHash: { type: String },
    userAgent: { type: String },
    lastSeenAt: { type: Date },
    revokedAt: { type: Date, default: null },
    expiresAt: { type: Date },
  },
  { timestamps: true, collection: COLLECTION },
);

Neo2SessionSchema.index({ tokenHash: 1 }, { unique: true, sparse: true, name: 'uniq_session_token' });
Neo2SessionSchema.index({ user: 1 }, { name: 'idx_session_user' });
Neo2SessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0, sparse: true, name: 'ttl_expiresAt' });

export const Neo2SessionModel =
  (models.Neo2Session as Model<Neo2Session>) || model<Neo2Session>('Neo2Session', Neo2SessionSchema);
