import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'areas' as const;

export interface AreaLocation {
  _id: Types.ObjectId;
  county: string;
  country?: string;
  state: string;
  homes: number;
}

export interface Area {
  _id: Types.ObjectId;
  title: string;
  price: number;
  homes: number;
  counter: number;
  picture?: string;
  locations: AreaLocation[];
  visibleToAgents: boolean;
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const AreaLocationSchema = new Schema<AreaLocation>({
  county: { type: String, required: true },
  country: { type: String },
  state: { type: String, required: true },
  homes: { type: Number, default: 0, required: true },
});

export const AreaSchema = new Schema<Area>(
  {
    title: { type: String, required: true, trim: true },
    price: { type: Number, default: 0, required: true },
    homes: { type: Number, default: 0, required: true },
    counter: { type: Number, default: 0, required: true },
    picture: { type: String },
    locations: { type: [AreaLocationSchema], default: [] },
    visibleToAgents: { type: Boolean, default: false, required: true },
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

AreaSchema.index({ digitalDelete: 1, visibleToAgents: 1 }, { name: 'idx_area_visible' });

export const AreaModel = (models.Area as Model<Area>) || model<Area>('Area', AreaSchema);
