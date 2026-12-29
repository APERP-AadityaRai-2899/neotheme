import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'videotutorials' as const;

export const VIDEO_TUTORIAL_AUDIENCES = ['Admin', 'Agent', 'Builder', 'Buyer', 'All'] as const;
export type VideoTutorialAudience = (typeof VIDEO_TUTORIAL_AUDIENCES)[number];

export interface VideoTutorial {
  _id: Types.ObjectId;
  title: string;
  description?: string;
  url: string;
  category?: string;
  audience: VideoTutorialAudience[];
  displayOrder: number;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const VideoTutorialSchema = new Schema<VideoTutorial>(
  {
    title: { type: String, required: true },
    description: { type: String },
    url: { type: String, required: true },
    category: { type: String },
    audience: { type: [String], enum: VIDEO_TUTORIAL_AUDIENCES, default: ['All'] },
    displayOrder: { type: Number, default: 0, required: true },
    active: { type: Boolean, default: true, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

VideoTutorialSchema.index({ active: 1, displayOrder: 1 }, { name: 'idx_vt_active_order' });

export const VideoTutorialModel =
  (models.VideoTutorial as Model<VideoTutorial>) ||
  model<VideoTutorial>('VideoTutorial', VideoTutorialSchema);
