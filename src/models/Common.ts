/** *****************************************************************************
 * Shared Common Subdocuments & Types
 ******************************************************************************/

import { Schema, Types } from 'mongoose';

export interface ITagData {
  zoneId?: string;
  zoneTitle?: string;
  zoneDescription?: string;
  unitsSold?: number;
  totalUnit?: number;
  totalArea?: number;
  price?: number;
  isAmenity?: boolean;
  zoneDate?: string;
  zoneStatus?: string;
}

export interface ITag {
  x: number;
  y: number;
  data?: ITagData;
}

export interface IType {
  key: number;
  value: string;
}

export interface IUnit {
  name: string;
  type?: IType;
  noOfBeds?: string;
  noOfBaths?: string;
  maxNoOfBeds?: string;
  maxNoOfBaths?: string;
  underConstruction?: boolean;
  quickMoveIn?: boolean;
  price?: number;
  newPrice?: number;
  totalUnits?: number;
  sold?: number;
  info?: string;
}

export interface IImage {
  original: string;
  large: string;
  isDefault?: boolean;
  name?: string;
  tags?: ITag[];
}

export interface IDocumentItem {
  url: string;
  name: string;
  fileType?: string;
  tabTitle?: string;
}

export interface IExteriorImage {
  url: string;
  name: string;
}

export interface IVideo {
  original: string;
}

export interface ILocation {
  type: string;
  location?: string;
  coordinates: number[]; // [lng, lat]
  state?: string;
  city?: string;
  county?: string;
  country?: string;
  countryShortName?: string;
  stateShortName?: string;
  zipCode?: string;
  zipCode1?: string;
}

export interface IResidenceLocation {
  location?: string;
  coordinates: number[]; // [lng, lat]
}

export interface ICityInfo {
  title?: string;
  description?: string;
  descriptionEN?: string;
  descriptionES?: string;
  descriptionPT?: string;
  descriptionIT?: string;
  descriptionDE?: string;
  descriptionFR?: string;
  descriptionHI?: string;
  descriptionZH?: string;
  images?: IImage[];
}

export interface IAmenity {
  name: string;
  status?: number; // 0 => underConstruction, 1 => comingSoon, 2 => completed
  icon?: string;
  isSelected?: boolean;
}

export interface ILanguageItem {
  name: string;
  isChecked?: boolean;
}

export interface IProjectManagerItem {
  managerId: string;
  name: string;
}

export interface IPromotion {
  promoType?: string;
  promoHeadline?: string;
  promoDescription?: string;
  promoStartDate?: string;
  promoEndDate?: string;
  promoURL?: string;
}

export interface IHomeDesignProperty {
  _id: string | Types.ObjectId;
  title: string;
}

export const TagDataSchema = new Schema<ITagData>({
  zoneId: { type: String, default: '' },
  zoneTitle: { type: String, default: '' },
  zoneDescription: { type: String, default: '' },
  unitsSold: { type: Number, default: 0 },
  totalUnit: { type: Number, default: 0 },
  totalArea: { type: Number, default: 0 },
  price: { type: Number, default: 0 },
  isAmenity: { type: Boolean, default: false },
  zoneDate: { type: String, default: '' },
  zoneStatus: { type: String, default: '' }
}, { _id: false });

export const TagSchema = new Schema<ITag>({
  x: { type: Number, default: 0 },
  y: { type: Number, default: 0 },
  data: { type: TagDataSchema }
}, { _id: false });

export const TypeSchema = new Schema<IType>({
  key: { type: Number, default: 1 },
  value: { type: String, default: 'Single Family Home' }
}, { _id: false });

export const UnitSchema = new Schema<IUnit>({
  name: { type: String, default: '' },
  type: { type: TypeSchema },
  noOfBeds: { type: String, default: '' },
  noOfBaths: { type: String, default: '' },
  maxNoOfBeds: { type: String, default: '' },
  maxNoOfBaths: { type: String, default: '' },
  underConstruction: { type: Boolean, default: false },
  quickMoveIn: { type: Boolean, default: true },
  price: { type: Number, default: 0 },
  newPrice: { type: Number, default: 0 },
  totalUnits: { type: Number, default: 0 },
  sold: { type: Number, default: 0 },
  info: { type: String, default: '' }
}, { _id: false });

export const ImageSchema = new Schema<IImage>({
  original: { type: String, default: '' },
  large: { type: String, default: '' },
  isDefault: { type: Boolean, default: false },
  name: { type: String, default: '' },
  tags: { type: [TagSchema], default: [] }
}, { _id: false });

export const DocumentSchema = new Schema<IDocumentItem>({
  url: { type: String, default: '' },
  name: { type: String, default: '' },
  fileType: { type: String, default: '' },
  tabTitle: { type: String, default: '' }
}, { _id: false });

export const ExteriorImageSchema = new Schema<IExteriorImage>({
  url: { type: String, default: '' },
  name: { type: String, default: '' }
}, { _id: false });

export const VideoSchema = new Schema<IVideo>({
  original: { type: String, default: '' }
}, { _id: false });

export const LocationSchema = new Schema<ILocation>({
  type: { type: String, default: 'Point' },
  location: { type: String, default: '' },
  coordinates: { type: [Number], default: [0, 0] },
  state: { type: String, default: '' },
  city: { type: String, default: '' },
  county: { type: String, default: '' },
  country: { type: String, default: '' },
  countryShortName: { type: String, default: '' },
  stateShortName: { type: String, default: '' },
  zipCode: { type: String, default: '' },
  zipCode1: { type: String, default: '' }
}, { _id: false });

export const ResidenceLocationSchema = new Schema<IResidenceLocation>({
  location: { type: String, default: '' },
  coordinates: { type: [Number], default: [0, 0] }
}, { _id: false });

export const CitySchema = new Schema<ICityInfo>({
  title: { type: String, default: '' },
  description: { type: String, default: '' },
  descriptionEN: { type: String, default: '' },
  descriptionES: { type: String, default: '' },
  descriptionPT: { type: String, default: '' },
  descriptionIT: { type: String, default: '' },
  descriptionDE: { type: String, default: '' },
  descriptionFR: { type: String, default: '' },
  descriptionHI: { type: String, default: '' },
  descriptionZH: { type: String, default: '' },
  images: { type: [ImageSchema], default: [] }
}, { _id: false });

export const AmenitiesSchema = new Schema<IAmenity>({
  name: { type: String, default: '' },
  status: { type: Number, enum: [0, 1, 2], default: 0 },
  icon: { type: String, default: '' },
  isSelected: { type: Boolean, default: false }
}, { _id: false });

export const LanguageSchema = new Schema<ILanguageItem>({
  name: { type: String, default: '' },
  isChecked: { type: Boolean, default: false }
}, { _id: false });

export const ManagerSchema = new Schema<IProjectManagerItem>({
  managerId: { type: String, default: '' },
  name: { type: String, default: '' }
}, { _id: false });

export const PromotionSchema = new Schema<IPromotion>({
  promoType: { type: String, default: '' },
  promoHeadline: { type: String, default: '' },
  promoDescription: { type: String, default: '' },
  promoStartDate: { type: String, default: '' },
  promoEndDate: { type: String, default: '' },
  promoURL: { type: String, default: '' }
}, { _id: false });

export const HomeDesignPropertySchema = new Schema<IHomeDesignProperty>({
  _id: { type: Schema.Types.Mixed, default: null },
  title: { type: String, default: '' }
}, { _id: false });
