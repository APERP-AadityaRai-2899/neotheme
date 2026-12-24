import dotenv from 'dotenv';
dotenv.config({ quiet: true });
import mongoose from 'mongoose';
import { toObjectId, parseDate, getLatestDate, parseNumber, parseBoolean, CollectionStats } from './helpers';

const OLD_DB_URI = process.env.OLD_MONGO_URI || 'mongodb://127.0.0.1:27017/neo-db';
const NEW_DB_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/neo_app';
const BATCH_SIZE = 500;

export function transformIframeSearchAnalytics(doc: Record<string, any>): Record<string, any> | null {
  const _id = toObjectId(doc._id);
  if (!_id) return null;

  const idTimestamp = _id.getTimestamp ? _id.getTimestamp() : new Date();
  const createdAt = parseDate(doc.createdAt) || parseDate(doc.created_at) || idTimestamp;
  const updatedAt = getLatestDate(doc.updatedAt, doc.updated_at, createdAt) || createdAt;

  return {
    _id,
    agent: (doc.agent || '').toString().trim(),
    searchNumber: parseNumber(doc.searchNumber, 0) || 0,
    stateCounty: (doc.stateCounty || '').toString().trim(),
    address: (doc.address || '').toString().trim(),
    domain: (doc.domain || '').toString().trim(),
    lat: (doc.lat || '').toString().trim(),
    lng: (doc.lng || '').toString().trim(),
    searchByDistance: (doc.searchByDistance || '').toString().trim(),
    status: (doc.status || '').toString().trim(),
    price: (doc.price || '').toString().trim(),
    sortedBy: (doc.sortedBy || '').toString().trim(),
    isQuickMoveIn: parseBoolean(doc.isQuickMoveIn, false),
    noOfBed: (doc.noOfBed || '').toString().trim(),
    noOfBath: (doc.noOfBath || '').toString().trim(),
    maxNoOfBeds: (doc.maxNoOfBeds || '').toString().trim(),
    maxNoOfBath: (doc.maxNoOfBath || '').toString().trim(),
    propertyType: (doc.propertyType || '').toString().trim(),
    builderName: (doc.builderName || '').toString().trim(),
    builderId: (doc.builderId || '').toString().trim(),
    isShortTerms: parseBoolean(doc.isShortTerms, false),
    isEb5Approved: parseBoolean(doc.isEb5Approved, false),
    homeFeatures: (doc.homeFeatures || '').toString().trim(),
    communityAmenities: (doc.communityAmenities || '').toString().trim(),
    digitalDelete: parseBoolean(doc.digitalDelete, false),
    userIp: (doc.userIp || '').toString().trim(),
    userCity: (doc.userCity || '').toString().trim(),
    userContinent: (doc.userContinent || '').toString().trim(),
    userPostalcode: (doc.userPostalcode || '').toString().trim(),
    userCountry: (doc.userCountry || '').toString().trim(),
    userCountryCode: (doc.userCountryCode || '').toString().trim(),
    userBrowser: (doc.userBrowser || '').toString().trim(),
    userOS: (doc.userOS || '').toString().trim(),
    userPlatform: (doc.userPlatform || '').toString().trim(),
    createdAt,
    updatedAt
  };
}

export async function migrateIframeSearchAnalytics(): Promise<CollectionStats> {
  const stats: CollectionStats = { sourceCollection: 'iframesearchanalytics', targetCollection: 'iframesearchanalytics', totalFound: 0, processed: 0, upsertedCount: 0, modifiedCount: 0, matchedCount: 0, failedCount: 0, failedRecords: [] };

  console.log('================================================================');
  console.log(' Migrating IframeSearchAnalytics...');
  console.log(` Source: ${OLD_DB_URI}`);
  console.log(` Target: ${NEW_DB_URI}`);
  console.log('================================================================');

  const oldConn = await mongoose.createConnection(OLD_DB_URI).asPromise();
  const newConn = await mongoose.createConnection(NEW_DB_URI).asPromise();

  try {
    const sourceCol = oldConn.db!.collection('iframesearchanalytics');
    const targetCol = newConn.db!.collection('iframesearchanalytics');

    stats.totalFound = await sourceCol.countDocuments();
    console.log(` Found ${stats.totalFound} IframeSearchAnalytics records to migrate.`);

    if (stats.totalFound === 0) {
      console.log(' No iframesearchanalytics found to migrate.');
      return stats;
    }

    const cursor = sourceCol.find({});
    let batch: any[] = [];
    let batchIndex = 0;

    for await (const doc of cursor) {
      try {
        const transformed = transformIframeSearchAnalytics(doc);
        if (transformed) {
          batch.push({ replaceOne: { filter: { _id: transformed._id }, replacement: transformed, upsert: true }});
        }
      } catch (err: any) {
        stats.failedCount++;
        stats.failedRecords.push({ id: doc._id?.toString(), batchIndex, message: err.message || 'Transform error' });
      }

      if (batch.length >= BATCH_SIZE) {
        batchIndex++;
        const res = await targetCol.bulkWrite(batch, { ordered: false });
        stats.processed += batch.length;
        stats.upsertedCount += res.upsertedCount || 0;
        stats.modifiedCount += res.modifiedCount || 0;
        stats.matchedCount += res.matchedCount || 0;
        console.log(` Processed ${stats.processed}/${stats.totalFound} iframesearchanalytics...`);
        batch = [];
      }
    }

    if (batch.length > 0) {
      batchIndex++;
      const res = await targetCol.bulkWrite(batch, { ordered: false });
      stats.processed += batch.length;
      stats.upsertedCount += res.upsertedCount || 0;
      stats.modifiedCount += res.modifiedCount || 0;
      stats.matchedCount += res.matchedCount || 0;
    }

    console.log(` Successfully migrated ${stats.processed}/${stats.totalFound} iframesearchanalytics.`);
    return stats;
  } finally {
    await oldConn.close();
    await newConn.close();
  }
}

// Run migration
// migrateIframeSearchAnalytics().catch(console.error);

