/** *****************************************************************************
 * IframeSearchAnalytics Model
 * (Tracks search queries and filter criteria executed inside agent iFrames)
 ******************************************************************************/

import { Schema, model } from 'mongoose';

export interface IIframeSearchAnalytics {
  agent: string;
  searchNumber: number;
  stateCounty: string;
  address: string;
  domain: string;
  lat: string;
  lng: string;
  searchByDistance: string;
  status: string;
  price: string;
  sortedBy: string;
  isQuickMoveIn: boolean;
  noOfBed: string;
  noOfBath: string;
  maxNoOfBeds: string;
  maxNoOfBath: string;
  propertyType: string;
  builderName: string;
  builderId: string;
  isShortTerms: boolean;
  isEb5Approved: boolean;
  homeFeatures: string;
  communityAmenities: string;
  digitalDelete: boolean;
  userIp: string;
  userCity: string;
  userContinent: string;
  userPostalcode: string;
  userCountry: string;
  userCountryCode: string;
  userBrowser: string;
  userOS: string;
  userPlatform: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const IframeSearchAnalyticsSchema = new Schema<IIframeSearchAnalytics>({
  agent: { type: String, default: '', trim: true },
  searchNumber: { type: Number, default: 0 },
  stateCounty: { type: String, default: '', trim: true },
  address: { type: String, default: '', trim: true },
  domain: { type: String, default: '', trim: true },
  lat: { type: String, default: '', trim: true },
  lng: { type: String, default: '', trim: true },
  searchByDistance: { type: String, default: '', trim: true },
  status: { type: String, default: '', trim: true },
  price: { type: String, default: '', trim: true },
  sortedBy: { type: String, default: '', trim: true },
  isQuickMoveIn: { type: Boolean, default: false },
  noOfBed: { type: String, default: '', trim: true },
  noOfBath: { type: String, default: '', trim: true },
  maxNoOfBeds: { type: String, default: '', trim: true },
  maxNoOfBath: { type: String, default: '', trim: true },
  propertyType: { type: String, default: '', trim: true },
  builderName: { type: String, default: '', trim: true },
  builderId: { type: String, default: '', trim: true },
  isShortTerms: { type: Boolean, default: false },
  isEb5Approved: { type: Boolean, default: false },
  homeFeatures: { type: String, default: '', trim: true },
  communityAmenities: { type: String, default: '', trim: true },
  digitalDelete: { type: Boolean, default: false },
  userIp: { type: String, default: '', trim: true },
  userCity: { type: String, default: '', trim: true },
  userContinent: { type: String, default: '', trim: true },
  userPostalcode: { type: String, default: '', trim: true },
  userCountry: { type: String, default: '', trim: true },
  userCountryCode: { type: String, default: '', trim: true },
  userBrowser: { type: String, default: '', trim: true },
  userOS: { type: String, default: '', trim: true },
  userPlatform: { type: String, default: '', trim: true }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
IframeSearchAnalyticsSchema.index({ agent: 1, createdAt: -1 });
IframeSearchAnalyticsSchema.index({ domain: 1, createdAt: -1 });
IframeSearchAnalyticsSchema.index({ builderId: 1, createdAt: -1 });
IframeSearchAnalyticsSchema.index({ digitalDelete: 1, createdAt: -1 });

export default model<IIframeSearchAnalytics>('IframeSearchAnalytics', IframeSearchAnalyticsSchema);
