/** *****************************************************************************
 * Project Zone / Phase Model
 * (Represents a Phase, Zone, or Neighborhood within a Master Project)
 ******************************************************************************/

import { Schema, model, Types } from 'mongoose';
import { ImageSchema, IImage, VideoSchema, IVideo, AmenitiesSchema, IAmenity } from './Common';

// --------------------------------------------------------------------------------
// 1. Project Zone Interface
// --------------------------------------------------------------------------------

export interface IProjectZone {
  project: Types.ObjectId;
  zoneSlugTitle: string;
  title: string;
  description?: string;
  descriptionEN?: string;
  descriptionES?: string;
  descriptionPT?: string;
  descriptionIT?: string;
  descriptionDE?: string;
  descriptionFR?: string;
  descriptionHI?: string;
  descriptionZH?: string;
  virtualTour?: string;
  mVirtualTour?: string;
  isAmenity: boolean;
  dontShowHomeDesign: boolean;
  soldOut: boolean;
  date?: string;
  building?: number;
  status: number; // 0 => inProgress, 1 => launched, 2 => finalized
  images: IImage[];
  video: IVideo[];
  videoLink: string[];
  propertyDisplayMethod: 'marker' | 'grid';
  amenities: IAmenity[];
  planimetry?: IImage;
  embededVideoLink?: string;
  digitalDelete: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export type IZone = IProjectZone;

// --------------------------------------------------------------------------------
// 2. Project Zone Schema
// --------------------------------------------------------------------------------

const ProjectZoneSchema = new Schema<IProjectZone>({
  project: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
  zoneSlugTitle: { type: String, default: '' },
  title: { type: String, required: true, trim: true, default: '' },
  description: { type: String, default: '' },
  descriptionEN: { type: String, default: '' },
  descriptionES: { type: String, default: '' },
  descriptionPT: { type: String, default: '' },
  descriptionIT: { type: String, default: '' },
  descriptionDE: { type: String, default: '' },
  descriptionFR: { type: String, default: '' },
  descriptionHI: { type: String, default: '' },
  descriptionZH: { type: String, default: '' },
  virtualTour: { type: String, default: '' },
  mVirtualTour: { type: String, default: '' },
  isAmenity: { type: Boolean, default: false },
  dontShowHomeDesign: { type: Boolean, default: false },
  soldOut: { type: Boolean, default: false },
  date: { type: String, default: '' },
  building: { type: Number, default: 0 },
  status: { type: Number, enum: [0, 1, 2], default: 0 },
  images: { type: [ImageSchema], default: [] },
  video: { type: [VideoSchema], default: [] },
  videoLink: { type: [String], default: [] },
  propertyDisplayMethod: { type: String, enum: ['marker', 'grid'], default: 'grid' },
  amenities: { type: [AmenitiesSchema], default: [] },
  planimetry: { type: ImageSchema },
  embededVideoLink: { type: String, default: '' },
  digitalDelete: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false, toJSON: { virtuals: true }, toObject: { virtuals: true }});

// --------------------------------------------------------------------------------
// 3. Indexes & Virtuals
// --------------------------------------------------------------------------------

ProjectZoneSchema.index({ project: 1, status: 1 });
ProjectZoneSchema.index({ project: 1, zoneSlugTitle: 1 });

// Virtual Population for Child HomeDesigns, Buildings, Residences
ProjectZoneSchema.virtual('homeDesigns', {
  ref: 'ProjectHomeDesign',
  localField: '_id',
  foreignField: 'zones'
});

ProjectZoneSchema.virtual('buildings', {
  ref: 'ProjectBuilding',
  localField: '_id',
  foreignField: 'zone'
});

ProjectZoneSchema.virtual('residences', {
  ref: 'ProjectResidence',
  localField: '_id',
  foreignField: 'zone'
});

export default model<IProjectZone>('ProjectZone', ProjectZoneSchema);
