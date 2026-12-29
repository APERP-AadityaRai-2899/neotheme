import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'carousellogos' as const;

export interface CarouselLogo {
  _id: Types.ObjectId;
  url?: string;
  image: string;
  order: number;
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const CarouselLogoSchema = new Schema<CarouselLogo>(
  {
    url: { type: String },
    image: { type: String, required: true },
    order: { type: Number, default: 0, required: true },
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

CarouselLogoSchema.index({ digitalDelete: 1, order: 1 }, { name: 'idx_cl_active_order' });

export const CarouselLogoModel =
  (models.CarouselLogo as Model<CarouselLogo>) ||
  model<CarouselLogo>('CarouselLogo', CarouselLogoSchema);
