import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'embedAuthCodes' as const;

export interface EmbedAuthCode {
  _id: Types.ObjectId;
  surfaceKey: string;
  surfaceType: string;
  agent: Types.ObjectId;
  landingSlug?: string | null;
  email: string;
  codeHash: string;
  expiresAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

export const EmbedAuthCodeSchema = new Schema<EmbedAuthCode>(
  {
    surfaceKey: { type: String, required: true },
    surfaceType: { type: String, required: true },
    agent: { type: Schema.Types.ObjectId, ref: 'User', required: true }, // legacy: agentId
    landingSlug: { type: String, default: null },
    email: { type: String, required: true, trim: true, lowercase: true },
    codeHash: { type: String, required: true },
    expiresAt: { type: Date, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

EmbedAuthCodeSchema.index({ codeHash: 1 }, { unique: true, name: 'uniq_embed_codeHash' });
EmbedAuthCodeSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0, name: 'ttl_expiresAt' });

export const EmbedAuthCodeModel =
  (models.EmbedAuthCode as Model<EmbedAuthCode>) ||
  model<EmbedAuthCode>('EmbedAuthCode', EmbedAuthCodeSchema);
