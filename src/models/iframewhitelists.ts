import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'iframewhitelists' as const;

export interface IframeWhitelist {
  _id: Types.ObjectId;
  agent: Types.ObjectId;
  domain: string;
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const IframeWhitelistSchema = new Schema<IframeWhitelist>(
  {
    agent: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    domain: { type: String, required: true, trim: true },
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

IframeWhitelistSchema.index({ domain: 1 }, { name: 'idx_ifw_domain' });
IframeWhitelistSchema.index({ agent: 1, digitalDelete: 1 }, { name: 'idx_ifw_agent' });

export const IframeWhitelistModel =
  (models.IframeWhitelist as Model<IframeWhitelist>) ||
  model<IframeWhitelist>('IframeWhitelist', IframeWhitelistSchema);
