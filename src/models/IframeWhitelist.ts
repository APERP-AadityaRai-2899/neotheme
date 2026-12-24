/** *****************************************************************************
 * IframeWhitelist Model
 * (Whitelisted external domains permitted to embed B2B portal iFrames)
 ******************************************************************************/

import { Schema, model } from 'mongoose';

export interface IIframeWhitelist {
  domain: string;
  digitalDelete: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const IframeWhitelistSchema = new Schema<IIframeWhitelist>({
  domain: { type: String, default: '', trim: true },
  digitalDelete: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
IframeWhitelistSchema.index({ domain: 1 });
IframeWhitelistSchema.index({ digitalDelete: 1 });

export default model<IIframeWhitelist>('IframeWhitelist', IframeWhitelistSchema);
