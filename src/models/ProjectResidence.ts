/** *****************************************************************************
 * Project Residence Model
 * (Represents Specific Units, Condos, Penthouses, or Move-In Ready Inventory)
 ******************************************************************************/

import { Schema, model, Types } from 'mongoose';
import { ImageSchema, IImage, VideoSchema, IVideo, AmenitiesSchema, IAmenity, TypeSchema, IType, UnitSchema, IUnit, ResidenceLocationSchema, IResidenceLocation, ExteriorImageSchema, IExteriorImage } from './Common';

// --------------------------------------------------------------------------------
// 1. Project Residence Interface
// --------------------------------------------------------------------------------

export interface IProjectResidence {
  project: Types.ObjectId;
  zone?: Types.ObjectId;
  residenceSlugTitle: string;
  title: string;
  cnum?: string;
  soldOut: boolean;
  location?: IResidenceLocation;
  description: string;
  virtualTour?: string;
  mVirtualTour?: string;
  descriptionEN?: string;
  descriptionES?: string;
  descriptionPT?: string;
  descriptionIT?: string;
  descriptionDE?: string;
  descriptionFR?: string;
  descriptionHI?: string;
  descriptionZH?: string;
  residenceDate?: string;
  isQuickMoveIn: boolean;
  status: number; // 0 => Available, 1 => Sold, 2 => Under Construction
  planimetry: IImage[];
  video: IVideo[];
  videoLink: string[];
  images: IImage[];
  type?: IType;
  amenities: IAmenity[];
  units: IUnit[];
  logo?: IImage;
  price: number;
  specialOffer: number;
  specialOfferEndDate?: Date | null;
  side?: number | null; // 1 => Typical Tower Residence, 2 => Penthouses East, 3 => Penthouses West
  unitsSold: number;
  totalUnit: number;
  unitsAvailable: number;
  totalArea: number;
  numberOfBeds: number;
  bath: number;
  maxNumberOfBeds: number;
  maxBath: number;
  privateElevator: boolean;
  ceiling: boolean;
  outdoorLingingRoom: boolean;
  laundryRoom: boolean;
  convertibleDen: boolean;
  lockOutStudio: boolean;
  privatePool: boolean;
  homeAutomation: boolean;
  terraceBalcony: boolean;
  panoramicView: boolean;
  oceanView: boolean;
  lakeView: boolean;
  waterView: boolean;
  coveredGarage: boolean;
  gameRoom: boolean;
  spaTubs: boolean;
  rainShowers: boolean;
  privateGarden: boolean;
  bbqArea: boolean;
  isAmenity: boolean;
  infinityPool: boolean;
  washer: boolean;
  dryer: boolean;
  gym: boolean;
  assignedParking: boolean;
  staffRoom: boolean;
  fullyFurnished: boolean;
  mediaRoom: boolean;
  trayCeiling: boolean;
  carGarage: number;
  maxCarGarage: number;
  embededVideoLink?: string;
  exteriorImages: IExteriorImage[];
  digitalDelete: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export type IResidence = IProjectResidence;

// --------------------------------------------------------------------------------
// 2. Project Residence Schema
// --------------------------------------------------------------------------------

const ProjectResidenceSchema = new Schema<IProjectResidence>({
  project: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
  zone: { type: Schema.Types.ObjectId, ref: 'ProjectZone', default: null },
  residenceSlugTitle: { type: String, default: '' },
  title: { type: String, required: true, trim: true, default: '' },
  cnum: { type: String, default: '' },
  soldOut: { type: Boolean, default: false },
  location: { type: ResidenceLocationSchema },
  description: { type: String, default: '' },
  virtualTour: { type: String, default: '' },
  mVirtualTour: { type: String, default: '' },
  descriptionEN: { type: String, default: '' },
  descriptionES: { type: String, default: '' },
  descriptionPT: { type: String, default: '' },
  descriptionIT: { type: String, default: '' },
  descriptionDE: { type: String, default: '' },
  descriptionFR: { type: String, default: '' },
  descriptionHI: { type: String, default: '' },
  descriptionZH: { type: String, default: '' },
  residenceDate: { type: String, default: '' },
  isQuickMoveIn: { type: Boolean, default: false },
  status: { type: Number, enum: [0, 1, 2], default: 0 },
  planimetry: { type: [ImageSchema], default: [] },
  video: { type: [VideoSchema], default: [] },
  videoLink: { type: [String], default: [] },
  images: { type: [ImageSchema], default: [] },
  type: { type: TypeSchema },
  amenities: { type: [AmenitiesSchema], default: [] },
  units: { type: [UnitSchema], default: [] },
  logo: { type: ImageSchema },
  price: { type: Number, default: 0 },
  specialOffer: { type: Number, default: 0 },
  specialOfferEndDate: { type: Date, default: null },
  side: { type: Number, default: null, enum: [1, 2, 3, null] }, // 1.'Typical Tower Residence', 2.'Penthouses East', 3.'Penthouses West'
  unitsSold: { type: Number, default: 0 },
  totalUnit: { type: Number, default: 0 },
  unitsAvailable: { type: Number, default: 0 },
  totalArea: { type: Number, default: 0 },
  numberOfBeds: { type: Number, default: 0 },
  bath: { type: Number, default: 0 },
  maxNumberOfBeds: { type: Number, default: 0 },
  maxBath: { type: Number, default: 0 },
  privateElevator: { type: Boolean, default: false },
  ceiling: { type: Boolean, default: false },
  outdoorLingingRoom: { type: Boolean, default: false },
  laundryRoom: { type: Boolean, default: false },
  convertibleDen: { type: Boolean, default: false },
  lockOutStudio: { type: Boolean, default: false },
  privatePool: { type: Boolean, default: false },
  homeAutomation: { type: Boolean, default: false },
  terraceBalcony: { type: Boolean, default: false },
  panoramicView: { type: Boolean, default: false },
  oceanView: { type: Boolean, default: false },
  lakeView: { type: Boolean, default: false },
  waterView: { type: Boolean, default: false },
  coveredGarage: { type: Boolean, default: false },
  gameRoom: { type: Boolean, default: false },
  spaTubs: { type: Boolean, default: false },
  rainShowers: { type: Boolean, default: false },
  privateGarden: { type: Boolean, default: false },
  bbqArea: { type: Boolean, default: false },
  isAmenity: { type: Boolean, default: false },
  infinityPool: { type: Boolean, default: false },
  washer: { type: Boolean, default: false },
  dryer: { type: Boolean, default: false },
  gym: { type: Boolean, default: false },
  assignedParking: { type: Boolean, default: false },
  staffRoom: { type: Boolean, default: false },
  fullyFurnished: { type: Boolean, default: false },
  mediaRoom: { type: Boolean, default: false },
  trayCeiling: { type: Boolean, default: false },
  carGarage: { type: Number, default: 0 },
  maxCarGarage: { type: Number, default: 0 },
  embededVideoLink: { type: String, default: '' },
  exteriorImages: { type: [ExteriorImageSchema], default: [] },
  digitalDelete: { type: Boolean, default: false }
}, {
  timestamps: true,
  versionKey: false,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// --------------------------------------------------------------------------------
// 3. Database Indexes & Virtuals
// --------------------------------------------------------------------------------
ProjectResidenceSchema.index({ project: 1, status: 1 });
ProjectResidenceSchema.index({ project: 1, price: 1 });
ProjectResidenceSchema.index({ project: 1, zone: 1 });
ProjectResidenceSchema.index({ residenceSlugTitle: 1 });
ProjectResidenceSchema.index({ isQuickMoveIn: 1, price: 1 });

// Virtual Population for Associated HomeDesigns (Floor Plans)
ProjectResidenceSchema.virtual('homeDesigns', {
  ref: 'ProjectHomeDesign',
  localField: '_id',
  foreignField: 'properties._id'
});

export default model<IProjectResidence>('ProjectResidence', ProjectResidenceSchema);
