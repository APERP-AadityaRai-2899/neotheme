/** *****************************************************************************
 * Project Building Model
 * (Represents Towers / Multi-Unit Buildings in a Project or Zone)
 ******************************************************************************/

import { Schema, model, Types } from 'mongoose';
import { ImageSchema, IImage, VideoSchema, IVideo, AmenitiesSchema, IAmenity, TypeSchema, IType, UnitSchema, IUnit, LocationSchema, ILocation, ExteriorImageSchema, IExteriorImage } from './Common';

// --------------------------------------------------------------------------------
// 1. Project Building Interface
// --------------------------------------------------------------------------------

export interface IProjectBuilding {
  project: Types.ObjectId;
  zone?: Types.ObjectId;
  buildingSlugTitle: string;
  title: string;
  cnum?: string;
  soldOut: boolean;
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
  specialOffer: number;
  specialOfferEndDate?: Date | null;
  totalArea: number;
  location?: ILocation;
  type?: IType;
  side?: number | null; // 1 => North Face, 2 => South Face, 3 => Front Face
  buildingDate?: string;
  status: number; // 0 => Available, 1 => Sold, 2 => Under Construction
  images: IImage[];
  video: IVideo[];
  videoLink: string[];
  amenities: IAmenity[];
  planimetry: IImage[];
  units: IUnit[];
  unitsAvailable: number;
  unitsSold: number;
  totalUnit: number;
  price: number;
  numberOfBeds: number;
  bath: number;
  maxNumberOfBeds: number;
  maxBath: number;
  isQuickMoveIn: boolean;
  privateElevator: boolean;
  ceiling: boolean;
  outdoorLingingRoom: boolean;
  laundryRoom: boolean;
  convertibleDen: boolean;
  lockOutStudio: boolean;
  logo?: IImage;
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

export type IBuilding = IProjectBuilding;

// --------------------------------------------------------------------------------
// 2. Project Building Schema
// --------------------------------------------------------------------------------

const ProjectBuildingSchema = new Schema<IProjectBuilding>({
  project: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
  zone: { type: Schema.Types.ObjectId, ref: 'ProjectZone', default: null },
  buildingSlugTitle: { type: String, default: '' },
  title: { type: String, required: true, trim: true, default: '' },
  cnum: { type: String, default: '' },
  soldOut: { type: Boolean, default: false },
  description: { type: String, default: '' },
  virtualTour: { type: String, default: '' },
  mVirtualTour: { type: String, default: '' },
  descriptionEN: { type: String, default: '' },
  specialOffer: { type: Number, default: 0 },
  specialOfferEndDate: { type: Date, default: null },
  descriptionES: { type: String, default: '' },
  descriptionPT: { type: String, default: '' },
  descriptionIT: { type: String, default: '' },
  descriptionDE: { type: String, default: '' },
  descriptionFR: { type: String, default: '' },
  descriptionHI: { type: String, default: '' },
  descriptionZH: { type: String, default: '' },
  totalArea: { type: Number, default: 0 },
  location: { type: LocationSchema },
  type: { type: TypeSchema },
  side: { type: Number, default: null, enum: [1, 2, 3, null] },
  buildingDate: { type: String, default: '' },
  status: { type: Number, enum: [0, 1, 2], default: 0 },
  images: { type: [ImageSchema], default: [] },
  video: { type: [VideoSchema], default: [] },
  videoLink: { type: [String], default: [] },
  amenities: { type: [AmenitiesSchema], default: [] },
  planimetry: { type: [ImageSchema], default: [] },
  units: { type: [UnitSchema], default: [] },
  unitsAvailable: { type: Number, default: 0 },
  unitsSold: { type: Number, default: 0 },
  totalUnit: { type: Number, default: 0 },
  price: { type: Number, default: 0 },
  numberOfBeds: { type: Number, default: 0 },
  bath: { type: Number, default: 0 },
  maxNumberOfBeds: { type: Number, default: 0 },
  maxBath: { type: Number, default: 0 },
  isQuickMoveIn: { type: Boolean, default: false },
  privateElevator: { type: Boolean, default: false },
  ceiling: { type: Boolean, default: false },
  outdoorLingingRoom: { type: Boolean, default: false },
  laundryRoom: { type: Boolean, default: false },
  convertibleDen: { type: Boolean, default: false },
  lockOutStudio: { type: Boolean, default: false },
  logo: { type: ImageSchema },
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
}, { timestamps: true, versionKey: false, toJSON: { virtuals: true }, toObject: { virtuals: true }});

// --------------------------------------------------------------------------------
// 3. Database Indexes & Virtuals
// --------------------------------------------------------------------------------
ProjectBuildingSchema.index({ project: 1, status: 1 });
ProjectBuildingSchema.index({ zone: 1, digitalDelete: 1 });
ProjectBuildingSchema.index({ buildingSlugTitle: 1 });
ProjectBuildingSchema.index({ price: 1 });

// Virtual Population for Associated HomeDesigns (Floor Plans)
ProjectBuildingSchema.virtual('homeDesigns', { ref: 'ProjectHomeDesign', localField: '_id', foreignField: 'properties._id' });

export default model<IProjectBuilding>('ProjectBuilding', ProjectBuildingSchema);
