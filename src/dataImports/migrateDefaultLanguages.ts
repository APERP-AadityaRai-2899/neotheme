import dotenv from 'dotenv';
dotenv.config({ quiet: true });

import mongoose from 'mongoose';
import { toObjectId, parseDate, getLatestDate, parseBoolean, CollectionStats } from './helpers';

/**
 * --------------------------------------------------------------------------------
 * Default Languages Migration Script
 * --------------------------------------------------------------------------------
 */

const OLD_DB_URI = process.env.OLD_MONGO_URI || 'mongodb://127.0.0.1:27017/neo-db';
const NEW_DB_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/neo_app';
const BATCH_SIZE = 500;

export function transformDefaultLanguage(doc: Record<string, any>): Record<string, any> | null {
  const _id = toObjectId(doc._id);
  if (!_id) return null;
  const idTimestamp = _id.getTimestamp ? _id.getTimestamp() : new Date();
  const createdAt = parseDate(doc.createdAt) || parseDate(doc.created_at) || idTimestamp;
  const updatedAt = getLatestDate(doc.updatedAt, doc.updated_at, createdAt) || createdAt;

  const validLangs = ['en', 'es', 'pt', 'zh', 'it', 'fr', 'hi', 'de'];
  const language = validLangs.includes(doc.language) ? doc.language : 'en';

  return {
    _id,
    language,
    userAgent: typeof doc.userAgent === 'string' ? doc.userAgent.trim() : '',
    user: typeof doc.user === 'string' ? doc.user.trim() : (doc.user ? doc.user.toString() : ''),
    digitalDelete: parseBoolean(doc.digitalDelete, false),
    createdAt,
    updatedAt
  };
}

export async function migrateDefaultLanguages(): Promise<CollectionStats> {
  const stats: CollectionStats = { sourceCollection: 'defaultlanguages', targetCollection: 'defaultlanguages', totalFound: 0, processed: 0, upsertedCount: 0, modifiedCount: 0, matchedCount: 0, failedCount: 0, failedRecords: [] };

  console.log('================================================================');
  console.log(' Migrating Default Languages...');
  console.log(` Source: ${OLD_DB_URI}`);
  console.log(` Target: ${NEW_DB_URI}`);
  console.log('================================================================');

  const oldConn = await mongoose.createConnection(OLD_DB_URI).asPromise();
  const newConn = await mongoose.createConnection(NEW_DB_URI).asPromise();
  try {
    const sourceCol = oldConn.db!.collection('defaultlanguages');
    const targetCol = newConn.db!.collection('defaultlanguages');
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
        const transformed = transformDefaultLanguage(doc);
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
    console.log(`Default languages migrated successfully: ${stats.upsertedCount} upserted, ${stats.failedCount} failed`);
    console.log('================================================================\n');

    return stats;
  } finally {
    await oldConn.close();
    await newConn.close();
  }
}

// Run migration
// migrateDefaultLanguages().catch(console.error);

