/** *****************************************************************************
 * Project Model
 * (Master Community / Tower / Development Model)
 ******************************************************************************/

import { Schema, model, Types } from 'mongoose';
import { LocationSchema, ILocation, ImageSchema, IImage, CitySchema, ICityInfo, VideoSchema, IVideo, DocumentSchema, IDocumentItem, LanguageSchema, ILanguageItem, AmenitiesSchema, IAmenity, ManagerSchema, IProjectManagerItem, PromotionSchema, IPromotion } from './Common';

// --------------------------------------------------------------------------------
// 1. Main Project Interface
// --------------------------------------------------------------------------------

export interface IProject {
  slugTitle: string;
  builder?: Types.ObjectId;
  manager?: Types.ObjectId;
  owner?: Types.ObjectId;
  lastUpdatedBy?: Types.ObjectId;
  managers: IProjectManagerItem[];
  title: string;
  dnum: string;
  snum: string;
  stateName: string;
  marketName: string;
  virtualTour: string;
  mVirtualTour: string;
  panoramicMap: string;
  isProjectVisiable: boolean;
  isProjectReviewed: number; // 1 => default, 2 => pending, 3 => success
  isShortTerm: boolean;
  isEb5Approved: boolean;
  isProjectOnline: boolean;
  isHideSoldUnit: boolean;
  homedesignTitle: string;
  location?: ILocation;
  description: string;
  descriptionEN?: string;
  descriptionES?: string;
  descriptionPT?: string;
  descriptionIT?: string;
  descriptionDE?: string;
  descriptionFR?: string;
  descriptionHI?: string;
  descriptionZH?: string;
  seoDescription?: string;
  seoDescriptionEN?: string;
  seoDescriptionES?: string;
  seoDescriptionPT?: string;
  seoDescriptionIT?: string;
  seoDescriptionDE?: string;
  seoDescriptionFR?: string;
  seoDescriptionHI?: string;
  seoDescriptionZH?: string;
  date: string;
  type: 'Residential' | 'Building' | 'Scattered Lots';
  projectType: number; // 1 => Residential, 2 => Building, 3 => Scattered Lots
  propertyDisplayMethod: 'marker' | 'grid';
  level: number; // 2, 3
  status: number; // 0 => inProgress, 1 => launched, 2 => finalized
  totalArea: number;
  subscriptionType: number; // 1 => Free, 2 => Premium, 3 => Pro, 4 => Processing
  prevSubscriptionType?: number;
  subscriptionTypeValue?: number;
  floors: number;
  source: string;
  unitsSold: number;
  totalUnit: number;
  followers: string[];
  images: IImage[];
  planimetry?: IImage;
  aboutCity?: ICityInfo;
  city?: Types.ObjectId;
  cityArea?: Types.ObjectId;
  picture?: IImage;
  logo?: IImage;
  video: IVideo[];
  documents: IDocumentItem[];
  agentDocuments: IDocumentItem[];
  supportedLanguage: string[];
  supportedLanguage1: ILanguageItem[];
  videoLink: string[];
  amenities: IAmenity[];
  builderEmail: string;
  builderWhatsappCode: string;
  builderPhoneCode: string;
  builderWhatsapp: string;
  builderPhone: string;
  interactiveMapLink: string;
  agentDescriptionEN?: string;
  agentDescriptionES?: string;
  agentDescriptionPT?: string;
  agentDescriptionFR?: string;
  agentDescriptionHI?: string;
  agentDescriptionZH?: string;
  agentDescriptionIT?: string;
  agentDescriptionDE?: string;
  embededVideoLink: string;
  digitalDelete: boolean;
  defaultSortValue: string;
  salesOfficeAgent: string;
  salesOfficeHours: string;
  promotions: IPromotion[];
  premiumVideoURL: string;
  interactiveSitePlan: string;
  cnumForNoCollection: string;
  createdAt?: Date;
  updatedAt?: Date;
}

// --------------------------------------------------------------------------------
// 2. Main Project Schema
// --------------------------------------------------------------------------------

const ProjectSchema = new Schema<IProject>({
  slugTitle: { type: String, default: '' },
  builder: { type: Schema.Types.ObjectId, ref: 'User' },
  manager: { type: Schema.Types.ObjectId, ref: 'User' },
  owner: { type: Schema.Types.ObjectId, ref: 'User' },
  lastUpdatedBy: { type: Schema.Types.ObjectId, ref: 'User' },
  managers: { type: [ManagerSchema], default: [] },
  title: { type: String, required: true, trim: true, default: '' },
  dnum: { type: String, default: '' },
  snum: { type: String, default: '' },
  stateName: { type: String, default: '' },
  marketName: { type: String, default: '' },
  virtualTour: { type: String, default: '' },
  mVirtualTour: { type: String, default: '' },
  panoramicMap: { type: String, default: '' },
  isProjectVisiable: { type: Boolean, default: true },
  isProjectReviewed: { type: Number, default: 1, enum: [1, 2, 3] },
  isShortTerm: { type: Boolean, default: false },
  isEb5Approved: { type: Boolean, default: false },
  isProjectOnline: { type: Boolean, default: false },
  isHideSoldUnit: { type: Boolean, default: true },
  homedesignTitle: { type: String, default: '' },
  location: { type: LocationSchema },
  description: { type: String, default: '' },
  descriptionEN: { type: String, default: '' },
  descriptionES: { type: String, default: '' },
  descriptionPT: { type: String, default: '' },
  descriptionIT: { type: String, default: '' },
  descriptionDE: { type: String, default: '' },
  descriptionFR: { type: String, default: '' },
  descriptionHI: { type: String, default: '' },
  descriptionZH: { type: String, default: '' },
  seoDescription: { type: String, default: '' },
  seoDescriptionEN: { type: String, default: '' },
  seoDescriptionES: { type: String, default: '' },
  seoDescriptionPT: { type: String, default: '' },
  seoDescriptionIT: { type: String, default: '' },
  seoDescriptionDE: { type: String, default: '' },
  seoDescriptionFR: { type: String, default: '' },
  seoDescriptionHI: { type: String, default: '' },
  seoDescriptionZH: { type: String, default: '' },
  date: { type: String, default: '' },
  type: { type: String, enum: ['Residential', 'Building', 'Scattered Lots'], default: 'Residential' },
  projectType: { type: Number, enum: [1, 2, 3], default: 1 },
  propertyDisplayMethod: { type: String, enum: ['marker', 'grid'], default: 'grid' },
  level: { type: Number, enum: [2, 3], default: 3 },
  status: { type: Number, enum: [0, 1, 2], default: 0 },
  totalArea: { type: Number, default: 0 },
  subscriptionType: { type: Number, enum: [1, 2, 3, 4], default: 1 },
  prevSubscriptionType: { type: Number, enum: [1, 2, 3, 4], default: 1 },
  subscriptionTypeValue: { type: Number, enum: [1, 2, 3, 4], default: 1 },
  floors: { type: Number, default: 0 },
  source: { type: String, default: '' },
  unitsSold: { type: Number, default: -1 },
  totalUnit: { type: Number, default: 0 },
  followers: { type: [String], default: [] },
  images: { type: [ImageSchema], default: [] },
  planimetry: { type: ImageSchema },
  aboutCity: { type: CitySchema },
  city: { type: Schema.Types.ObjectId, ref: 'City', default: undefined },
  cityArea: { type: Schema.Types.ObjectId, ref: 'Area', default: undefined },
  picture: { type: ImageSchema },
  logo: { type: ImageSchema },
  video: { type: [VideoSchema], default: [] },
  documents: { type: [DocumentSchema], default: [] },
  agentDocuments: { type: [DocumentSchema], default: [] },
  supportedLanguage: { type: [String], default: [] },
  supportedLanguage1: { type: [LanguageSchema], default: [] },
  videoLink: { type: [String], default: [] },
  amenities: { type: [AmenitiesSchema], default: [] },
  builderEmail: { type: String, default: '' },
  builderWhatsappCode: { type: String, default: '' },
  builderPhoneCode: { type: String, default: '' },
  builderWhatsapp: { type: String, default: '' },
  builderPhone: { type: String, default: '' },
  interactiveMapLink: { type: String, default: '' },
  agentDescriptionEN: { type: String, default: '' },
  agentDescriptionES: { type: String, default: '' },
  agentDescriptionPT: { type: String, default: '' },
  agentDescriptionFR: { type: String, default: '' },
  agentDescriptionHI: { type: String, default: '' },
  agentDescriptionZH: { type: String, default: '' },
  agentDescriptionIT: { type: String, default: '' },
  agentDescriptionDE: { type: String, default: '' },
  embededVideoLink: { type: String, default: '' },
  digitalDelete: { type: Boolean, default: false },
  defaultSortValue: { type: String, default: '' },
  salesOfficeAgent: { type: String, default: '' },
  salesOfficeHours: { type: String, default: '' },
  promotions: { type: [PromotionSchema], default: [] },
  premiumVideoURL: { type: String, default: '' },
  interactiveSitePlan: { type: String, default: '' },
  cnumForNoCollection: { type: String, default: '' }
}, { timestamps: true, versionKey: false, toJSON: { virtuals: true }, toObject: { virtuals: true }});

// --------------------------------------------------------------------------------
// 3. Virtual Relations (For seamless child querying)
// --------------------------------------------------------------------------------

ProjectSchema.virtual('zones', {
  ref: 'ProjectZone',
  localField: '_id',
  foreignField: 'project'
});

ProjectSchema.virtual('homeDesigns', {
  ref: 'ProjectHomeDesign',
  localField: '_id',
  foreignField: 'project'
});

ProjectSchema.virtual('buildings', {
  ref: 'ProjectBuilding',
  localField: '_id',
  foreignField: 'project'
});

ProjectSchema.virtual('residences', {
  ref: 'ProjectResidence',
  localField: '_id',
  foreignField: 'project'
});

// --------------------------------------------------------------------------------
// 4. Database Indexes
// --------------------------------------------------------------------------------
ProjectSchema.index({ location: '2dsphere' });
ProjectSchema.index({ slugTitle: 1 });
ProjectSchema.index({ status: 1, isProjectOnline: 1, isProjectVisiable: 1 });
ProjectSchema.index({ builder: 1, digitalDelete: 1 });
ProjectSchema.index({ city: 1, digitalDelete: 1 });

export default model<IProject>('Project', ProjectSchema);

