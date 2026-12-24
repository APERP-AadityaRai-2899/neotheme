/** *****************************************************************************
 * YoutubeLogo Model
 * (Manages video promotion links, thumbnails, and marketing cards)
 ******************************************************************************/

import { Schema, model } from 'mongoose';

export interface IYoutubeLogo {
  url: string;
  image: string;
  name: string;
  title: string;
  description: string;
  order: number;
  digitalDelete: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const YoutubeLogoSchema = new Schema<IYoutubeLogo>({
  url: { type: String, default: '', trim: true },
  image: { type: String, default: '', trim: true },
  name: { type: String, default: '', trim: true },
  title: { type: String, default: '', trim: true },
  description: { type: String, default: '', trim: true },
  order: { type: Number, default: 0 },
  digitalDelete: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
YoutubeLogoSchema.index({ digitalDelete: 1, order: 1 });

export default model<IYoutubeLogo>('YoutubeLogo', YoutubeLogoSchema);
