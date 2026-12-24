import dotenv from 'dotenv';
dotenv.config({ quiet: true });
import mongoose, { Types } from 'mongoose';
import fs from 'fs';
import path from 'path';
import { toObjectId, parseDate, getLatestDate, parseNumber, parseBoolean, CollectionStats } from './helpers';

/**
 * --------------------------------------------------------------------------------
 * Projects & Sub-Entities Migration Pipeline
 * --------------------------------------------------------------------------------
 * Normalizes old monolithic newprojects documents into 5 clean collections:
 *  1. projects
 *  2. zones
 *  3. homedesigns
 *  4. buildings (Level 2 & Level 3)
 *  5. residences (Level 2 & Level 3)
 */

const OLD_DB_URI = process.env.OLD_MONGO_URI || 'mongodb://127.0.0.1:27017/neo-db';
const NEW_DB_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/neo_app';
const BATCH_SIZE = 500;

// --------------------------------------------------------------------------------
// 1. Subdocument Transformers
// --------------------------------------------------------------------------------

export function transformLocation(loc?: Record<string, any>): Record<string, any> | undefined {
  if (!loc) return undefined;
  const coords = Array.isArray(loc.coordinates) && loc.coordinates.length >= 2 ? [parseNumber(loc.coordinates[0], 0)!, parseNumber(loc.coordinates[1], 0)!] : [0, 0];

  return {
    type: loc.type || 'Point',
    location: loc.location || '',
    coordinates: coords,
    state: loc.state || '',
    city: loc.city || '',
    county: loc.county || '',
    country: loc.country || '',
    countryShortName: loc.countryShortName || '',
    stateShortName: loc.stateShortName || '',
    zipCode: loc.zipCode || '',
    zipCode1: loc.zipCode1 || ''
  };
}

export function transformResidenceLocation(loc?: Record<string, any>): Record<string, any> | undefined {
  if (!loc) return undefined;
  const coords = Array.isArray(loc.coordinates) && loc.coordinates.length >= 2 ? [parseNumber(loc.coordinates[0], 0)!, parseNumber(loc.coordinates[1], 0)!] : [0, 0];
  return {
    location: loc.location || '',
    coordinates: coords
  };
}

export function transformImages(images?: any[]): Record<string, any>[] {
  if (!Array.isArray(images)) return [];
  return images.map(img => ({
    original: img?.original || '',
    large: img?.large || '',
    isDefault: parseBoolean(img?.isDefault, false),
    name: img?.name || '',
    tags: Array.isArray(img?.tags) ? img.tags.map((t: any) => ({ x: parseNumber(t?.x, 0)!, y: parseNumber(t?.y, 0)!, data: t?.data ? { zoneId: t.data.zoneId || '', zoneTitle: t.data.zoneTitle || '', zoneDescription: t.data.zoneDescription || '', unitsSold: parseNumber(t.data.unitsSold, 0)!, totalUnit: parseNumber(t.data.totalUnit, 0)!, totalArea: parseNumber(t.data.totalArea, 0)!, price: parseNumber(t.data.price, 0)!, isAmenity: parseBoolean(t.data.isAmenity, false), zoneDate: t.data.zoneDate || '', zoneStatus: t.data.zoneStatus || '' } : undefined })) : []
  }));
}

export function transformSingleImage(img?: Record<string, any>): Record<string, any> | undefined {
  if (!img || typeof img !== 'object') return undefined;
  if (!img.original && !img.large && !img.name) return undefined;

  return {
    original: img.original || '',
    large: img.large || '',
    isDefault: parseBoolean(img.isDefault, false),
    name: img.name || '',
    tags: Array.isArray(img.tags) ? img.tags.map((t: any) => ({
      x: parseNumber(t?.x, 0)!, y: parseNumber(t?.y, 0)!, data: t?.data ? {
        zoneId: t.data.zoneId || '',
        zoneTitle: t.data.zoneTitle || '',
        zoneDescription: t.data.zoneDescription || '',
        unitsSold: parseNumber(t.data.unitsSold, 0)!,
        totalUnit: parseNumber(t.data.totalUnit, 0)!,
        totalArea: parseNumber(t.data.totalArea, 0)!,
        price: parseNumber(t.data.price, 0)!,
        isAmenity: parseBoolean(t.data.isAmenity, false),
        zoneDate: t.data.zoneDate || '',
        zoneStatus: t.data.zoneStatus || ''
      }
        : undefined
    }))
      : []
  };
}

export function transformVideos(videos?: any[]): Record<string, any>[] {
  if (!Array.isArray(videos)) return [];
  return videos.map(v => ({ original: v?.original || '' }));
}

export function transformDocuments(docs?: any[]): Record<string, any>[] {
  if (!Array.isArray(docs)) return [];
  return docs.map(d => ({
    url: d?.url || '',
    name: d?.name || '',
    fileType: d?.fileType || '',
    tabTitle: d?.tabTitle || ''
  }));
}

export function transformExteriorImages(imgs?: any[]): Record<string, any>[] {
  if (!Array.isArray(imgs)) return [];
  return imgs.map(i => ({ url: i?.url || '', name: i?.name || '' }));
}

export function transformAmenities(amenities?: any[]): Record<string, any>[] {
  if (!Array.isArray(amenities)) return [];
  return amenities.map(a => ({
    name: a?.name || '',
    status: parseNumber(a?.status, 0)!,
    icon: a?.icon || '',
    isSelected: parseBoolean(a?.isSelected, false)
  }));
}

export function transformType(t?: Record<string, any>): Record<string, any> | undefined {
  if (!t) return undefined;
  return {
    key: parseNumber(t.key, 1)!,
    value: t.value || 'Single Family Home'
  };
}

export function transformUnits(units?: any[]): Record<string, any>[] {
  if (!Array.isArray(units)) return [];
  return units.map(u => ({
    name: u?.name || '',
    type: transformType(u?.type),
    noOfBeds: u?.noOfBeds || '',
    noOfBaths: u?.noOfBaths || '',
    maxNoOfBeds: u?.maxNoOfBeds || '',
    maxNoOfBaths: u?.maxNoOfBaths || '',
    underConstruction: parseBoolean(u?.underConstruction, false),
    quickMoveIn: parseBoolean(u?.quickMoveIn, true),
    price: parseNumber(u?.price, 0)!,
    newPrice: parseNumber(u?.newPrice, 0)!,
    totalUnits: parseNumber(u?.totalUnits, 0)!,
    sold: parseNumber(u?.sold, 0)!,
    info: u?.info || ''
  }));
}

export function transformPromotions(promos?: any[]): Record<string, any>[] {
  if (!Array.isArray(promos)) return [];
  return promos.map(p => ({
    promoType: p?.promoType || '',
    promoHeadline: p?.promoHeadline || '',
    promoDescription: p?.promoDescription || '',
    promoStartDate: p?.promoStartDate || '',
    promoEndDate: p?.promoEndDate || '',
    promoURL: p?.promoURL || ''
  }));
}

export function transformAboutCity(c?: Record<string, any>): Record<string, any> | undefined {
  if (!c) return undefined;
  return {
    title: c.title || '',
    description: c.description || '',
    descriptionEN: c.descriptionEN || '',
    descriptionES: c.descriptionES || '',
    descriptionPT: c.descriptionPT || '',
    descriptionIT: c.descriptionIT || '',
    descriptionDE: c.descriptionDE || '',
    descriptionFR: c.descriptionFR || '',
    descriptionHI: c.descriptionHI || '',
    descriptionZH: c.descriptionZH || '',
    images: transformImages(c.images)
  };
}

// --------------------------------------------------------------------------------
// 2. Entity Transformers
// --------------------------------------------------------------------------------

/**
 * Master Project Transformer
 */
export function transformProject(old: Record<string, any>): Record<string, any> {
  const docId = toObjectId(old._id) || new Types.ObjectId();
  const fallbackDate = docId.getTimestamp() || new Date();
  const createdAtDate = parseDate(old.createdAt || old.created_at, fallbackDate)!;
  const updatedAtDate = getLatestDate(old.updated_at, old.updatedAt) || createdAtDate;

  return {
    _id: docId,
    slugTitle: old.slugTitle || '',
    builder: toObjectId(old.builder),
    manager: toObjectId(old.manager),
    owner: toObjectId(old.owner),
    lastUpdatedBy: toObjectId(old.lastUpdatedBy),
    managers: Array.isArray(old.managers) ? old.managers.map((m: any) => ({ managerId: m?.managerId || '', name: m?.name || '' })) : [],
    title: (old.title || '').trim(),
    dnum: old.dnum || '',
    snum: old.snum || '',
    stateName: old.stateName || '',
    marketName: old.marketName || '',
    virtualTour: old.virtualTour || '',
    mVirtualTour: old.mVirtualTour || '',
    panoramicMap: old.panoramicMap || '',
    isProjectVisiable: parseBoolean(old.isProjectVisiable, true),
    isProjectReviewed: parseNumber(old.isProjectReviewed, 1)!,
    isShortTerm: parseBoolean(old.isShortTerm, false),
    isEb5Approved: parseBoolean(old.isEb5Approved, false),
    isProjectOnline: parseBoolean(old.isProjectOnline, false),
    isHideSoldUnit: parseBoolean(old.isHideSoldUnit, true),
    homedesignTitle: old.homedesignTitle || '',
    location: transformLocation(old.location),
    description: old.description || '',
    descriptionEN: old.descriptionEN || '',
    descriptionES: old.descriptionES || '',
    descriptionPT: old.descriptionPT || '',
    descriptionIT: old.descriptionIT || '',
    descriptionDE: old.descriptionDE || '',
    descriptionFR: old.descriptionFR || '',
    descriptionHI: old.descriptionHI || '',
    descriptionZH: old.descriptionZH || '',
    seoDescription: old.seoDescription || '',
    seoDescriptionEN: old.seoDescriptionEN || '',
    seoDescriptionES: old.seoDescriptionES || '',
    seoDescriptionPT: old.seoDescriptionPT || '',
    seoDescriptionIT: old.seoDescriptionIT || '',
    seoDescriptionDE: old.seoDescriptionDE || '',
    seoDescriptionFR: old.seoDescriptionFR || '',
    seoDescriptionHI: old.seoDescriptionHI || '',
    seoDescriptionZH: old.seoDescriptionZH || '',
    date: old.date || '',
    type: ['Residential', 'Building', 'Scattered Lots'].includes(old.type) ? old.type : 'Residential',
    projectType: parseNumber(old.projectType, 1)!,
    propertyDisplayMethod: old.propertyDisplayMethod === 'marker' ? 'marker' : 'grid',
    level: parseNumber(old.level, 3)!,
    status: parseNumber(old.status, 0)!,
    totalArea: parseNumber(old.totalArea, 0)!,
    subscriptionType: parseNumber(old.subscriptionType, 1)!,
    prevSubscriptionType: parseNumber(old.prevSubscriptionType, 1)!,
    subscriptionTypeValue: parseNumber(old.subscriptionTypeValue, 1)!,
    floors: parseNumber(old.floors, 0)!,
    source: old.source || '',
    unitsSold: parseNumber(old.unitsSold, -1)!,
    totalUnit: parseNumber(old.totalUnit, 0)!,
    followers: Array.isArray(old.followers) ? old.followers : [],
    images: transformImages(old.images),
    planimetry: transformSingleImage(old.planimetry),
    aboutCity: transformAboutCity(old.aboutCity),
    city: toObjectId(old.city) || undefined,
    cityArea: toObjectId(old.cityArea) || undefined,
    picture: transformSingleImage(old.picture),
    logo: transformSingleImage(old.logo),
    video: transformVideos(old.video),
    documents: transformDocuments(old.documents),
    agentDocuments: transformDocuments(old.agentDocuments),
    supportedLanguage: Array.isArray(old.supportedLanguage) ? old.supportedLanguage : [],
    supportedLanguage1: Array.isArray(old.supportedLanguage1) ? old.supportedLanguage1.map((l: any) => ({ name: l?.name || '', isChecked: parseBoolean(l?.isChecked, false) })) : [],
    videoLink: Array.isArray(old.videoLink) ? old.videoLink : [],
    amenities: transformAmenities(old.amenities),
    builderEmail: old.builderEmail || '',
    builderWhatsappCode: old.builderWhatsappCode || '',
    builderPhoneCode: old.builderPhoneCode || '',
    builderWhatsapp: old.builderWhatsapp || '',
    builderPhone: old.builderPhone || '',
    interactiveMapLink: old.interactiveMapLink || '',
    agentDescriptionEN: old.agentDescriptionEN || '',
    agentDescriptionES: old.agentDescriptionES || '',
    agentDescriptionPT: old.agentDescriptionPT || '',
    agentDescriptionFR: old.agentDescriptionFR || '',
    agentDescriptionHI: old.agentDescriptionHI || '',
    agentDescriptionZH: old.agentDescriptionZH || '',
    agentDescriptionIT: old.agentDescriptionIT || '',
    agentDescriptionDE: old.agentDescriptionDE || '',
    embededVideoLink: old.embededVideoLink || '',
    digitalDelete: parseBoolean(old.digitalDelete, false),
    defaultSortValue: old.defaultSortValue || '',
    salesOfficeAgent: old.salesOfficeAgent || '',
    salesOfficeHours: old.salesOfficeHours || '',
    promotions: transformPromotions(old.promotions),
    premiumVideoURL: old.premiumVideoURL || '',
    interactiveSitePlan: old.interactiveSitePlan || '',
    cnumForNoCollection: old.cnumForNoCollection || '',
    createdAt: createdAtDate,
    updatedAt: updatedAtDate
  };
}

/**
 * Zone Transformer
 */
export function transformZone(old: Record<string, any>, projectId: Types.ObjectId): Record<string, any> {
  const docId = toObjectId(old._id) || new Types.ObjectId();
  const fallbackDate = docId.getTimestamp() || new Date();
  const createdAtDate = parseDate(old.createdAt || old.created_at, fallbackDate)!;
  const updatedAtDate = getLatestDate(old.updated_at, old.updatedAt) || createdAtDate;

  return {
    _id: docId,
    project: projectId,
    zoneSlugTitle: old.zoneSlugTitle || '',
    title: (old.title || '').trim(),
    description: old.description || '',
    descriptionEN: old.descriptionEN || '',
    descriptionES: old.descriptionES || '',
    descriptionPT: old.descriptionPT || '',
    descriptionIT: old.descriptionIT || '',
    descriptionDE: old.descriptionDE || '',
    descriptionFR: old.descriptionFR || '',
    descriptionHI: old.descriptionHI || '',
    descriptionZH: old.descriptionZH || '',
    virtualTour: old.virtualTour || '',
    mVirtualTour: old.mVirtualTour || '',
    isAmenity: parseBoolean(old.isAmenity, false),
    dontShowHomeDesign: parseBoolean(old.dontShowHomeDesign, false),
    soldOut: parseBoolean(old.soldOut, false),
    date: old.date || '',
    building: parseNumber(old.building, 0)!,
    status: parseNumber(old.status, 0)!,
    images: transformImages(old.images),
    video: transformVideos(old.video),
    videoLink: Array.isArray(old.videoLink) ? old.videoLink : [],
    propertyDisplayMethod: old.propertyDisplayMethod === 'marker' ? 'marker' : 'grid',
    amenities: transformAmenities(old.amenities),
    planimetry: transformSingleImage(old.planimetry),
    embededVideoLink: old.embededVideoLink || '',
    digitalDelete: parseBoolean(old.digitalDelete, false),
    createdAt: createdAtDate,
    updatedAt: updatedAtDate
  };
}

/**
 * HomeDesign Transformer
 */
export function transformHomeDesign(old: Record<string, any>, projectId: Types.ObjectId): Record<string, any> {
  const docId = toObjectId(old._id) || new Types.ObjectId();
  const fallbackDate = docId.getTimestamp() || new Date();
  const createdAtDate = parseDate(old.createdAt || old.created_at, fallbackDate)!;
  const updatedAtDate = getLatestDate(old.updated_at, old.updatedAt) || createdAtDate;

  return {
    _id: docId,
    project: projectId,
    homeDesignSlugTitle: old.homeDesignSlugTitle || '',
    pnum: old.pnum || '',
    isShowProject: parseBoolean(old.isShowProject, false),
    soldOut: parseBoolean(old.soldOut, false),
    zones: Array.isArray(old.zones) ? old.zones.map(toObjectId).filter(Boolean) : [],
    properties: Array.isArray(old.properties) ? old.properties.map((p: any) => ({ _id: toObjectId(p?._id) || p?._id || null, title: p?.title || '' })) : [],
    title: (old.title || '').trim(),
    name: old.name || '',
    location: transformResidenceLocation(old.location),
    description: old.description || '',
    descriptionEN: old.descriptionEN || '',
    descriptionES: old.descriptionES || '',
    descriptionPT: old.descriptionPT || '',
    descriptionIT: old.descriptionIT || '',
    descriptionDE: old.descriptionDE || '',
    descriptionFR: old.descriptionFR || '',
    descriptionHI: old.descriptionHI || '',
    descriptionZH: old.descriptionZH || '',
    specialOffer: parseNumber(old.specialOffer, 0)!,
    specialOfferEndDate: parseDate(old.specialOfferEndDate, null),
    isQuickMoveIn: parseBoolean(old.isQuickMoveIn, false),
    virtualTour: old.virtualTour || '',
    mVirtualTour: old.mVirtualTour || '',
    interactiveFloorplan: old.interactiveFloorplan || '',
    homedesignDate: old.homedesignDate || '',
    status: parseNumber(old.status, 0)!,
    planimetry: transformImages(old.planimetry),
    video: transformVideos(old.video),
    videoLink: Array.isArray(old.videoLink) ? old.videoLink : [],
    images: transformImages(old.images),
    type: transformType(old.type),
    amenities: transformAmenities(old.amenities),
    units: transformUnits(old.units),
    logo: transformSingleImage(old.logo),
    price: parseNumber(old.price, 0)!,
    side: parseNumber(old.side, null),
    unitsSold: parseNumber(old.unitsSold, 0)!,
    totalUnit: parseNumber(old.totalUnit, 0)!,
    unitsAvailable: parseNumber(old.unitsAvailable, 0)!,
    totalArea: parseNumber(old.totalArea, 0)!,
    numberOfBeds: String(old.numberOfBeds ?? ''),
    bath: String(old.bath ?? ''),
    maxNumberOfBeds: String(old.maxNumberOfBeds ?? ''),
    maxBath: String(old.maxBath ?? ''),
    privateElevator: parseBoolean(old.privateElevator, false),
    ceiling: parseBoolean(old.ceiling, false),
    outdoorLingingRoom: parseBoolean(old.outdoorLingingRoom, false),
    laundryRoom: parseBoolean(old.laundryRoom, false),
    convertibleDen: parseBoolean(old.convertibleDen, false),
    lockOutStudio: parseBoolean(old.lockOutStudio, false),
    privatePool: parseBoolean(old.privatePool, false),
    homeAutomation: parseBoolean(old.homeAutomation, false),
    terraceBalcony: parseBoolean(old.terraceBalcony, false),
    panoramicView: parseBoolean(old.panoramicView, false),
    oceanView: parseBoolean(old.oceanView, false),
    lakeView: parseBoolean(old.lakeView, false),
    waterView: parseBoolean(old.waterView, false),
    coveredGarage: parseBoolean(old.coveredGarage, false),
    gameRoom: parseBoolean(old.gameRoom, false),
    spaTubs: parseBoolean(old.spaTubs, false),
    rainShowers: parseBoolean(old.rainShowers, false),
    privateGarden: parseBoolean(old.privateGarden, false),
    bbqArea: parseBoolean(old.bbqArea, false),
    isAmenity: parseBoolean(old.isAmenity, false),
    infinityPool: parseBoolean(old.infinityPool, false),
    washer: parseBoolean(old.washer, false),
    dryer: parseBoolean(old.dryer, false),
    gym: parseBoolean(old.gym, false),
    assignedParking: parseBoolean(old.assignedParking, false),
    staffRoom: parseBoolean(old.staffRoom, false),
    fullyFurnished: parseBoolean(old.fullyFurnished, false),
    mediaRoom: parseBoolean(old.mediaRoom, false),
    trayCeiling: parseBoolean(old.trayCeiling, false),
    carGarage: parseNumber(old.carGarage, 0)!,
    maxCarGarage: parseNumber(old.maxCarGarage, 0)!,
    embededVideoLink: old.embededVideoLink || '',
    exteriorImages: transformExteriorImages(old.exteriorImages),
    digitalDelete: parseBoolean(old.digitalDelete, false),
    createdAt: createdAtDate,
    updatedAt: updatedAtDate
  };
}

/**
 * Building Transformer
 */
export function transformBuilding(
  old: Record<string, any>,
  projectId: Types.ObjectId,
  zoneId: Types.ObjectId | null
): Record<string, any> {
  const docId = toObjectId(old._id) || new Types.ObjectId();
  const fallbackDate = docId.getTimestamp() || new Date();
  const createdAtDate = parseDate(old.createdAt || old.created_at, fallbackDate)!;
  const updatedAtDate = getLatestDate(old.updated_at, old.updatedAt) || createdAtDate;

  return {
    _id: docId,
    project: projectId,
    zone: zoneId,
    buildingSlugTitle: old.buildingSlugTitle || '',
    title: (old.title || '').trim(),
    cnum: old.cnum || '',
    soldOut: parseBoolean(old.soldOut, false),
    description: old.description || '',
    virtualTour: old.virtualTour || '',
    mVirtualTour: old.mVirtualTour || '',
    descriptionEN: old.descriptionEN || '',
    specialOffer: parseNumber(old.specialOffer, 0)!,
    specialOfferEndDate: parseDate(old.specialOfferEndDate, null),
    descriptionES: old.descriptionES || '',
    descriptionPT: old.descriptionPT || '',
    descriptionIT: old.descriptionIT || '',
    descriptionDE: old.descriptionDE || '',
    descriptionFR: old.descriptionFR || '',
    descriptionHI: old.descriptionHI || '',
    descriptionZH: old.descriptionZH || '',
    totalArea: parseNumber(old.totalArea, 0)!,
    location: transformLocation(old.location),
    type: transformType(old.type),
    side: parseNumber(old.side, null),
    buildingDate: old.buildingDate || '',
    status: parseNumber(old.status, 0)!,
    images: transformImages(old.images),
    video: transformVideos(old.video),
    videoLink: Array.isArray(old.videoLink) ? old.videoLink : [],
    amenities: transformAmenities(old.amenities),
    planimetry: transformImages(old.planimetry),
    units: transformUnits(old.units),
    unitsAvailable: parseNumber(old.unitsAvailable, 0)!,
    unitsSold: parseNumber(old.unitsSold, 0)!,
    totalUnit: parseNumber(old.totalUnit, 0)!,
    price: parseNumber(old.price, 0)!,
    numberOfBeds: parseNumber(old.numberOfBeds, 0)!,
    bath: parseNumber(old.bath, 0)!,
    maxNumberOfBeds: parseNumber(old.maxNumberOfBeds, 0)!,
    maxBath: parseNumber(old.maxBath, 0)!,
    isQuickMoveIn: parseBoolean(old.isQuickMoveIn, false),
    privateElevator: parseBoolean(old.privateElevator, false),
    ceiling: parseBoolean(old.ceiling, false),
    outdoorLingingRoom: parseBoolean(old.outdoorLingingRoom, false),
    laundryRoom: parseBoolean(old.laundryRoom, false),
    convertibleDen: parseBoolean(old.convertibleDen, false),
    lockOutStudio: parseBoolean(old.lockOutStudio, false),
    logo: transformSingleImage(old.logo),
    privatePool: parseBoolean(old.privatePool, false),
    homeAutomation: parseBoolean(old.homeAutomation, false),
    terraceBalcony: parseBoolean(old.terraceBalcony, false),
    panoramicView: parseBoolean(old.panoramicView, false),
    oceanView: parseBoolean(old.oceanView, false),
    lakeView: parseBoolean(old.lakeView, false),
    waterView: parseBoolean(old.waterView, false),
    coveredGarage: parseBoolean(old.coveredGarage, false),
    gameRoom: parseBoolean(old.gameRoom, false),
    spaTubs: parseBoolean(old.spaTubs, false),
    rainShowers: parseBoolean(old.rainShowers, false),
    privateGarden: parseBoolean(old.privateGarden, false),
    bbqArea: parseBoolean(old.bbqArea, false),
    isAmenity: parseBoolean(old.isAmenity, false),
    infinityPool: parseBoolean(old.infinityPool, false),
    washer: parseBoolean(old.washer, false),
    dryer: parseBoolean(old.dryer, false),
    gym: parseBoolean(old.gym, false),
    assignedParking: parseBoolean(old.assignedParking, false),
    staffRoom: parseBoolean(old.staffRoom, false),
    fullyFurnished: parseBoolean(old.fullyFurnished, false),
    mediaRoom: parseBoolean(old.mediaRoom, false),
    trayCeiling: parseBoolean(old.trayCeiling, false),
    carGarage: parseNumber(old.carGarage, 0)!,
    maxCarGarage: parseNumber(old.maxCarGarage, 0)!,
    embededVideoLink: old.embededVideoLink || '',
    exteriorImages: transformExteriorImages(old.exteriorImages),
    digitalDelete: parseBoolean(old.digitalDelete, false),
    createdAt: createdAtDate,
    updatedAt: updatedAtDate
  };
}

/**
 * Residence Transformer
 */
export function transformResidence(
  old: Record<string, any>,
  projectId: Types.ObjectId,
  zoneId: Types.ObjectId | null
): Record<string, any> {
  const docId = toObjectId(old._id) || new Types.ObjectId();
  const fallbackDate = docId.getTimestamp() || new Date();
  const createdAtDate = parseDate(old.createdAt || old.created_at, fallbackDate)!;
  const updatedAtDate = getLatestDate(old.updated_at, old.updatedAt) || createdAtDate;

  return {
    _id: docId,
    project: projectId,
    zone: zoneId,
    residenceSlugTitle: old.residenceSlugTitle || '',
    title: (old.title || '').trim(),
    cnum: old.cnum || '',
    soldOut: parseBoolean(old.soldOut, false),
    location: transformResidenceLocation(old.location),
    description: old.description || '',
    virtualTour: old.virtualTour || '',
    mVirtualTour: old.mVirtualTour || '',
    descriptionEN: old.descriptionEN || '',
    descriptionES: old.descriptionES || '',
    descriptionPT: old.descriptionPT || '',
    descriptionIT: old.descriptionIT || '',
    descriptionDE: old.descriptionDE || '',
    descriptionFR: old.descriptionFR || '',
    descriptionHI: old.descriptionHI || '',
    descriptionZH: old.descriptionZH || '',
    residenceDate: old.residenceDate || '',
    isQuickMoveIn: parseBoolean(old.isQuickMoveIn, false),
    status: parseNumber(old.status, 0)!,
    planimetry: transformImages(old.planimetry),
    video: transformVideos(old.video),
    videoLink: Array.isArray(old.videoLink) ? old.videoLink : [],
    images: transformImages(old.images),
    type: transformType(old.type),
    amenities: transformAmenities(old.amenities),
    units: transformUnits(old.units),
    logo: transformSingleImage(old.logo),
    price: parseNumber(old.price, 0)!,
    specialOffer: parseNumber(old.specialOffer, 0)!,
    specialOfferEndDate: parseDate(old.specialOfferEndDate, null),
    side: parseNumber(old.side, null),
    unitsSold: parseNumber(old.unitsSold, 0)!,
    totalUnit: parseNumber(old.totalUnit, 0)!,
    unitsAvailable: parseNumber(old.unitsAvailable, 0)!,
    totalArea: parseNumber(old.totalArea, 0)!,
    numberOfBeds: parseNumber(old.numberOfBeds, 0)!,
    bath: parseNumber(old.bath, 0)!,
    maxNumberOfBeds: parseNumber(old.maxNumberOfBeds, 0)!,
    maxBath: parseNumber(old.maxBath, 0)!,
    privateElevator: parseBoolean(old.privateElevator, false),
    ceiling: parseBoolean(old.ceiling, false),
    outdoorLingingRoom: parseBoolean(old.outdoorLingingRoom, false),
    laundryRoom: parseBoolean(old.laundryRoom, false),
    convertibleDen: parseBoolean(old.convertibleDen, false),
    lockOutStudio: parseBoolean(old.lockOutStudio, false),
    privatePool: parseBoolean(old.privatePool, false),
    homeAutomation: parseBoolean(old.homeAutomation, false),
    terraceBalcony: parseBoolean(old.terraceBalcony, false),
    panoramicView: parseBoolean(old.panoramicView, false),
    oceanView: parseBoolean(old.oceanView, false),
    lakeView: parseBoolean(old.lakeView, false),
    waterView: parseBoolean(old.waterView, false),
    coveredGarage: parseBoolean(old.coveredGarage, false),
    gameRoom: parseBoolean(old.gameRoom, false),
    spaTubs: parseBoolean(old.spaTubs, false),
    rainShowers: parseBoolean(old.rainShowers, false),
    privateGarden: parseBoolean(old.privateGarden, false),
    bbqArea: parseBoolean(old.bbqArea, false),
    isAmenity: parseBoolean(old.isAmenity, false),
    infinityPool: parseBoolean(old.infinityPool, false),
    washer: parseBoolean(old.washer, false),
    dryer: parseBoolean(old.dryer, false),
    gym: parseBoolean(old.gym, false),
    assignedParking: parseBoolean(old.assignedParking, false),
    staffRoom: parseBoolean(old.staffRoom, false),
    fullyFurnished: parseBoolean(old.fullyFurnished, false),
    mediaRoom: parseBoolean(old.mediaRoom, false),
    trayCeiling: parseBoolean(old.trayCeiling, false),
    carGarage: parseNumber(old.carGarage, 0)!,
    maxCarGarage: parseNumber(old.maxCarGarage, 0)!,
    embededVideoLink: old.embededVideoLink || '',
    exteriorImages: transformExteriorImages(old.exteriorImages),
    digitalDelete: parseBoolean(old.digitalDelete, false),
    createdAt: createdAtDate,
    updatedAt: updatedAtDate
  };
}

// --------------------------------------------------------------------------------
// 3. Normalization Pipeline Engine
// --------------------------------------------------------------------------------

export async function migrateProjectsPipeline(oldDb: mongoose.mongo.Db, newDb: mongoose.mongo.Db, sourceCollectionName: string): Promise<Record<string, CollectionStats>> {
  const sourceCol = oldDb.collection(sourceCollectionName);
  const totalProjects = await sourceCol.countDocuments();

  const entityStats: Record<string, CollectionStats> = {
    projects: { sourceCollection: sourceCollectionName, targetCollection: 'projects', totalFound: totalProjects, processed: 0, upsertedCount: 0, modifiedCount: 0, matchedCount: 0, failedCount: 0, failedRecords: [] },
    projectzones: { sourceCollection: `${sourceCollectionName}.zone`, targetCollection: 'projectzones', totalFound: 0, processed: 0, upsertedCount: 0, modifiedCount: 0, matchedCount: 0, failedCount: 0, failedRecords: [] },
    projecthomedesigns: { sourceCollection: `${sourceCollectionName}.homedesign`, targetCollection: 'projecthomedesigns', totalFound: 0, processed: 0, upsertedCount: 0, modifiedCount: 0, matchedCount: 0, failedCount: 0, failedRecords: [] },
    projectbuildings: { sourceCollection: `${sourceCollectionName}.buildings`, targetCollection: 'projectbuildings', totalFound: 0, processed: 0, upsertedCount: 0, modifiedCount: 0, matchedCount: 0, failedCount: 0, failedRecords: [] },
    projectresidences: { sourceCollection: `${sourceCollectionName}.residences`, targetCollection: 'projectresidences', totalFound: 0, processed: 0, upsertedCount: 0, modifiedCount: 0, matchedCount: 0, failedCount: 0, failedRecords: [] }
  };

  if (totalProjects === 0) {
    console.log(`[INFO] No documents in [${sourceCollectionName}]. Skipping.`);
    return entityStats;
  }

  console.log(`[INFO] Starting Project Normalization Pipeline from [${sourceCollectionName}]. Processing ${totalProjects} Master Projects...`);

  // Target collections
  const targetCols: Record<string, mongoose.mongo.Collection> = {
    projects: newDb.collection('projects'),
    projectzones: newDb.collection('projectzones'),
    projecthomedesigns: newDb.collection('projecthomedesigns'),
    projectbuildings: newDb.collection('projectbuildings'),
    projectresidences: newDb.collection('projectresidences')
  };

  // Batches per collection
  const batches: Record<string, mongoose.mongo.AnyBulkWriteOperation[]> = { projects: [], projectzones: [], projecthomedesigns: [], projectbuildings: [], projectresidences: [] };
  const batchDocs: Record<string, Record<string, any>[]> = { projects: [], projectzones: [], projecthomedesigns: [], projectbuildings: [], projectresidences: [] };

  const flushEntityBatch = async(entityName: string) => {
    const batch = batches[entityName];
    const currentDocs = batchDocs[entityName];
    const stats = entityStats[entityName];
    const targetCol = targetCols[entityName];

    if (!batch || batch.length === 0) return;

    try {
      const res = await targetCol.bulkWrite(batch, { ordered: false });
      stats.matchedCount += res.matchedCount || 0;
      stats.upsertedCount += res.upsertedCount || 0;
      stats.modifiedCount += res.modifiedCount || 0;
      stats.processed += batch.length;
    } catch (err: any) {
      console.error(`  [ERROR] Bulk write error on [${entityName}]:`, err.message);
      if (err.result) {
        stats.matchedCount += err.result.nMatched || err.result.matchedCount || 0;
        stats.upsertedCount += err.result.nUpserted || err.result.upsertedCount || 0;
        stats.modifiedCount += err.result.nModified || err.result.modifiedCount || 0;
      }
      if (Array.isArray(err.writeErrors)) {
        for (const writeErr of err.writeErrors) {
          stats.failedCount += 1;
          const culpritDoc = currentDocs[writeErr.index];
          stats.failedRecords.push({
            id: culpritDoc?._id?.toString?.() || 'unknown',
            batchIndex: writeErr.index,
            message: writeErr.errmsg || writeErr.message,
            code: writeErr.code
          });
        }
      } else {
        stats.failedCount += batch.length;
      }
      stats.processed += batch.length;
    } finally {
      batches[entityName] = [];
      batchDocs[entityName] = [];
    }
  };

  const queueDoc = async(entityName: string, doc: Record<string, any>) => {
    batches[entityName].push({ replaceOne: { filter: { _id: doc._id }, replacement: doc, upsert: true }});
    batchDocs[entityName].push(doc);

    if (batches[entityName].length >= BATCH_SIZE) {
      await flushEntityBatch(entityName);
    }
  };

  const cursor = sourceCol.find({});
  let projectCounter = 0;

  for await (const oldProject of cursor) {
    projectCounter++;
    try {
      const projectDoc = transformProject(oldProject);
      await queueDoc('projects', projectDoc);

      const projectId = projectDoc._id as Types.ObjectId;

      // 1. Extract Zones & their nested Level 3 Buildings/Residences
      const zones = Array.isArray(oldProject.zone) ? oldProject.zone : [];
      entityStats.projectzones.totalFound += zones.length;

      for (const oldZone of zones) {
        try {
          const zoneDoc = transformZone(oldZone, projectId);
          await queueDoc('projectzones', zoneDoc);
          const zoneId = zoneDoc._id as Types.ObjectId;

          // Level 3 Buildings inside Zone
          const zoneBuildings = Array.isArray(oldZone.buildings) ? oldZone.buildings : [];
          entityStats.projectbuildings.totalFound += zoneBuildings.length;
          for (const oldBldg of zoneBuildings) {
            const bldgDoc = transformBuilding(oldBldg, projectId, zoneId);
            await queueDoc('projectbuildings', bldgDoc);
          }

          // Level 3 Residences inside Zone
          const zoneResidences = Array.isArray(oldZone.residences) ? oldZone.residences : [];
          entityStats.projectresidences.totalFound += zoneResidences.length;
          for (const oldRes of zoneResidences) {
            const resDoc = transformResidence(oldRes, projectId, zoneId);
            await queueDoc('projectresidences', resDoc);
          }
        } catch (zoneErr: any) {
          entityStats.projectzones.failedCount += 1;
          console.error(`[ERROR] Zone extract error in project [${projectId}]:`, zoneErr.message);
        }
      }

      // 2. Extract HomeDesigns
      const homeDesigns = Array.isArray(oldProject.homedesign) ? oldProject.homedesign : (Array.isArray(oldProject.homeDesigns) ? oldProject.homeDesigns : []);
      entityStats.projecthomedesigns.totalFound += homeDesigns.length;

      for (const oldHd of homeDesigns) {
        try {
          const hdDoc = transformHomeDesign(oldHd, projectId);
          await queueDoc('projecthomedesigns', hdDoc);
        } catch (hdErr: any) {
          entityStats.projecthomedesigns.failedCount += 1;
          console.error(`    [ERROR] HomeDesign extract error in project [${projectId}]:`, hdErr.message);
        }
      }

      // 3. Extract Level 2 Buildings (Directly under Project)
      const level2Buildings = Array.isArray(oldProject.level2Buildings) ? oldProject.level2Buildings : (Array.isArray(oldProject.buildings) ? oldProject.buildings : []);
      entityStats.projectbuildings.totalFound += level2Buildings.length;

      for (const oldBldg of level2Buildings) {
        try {
          const bldgDoc = transformBuilding(oldBldg, projectId, null);
          await queueDoc('projectbuildings', bldgDoc);
        } catch (bldgErr: any) {
          entityStats.projectbuildings.failedCount += 1;
          console.error(`[ERROR] Level 2 Building extract error in project [${projectId}]:`, bldgErr.message);
        }
      }

      // 4. Extract Level 2 Residences (Directly under Project)
      const level2Residences = Array.isArray(oldProject.level2Residences) ? oldProject.level2Residences : (Array.isArray(oldProject.residences) ? oldProject.residences : []);
      entityStats.projectresidences.totalFound += level2Residences.length;

      for (const oldRes of level2Residences) {
        try {
          const resDoc = transformResidence(oldRes, projectId, null);
          await queueDoc('projectresidences', resDoc);
        } catch (resErr: any) {
          entityStats.projectresidences.failedCount += 1;
          console.error(`[ERROR] Level 2 Residence extract error in project [${projectId}]:`, resErr.message);
        }
      }

      if (projectCounter % 50 === 0 || projectCounter === totalProjects) {
        console.log(`Processed ${projectCounter}/${totalProjects} Projects...`);
      }
    } catch (projErr: any) {
      entityStats.projects.failedCount += 1;
      entityStats.projects.failedRecords.push({
        id: oldProject._id?.toString() || 'unknown',
        batchIndex: projectCounter,
        message: projErr.message
      });
      console.error(`[ERROR] Project transform error on [${oldProject._id}]:`, projErr.message);
    }
  }

  // Flush remaining documents across all collections
  for (const entity of Object.keys(batches)) {
    await flushEntityBatch(entity);
    const st = entityStats[entity];
    console.log(`[DONE] [${entity}] Migration Finished. Total: ${st.processed} (Upserted: ${st.upsertedCount}, Modified: ${st.modifiedCount}, Matched: ${st.matchedCount}, Failed: ${st.failedCount})`);
  }

  return entityStats;
}

// --------------------------------------------------------------------------------
// 4. Standalone Runner for Projects Migration
// --------------------------------------------------------------------------------

export async function runProjectsMigration(): Promise<Record<string, CollectionStats>> {
  const startTime = Date.now();
  console.log('================================================================');
  console.log('Starting Projects Migration');
  console.log('================================================================');
  console.log(`Source DB URI : ${OLD_DB_URI}`);
  console.log(`Target DB URI : ${NEW_DB_URI}`);
  console.log(`Batch Size    : ${BATCH_SIZE}\n`);

  let oldConn: mongoose.Connection | null = null;
  let newConn: mongoose.Connection | null = null;

  try {
    oldConn = await mongoose.createConnection(OLD_DB_URI).asPromise();
    console.log('[INFO] Connected to Source Database');

    newConn = await mongoose.createConnection(NEW_DB_URI).asPromise();
    console.log('[INFO] Connected to Target Database\n');

    const oldDb = oldConn.db!;
    const newDb = newConn.db!;

    console.log('  Running Master Projects Pipeline: [newprojects] -> [projects, zones, homedesigns, buildings, residences]');
    const collectionStatsReport = await migrateProjectsPipeline(oldDb, newDb, 'newprojects');

    const durationSeconds = ((Date.now() - startTime) / 1000).toFixed(2);

    const reportData = {
      timestamp: new Date().toISOString(),
      duration: `${durationSeconds}s`,
      connections: { source: OLD_DB_URI, target: NEW_DB_URI },
      collections: collectionStatsReport
    };

    const reportPath = path.resolve(process.cwd(), 'projects-migration-report.json');
    fs.writeFileSync(reportPath, JSON.stringify(reportData, null, 2), 'utf-8');

    console.log('================================================================');
    console.log(`Projects migration finished in ${durationSeconds}s`);
    console.log(`Report saved to: ${reportPath}`);
    console.log('================================================================\n');

    return collectionStatsReport;
  } catch (error: any) {
    console.error('[FATAL] Projects migration failed:', error.message || error);
    throw error;
  } finally {
    if (oldConn) await oldConn.close();
    if (newConn) await newConn.close();
  }
}

// Direst call

// runProjectsMigration();

