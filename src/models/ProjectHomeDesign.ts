/** *****************************************************************************
 * Project HomeDesign Model
 * (Represents Floor Plans, Architectural Models, & Model Homes)
 ******************************************************************************/

import { Schema, model, Types } from 'mongoose';
import { ImageSchema, IImage, VideoSchema, IVideo, AmenitiesSchema, IAmenity, TypeSchema, IType, UnitSchema, IUnit, ResidenceLocationSchema, IResidenceLocation, ExteriorImageSchema, IExteriorImage, HomeDesignPropertySchema, IHomeDesignProperty } from './Common';

// --------------------------------------------------------------------------------
// 1. Project HomeDesign Interface
// --------------------------------------------------------------------------------

export interface IProjectHomeDesign {
  project: Types.ObjectId;
  homeDesignSlugTitle: string;
  pnum?: string;
  isShowProject: boolean;
  soldOut: boolean;
  zones: Types.ObjectId[];
  properties: IHomeDesignProperty[];
  title: string;
  name: string;
  location?: IResidenceLocation;
  description: string;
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
  isQuickMoveIn: boolean;
  virtualTour?: string;
  mVirtualTour?: string;
  interactiveFloorplan?: string;
  homedesignDate?: string;
  status: number; // 0 => Under Construction, 1 => Pre Construction, 2 => Available
  planimetry: IImage[];
  video: IVideo[];
  videoLink: string[];
  images: IImage[];
  type?: IType;
  amenities: IAmenity[];
  units: IUnit[];
  logo?: IImage;
  price: number;
  side?: number | null; // 1 => Typical Tower Residence, 2 => Penthouses East, 3 => Penthouses West
  unitsSold: number;
  totalUnit: number;
  unitsAvailable: number;
  totalArea: number;
  numberOfBeds: string;
  bath: string;
  maxNumberOfBeds: string;
  maxBath: string;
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

export type IHomeDesign = IProjectHomeDesign;

// --------------------------------------------------------------------------------
// 2. Project HomeDesign Schema
// --------------------------------------------------------------------------------

const ProjectHomeDesignSchema = new Schema<IProjectHomeDesign>({
  project: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
  homeDesignSlugTitle: { type: String, default: '' },
  pnum: { type: String, default: '' },
  isShowProject: { type: Boolean, default: false },
  soldOut: { type: Boolean, default: false },
  zones: { type: [{ type: Schema.Types.ObjectId, ref: 'ProjectZone' }], default: [] },
  properties: { type: [HomeDesignPropertySchema], default: [] },
  title: { type: String, required: true, trim: true, default: '' },
  name: { type: String, default: '' },
  location: { type: ResidenceLocationSchema },
  description: { type: String, default: '' },
  descriptionEN: { type: String, default: '' },
  descriptionES: { type: String, default: '' },
  descriptionPT: { type: String, default: '' },
  descriptionIT: { type: String, default: '' },
  descriptionDE: { type: String, default: '' },
  descriptionFR: { type: String, default: '' },
  descriptionHI: { type: String, default: '' },
  descriptionZH: { type: String, default: '' },
  specialOffer: { type: Number, default: 0 },
  specialOfferEndDate: { type: Date, default: null },
  isQuickMoveIn: { type: Boolean, default: false },
  virtualTour: { type: String, default: '' },
  mVirtualTour: { type: String, default: '' },
  interactiveFloorplan: { type: String, default: '' },
  homedesignDate: { type: String, default: '' },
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
  side: { type: Number, default: null, enum: [1, 2, 3, null] },
  unitsSold: { type: Number, default: 0 },
  totalUnit: { type: Number, default: 0 },
  unitsAvailable: { type: Number, default: 0 },
  totalArea: { type: Number, default: 0 },
  numberOfBeds: { type: String, default: '' },
  bath: { type: String, default: '' },
  maxNumberOfBeds: { type: String, default: '' },
  maxBath: { type: String, default: '' },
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
}, { timestamps: true, versionKey: false, toJSON: { virtuals: true }, toObject: { virtuals: true }});

// --------------------------------------------------------------------------------
// 3. Database Indexes
// --------------------------------------------------------------------------------
ProjectHomeDesignSchema.index({ project: 1, status: 1 });
ProjectHomeDesignSchema.index({ project: 1, price: 1 });
ProjectHomeDesignSchema.index({ project: 1, numberOfBeds: 1 });
ProjectHomeDesignSchema.index({ zones: 1 });
ProjectHomeDesignSchema.index({ 'properties._id': 1 });
ProjectHomeDesignSchema.index({ homeDesignSlugTitle: 1 });
ProjectHomeDesignSchema.index({ isQuickMoveIn: 1, price: 1 });

export default model<IProjectHomeDesign>('ProjectHomeDesign', ProjectHomeDesignSchema);
