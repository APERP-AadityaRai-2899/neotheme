/** *****************************************************************************
 * CarouselLogo Model
 * (Manages partner brand logos and links displayed in the homepage carousel)
 ******************************************************************************/

import { Schema, model } from 'mongoose';

export interface ICarouselLogo {
  url: string;
  image: string;
  order: number;
  digitalDelete: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const CarouselLogoSchema = new Schema<ICarouselLogo>({
  url: { type: String, default: '', trim: true },
  image: { type: String, default: '', trim: true },
  order: { type: Number, default: 0 },
  digitalDelete: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
CarouselLogoSchema.index({ digitalDelete: 1, order: 1 });

export default model<ICarouselLogo>('CarouselLogo', CarouselLogoSchema);
