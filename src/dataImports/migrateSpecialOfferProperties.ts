import dotenv from 'dotenv';
dotenv.config({ quiet: true });
import mongoose from 'mongoose';
import { toObjectId, parseDate, getLatestDate, parseNumber, parseBoolean, CollectionStats } from './helpers';
import { ISpecialOfferImage } from '../models/SpecialOfferProperties';

const OLD_DB_URI = process.env.OLD_MONGO_URI || 'mongodb://127.0.0.1:27017/neo-db';
const NEW_DB_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/neo_app';
const BATCH_SIZE = 500;

function transformImages(images?: any[]): ISpecialOfferImage[] {
  if (!Array.isArray(images)) return [];
  return images.map(img => ({
    original: (img?.original || '').toString().trim(),
    large: (img?.large || '').toString().trim(),
    isDefault: parseBoolean(img?.isDefault, false)
  }));
}

export function transformSpecialOfferProperty(doc: Record<string, any>): Record<string, any> | null {
  const _id = toObjectId(doc._id);
  if (!_id) return null;

  const idTimestamp = _id.getTimestamp ? _id.getTimestamp() : new Date();
  const createdAt = parseDate(doc.createdAt) || parseDate(doc.created_at) || idTimestamp;
  const updatedAt = getLatestDate(doc.updatedAt, doc.updated_at, createdAt) || createdAt;
  const specialOfferEndDate = parseDate(doc.specialOfferEndDate, null);

  return {
    _id,
    projectId: (doc.projectId || '').toString().trim(),
    propertyId: (doc.propertyId || '').toString().trim(),
    zoneId: (doc.zoneId || '').toString().trim(),
    propertyTitle: (doc.propertyTitle || '').toString().trim(),
    projectTitle: (doc.projectTitle || '').toString().trim(),
    builder: (doc.builder || '').toString().trim(),
    price: parseNumber(doc.price, 0) || 0,
    totalArea: parseNumber(doc.totalArea, 0) || 0,
    numberOfBeds: parseNumber(doc.numberOfBeds, 0) || 0,
    type: (doc.type || '').toString().trim(),
    bath: parseNumber(doc.bath, 0) || 0,
    maxBath: parseNumber(doc.maxBath, 0) || 0,
    maxNumberOfBeds: parseNumber(doc.maxNumberOfBeds, 0) || 0,
    specialOffer: parseNumber(doc.specialOffer, 0) || 0,
    specialOfferEndDate,
    images: transformImages(doc.images),
    isQuickMoveIn: parseBoolean(doc.isQuickMoveIn, false),
    digitalDelete: parseBoolean(doc.digitalDelete, false),
    createdAt,
    updatedAt
  };
}

export async function migrateSpecialOfferProperties(): Promise<CollectionStats> {
  const stats: CollectionStats = { sourceCollection: 'specialofferproperties', targetCollection: 'specialofferproperties', totalFound: 0, processed: 0, upsertedCount: 0, modifiedCount: 0, matchedCount: 0, failedCount: 0, failedRecords: [] };

  console.log('================================================================');
  console.log(' Migrating SpecialOfferProperties...');
  console.log(` Source: ${OLD_DB_URI}`);
  console.log(` Target: ${NEW_DB_URI}`);
  console.log('================================================================');

  const oldConn = await mongoose.createConnection(OLD_DB_URI).asPromise();
  const newConn = await mongoose.createConnection(NEW_DB_URI).asPromise();

  try {
    const sourceCol = oldConn.db!.collection('specialofferproperties');
    const targetCol = newConn.db!.collection('specialofferproperties');

    stats.totalFound = await sourceCol.countDocuments();
    console.log(` Found ${stats.totalFound} SpecialOfferProperties records to migrate.`);

    if (stats.totalFound === 0) {
      console.log(' No specialofferproperties found to migrate.');
      return stats;
    }

    const cursor = sourceCol.find({});
    let batch: any[] = [];
    let batchIndex = 0;

    for await (const doc of cursor) {
      try {
        const transformed = transformSpecialOfferProperty(doc);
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
        console.log(` Processed ${stats.processed}/${stats.totalFound} specialofferproperties...`);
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

    console.log(` Successfully migrated ${stats.processed}/${stats.totalFound} specialofferproperties.`);
    return stats;
  } finally {
    await oldConn.close();
    await newConn.close();
  }
}

// Run migration
// migrateSpecialOfferProperties().catch(console.error);
