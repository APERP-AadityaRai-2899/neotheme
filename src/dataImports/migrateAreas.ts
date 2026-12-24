import dotenv from 'dotenv';
dotenv.config({ quiet: true });

import mongoose from 'mongoose';
import { toObjectId, parseDate, getLatestDate, parseNumber, parseBoolean, CollectionStats } from './helpers';

/**
 * --------------------------------------------------------------------------------
 * Areas Migration Script
 * --------------------------------------------------------------------------------
 */

const OLD_DB_URI = process.env.OLD_MONGO_URI || 'mongodb://127.0.0.1:27017/neo-db';
const NEW_DB_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/neo_app';
const BATCH_SIZE = 500;

export function transformArea(doc: Record<string, any>): Record<string, any> | null {
  const _id = toObjectId(doc._id);
  if (!_id) return null;

  const idTimestamp = _id.getTimestamp ? _id.getTimestamp() : new Date();
  const createdAt = parseDate(doc.createdAt) || parseDate(doc.created_at) || idTimestamp;
  const updatedAt = getLatestDate(doc.updatedAt, doc.updated_at, createdAt) || createdAt;

  const locations = Array.isArray(doc.locations) ? doc.locations.map((loc: any) => ({
    type: typeof loc.type === 'string' && loc.type.trim() !== '' ? loc.type.trim() : 'Point',
    location: typeof loc.location === 'string' ? loc.location.trim() : '',
    coordinates: Array.isArray(loc.coordinates) ? loc.coordinates.map(Number) : [],
    state: typeof loc.state === 'string' ? loc.state.trim() : '',
    county: typeof loc.county === 'string' ? loc.county.trim() : '',
    city: typeof loc.city === 'string' ? loc.city.trim() : '',
    country: typeof loc.country === 'string' ? loc.country.trim() : '',
    countryShortName: typeof loc.countryShortName === 'string' ? loc.countryShortName.trim() : '',
    stateShortName: typeof loc.stateShortName === 'string' ? loc.stateShortName.trim() : '',
    zipCode: parseNumber(loc.zipCode, 0) ?? 0,
    homes: parseNumber(loc.homes, 0) ?? 0
  })) : [];

  const title = typeof doc.title === 'string' ? doc.title.trim() : '';
  const areaSlug = typeof doc.areaSlug === 'string' && doc.areaSlug.trim() !== ''
    ? doc.areaSlug.trim().toLowerCase()
    : title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  return {
    _id,
    title,
    areaSlug,
    price: parseNumber(doc.price, 0) ?? 0,
    picture: typeof doc.picture === 'string' ? doc.picture.trim() : '',
    locations,
    homes: parseNumber(doc.homes, 0) ?? 0,
    digitalDelete: parseBoolean(doc.digitalDelete, false),
    createdAt,
    updatedAt
  };
}

export async function migrateAreas(): Promise<CollectionStats> {
  const stats: CollectionStats = { sourceCollection: 'areas', targetCollection: 'areas', totalFound: 0, processed: 0, upsertedCount: 0, modifiedCount: 0, matchedCount: 0, failedCount: 0, failedRecords: [] };

  console.log('================================================================');
  console.log(' Migrating Areas...');
  console.log(` Source: ${OLD_DB_URI}`);
  console.log(` Target: ${NEW_DB_URI}`);
  console.log('================================================================');

  const oldConn = await mongoose.createConnection(OLD_DB_URI).asPromise();
  const newConn = await mongoose.createConnection(NEW_DB_URI).asPromise();

  try {
    const sourceCol = oldConn.db!.collection('areas');
    const targetCol = newConn.db!.collection('areas');
    const total = await sourceCol.countDocuments();
    stats.totalFound = total;
    console.log(`Total records to migrate: ${total}`);
    if (total === 0) {
      console.log('No documents found to migrate.');
      return stats;
    }
    const cursor = sourceCol.find({});
    let batch: any[] = [];
    let batchIndex = 0;
    for await (const doc of cursor) {
      try {
        const transformed = transformArea(doc);
        if (transformed) {
          batch.push({ replaceOne: { filter: { _id: transformed._id }, replacement: transformed, upsert: true }});
        }
      } catch (err: any) {
        stats.failedCount++;
        stats.failedRecords.push({ id: doc._id?.toString(), batchIndex, message: `Transformation error: ${err.message}` });
      }

      if (batch.length >= BATCH_SIZE) {
        batchIndex++;
        const res = await targetCol.bulkWrite(batch, { ordered: false });
        stats.processed += batch.length;
        stats.upsertedCount += res.upsertedCount || 0;
        stats.modifiedCount += res.modifiedCount || 0;
        stats.matchedCount += res.matchedCount || 0;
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

    console.log('================================================================');
    console.log(`Areas migrated successfully: ${stats.upsertedCount} upserted, ${stats.failedCount} failed`);
    console.log('================================================================\n');
    return stats;
  } finally {
    await oldConn.close();
    await newConn.close();
  }
}

// Run migration
// migrateAreas().catch(console.error);

