import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'youtubelogos' as const;

export interface YoutubeLogo {
  _id: Types.ObjectId;
  url: string;
  image?: string;
  name?: string;
  title?: string;
  description?: string;
  order: number;
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const YoutubeLogoSchema = new Schema<YoutubeLogo>(
  {
    url: { type: String, required: true },
    image: { type: String },
    name: { type: String },
    title: { type: String },
    description: { type: String },
    order: { type: Number, default: 0, required: true },
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

YoutubeLogoSchema.index({ digitalDelete: 1, order: 1 }, { name: 'idx_ytl_active_order' });

export const YoutubeLogoModel =
  (models.YoutubeLogo as Model<YoutubeLogo>) ||
  model<YoutubeLogo>('YoutubeLogo', YoutubeLogoSchema);
