import dotenv from 'dotenv';
dotenv.config({ quiet: true });

import mongoose from 'mongoose';
import { toObjectId, parseDate, getLatestDate, parseBoolean, CollectionStats } from './helpers';

/**
 * --------------------------------------------------------------------------------
 * Download Availability Leads Migration Script
 * --------------------------------------------------------------------------------
 */

const OLD_DB_URI = process.env.OLD_MONGO_URI || 'mongodb://127.0.0.1:27017/neo-db';
const NEW_DB_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/neo_app';
const BATCH_SIZE = 500;

export function transformDownloadAvailability(doc: Record<string, any>): Record<string, any> | null {
  const _id = toObjectId(doc._id);
  if (!_id) return null;

  const idTimestamp = _id.getTimestamp ? _id.getTimestamp() : new Date();
  const createdAt = parseDate(doc.createdAt) || parseDate(doc.created_at) || idTimestamp;
  const updatedAt = getLatestDate(doc.updatedAt, doc.updated_at, createdAt) || createdAt;

  return {
    _id,
    project: toObjectId(doc.project),
    builder: toObjectId(doc.builder),
    name: (doc.name || '').trim(),
    surname: (doc.surname || '').trim(),
    email: (doc.email || '').toLowerCase().trim(),
    phone: (doc.phone || '').trim(),
    isAgent: doc.isAgent === 'Y' ? 'Y' : 'N',
    isLanding: doc.isLanding === 'Y' ? 'Y' : 'N',
    digitalDelete: parseBoolean(doc.digitalDelete, false),
    createdAt,
    updatedAt
  };
}

export async function migrateDownloadAvailabilities(): Promise<CollectionStats> {
  const stats: CollectionStats = { sourceCollection: 'downloadavailabilities', targetCollection: 'downloadavailabilities', totalFound: 0, processed: 0, upsertedCount: 0, modifiedCount: 0, matchedCount: 0, failedCount: 0, failedRecords: [] };
  console.log('================================================================');
  console.log(' Migrating Download Availability Leads...');
  console.log(` Source: ${OLD_DB_URI}`);
  console.log(` Target: ${NEW_DB_URI}`);
  console.log('================================================================');

  const oldConn = await mongoose.createConnection(OLD_DB_URI).asPromise();
  const newConn = await mongoose.createConnection(NEW_DB_URI).asPromise();

  try {
    const sourceCol = oldConn.db!.collection('downloadavailabilities');
    const targetCol = newConn.db!.collection('downloadavailabilities');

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
        const transformed = transformDownloadAvailability(doc);
        if (transformed && transformed.project) {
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
    console.log(` Download Availability leads migrated successfully: ${stats.upsertedCount} upserted, ${stats.failedCount} failed`);
    console.log('================================================================\n');

    return stats;
  } finally {
    await oldConn.close();
    await newConn.close();
  }
}

// Run migration
// migrateDownloadAvailabilities().catch(console.error);
