import dotenv from 'dotenv';
dotenv.config({ quiet: true });
import mongoose from 'mongoose';
import { toObjectId, parseDate, getLatestDate, parseNumber, parseBoolean, CollectionStats } from './helpers';

const OLD_DB_URI = process.env.OLD_MONGO_URI || 'mongodb://127.0.0.1:27017/neo-db';
const NEW_DB_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/neo_app';
const BATCH_SIZE = 500;

export function transformIframeProjectAnalytics(doc: Record<string, any>): Record<string, any> | null {
  const _id = toObjectId(doc._id);
  const project = toObjectId(doc.project);
  if (!_id || !project) return null;

  const idTimestamp = _id.getTimestamp ? _id.getTimestamp() : new Date();
  const createdAt = parseDate(doc.createdAt) || parseDate(doc.created_at) || idTimestamp;
  const updatedAt = getLatestDate(doc.updatedAt, doc.updated_at, createdAt) || createdAt;

  return {
    _id,
    agent: (doc.agent || '').toString().trim(),
    project,
    visitCount: parseNumber(doc.visitCount, 0) || 0,
    projectTitle: (doc.projectTitle || '').toString().trim(),
    address: (doc.address || '').toString().trim(),
    zipCode: (doc.zipCode || '').toString().trim(),
    city: (doc.city || '').toString().trim(),
    state: (doc.state || '').toString().trim(),
    country: (doc.country || '').toString().trim(),
    county: (doc.county || '').toString().trim(),
    timeSpent: parseNumber(doc.timeSpent, 0) || 0,
    builderName: (doc.builderName || '').toString().trim(),
    builderId: (doc.builderId || '').toString().trim(),
    digitalDelete: parseBoolean(doc.digitalDelete, false),
    createdAt,
    updatedAt
  };
}

export async function migrateIframeProjectAnalytics(): Promise<CollectionStats> {
  const stats: CollectionStats = { sourceCollection: 'iframeprojectanalytics', targetCollection: 'iframeprojectanalytics', totalFound: 0, processed: 0, upsertedCount: 0, modifiedCount: 0, matchedCount: 0, failedCount: 0, failedRecords: [] };

  console.log('================================================================');
  console.log(' Migrating IframeProjectAnalytics...');
  console.log(` Source: ${OLD_DB_URI}`);
  console.log(` Target: ${NEW_DB_URI}`);
  console.log('================================================================');

  const oldConn = await mongoose.createConnection(OLD_DB_URI).asPromise();
  const newConn = await mongoose.createConnection(NEW_DB_URI).asPromise();

  try {
    const sourceCol = oldConn.db!.collection('iframeprojectanalytics');
    const targetCol = newConn.db!.collection('iframeprojectanalytics');

    stats.totalFound = await sourceCol.countDocuments();
    console.log(` Found ${stats.totalFound} IframeProjectAnalytics records to migrate.`);

    if (stats.totalFound === 0) {
      console.log(' No iframeprojectanalytics found to migrate.');
      return stats;
    }

    const cursor = sourceCol.find({});
    let batch: any[] = [];
    let batchIndex = 0;

    for await (const doc of cursor) {
      try {
        const transformed = transformIframeProjectAnalytics(doc);
        if (transformed && transformed.project) {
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
        console.log(` Processed ${stats.processed}/${stats.totalFound} iframeprojectanalytics...`);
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

    console.log(` Successfully migrated ${stats.processed}/${stats.totalFound} iframeprojectanalytics.`);
    return stats;
  } finally {
    await oldConn.close();
    await newConn.close();
  }
}

// Run migration
// migrateIframeProjectAnalytics().catch(console.error);

