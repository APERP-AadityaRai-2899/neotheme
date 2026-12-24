import dotenv from 'dotenv';
dotenv.config({ quiet: true });
import mongoose from 'mongoose';
import { toObjectId, parseDate, getLatestDate, parseNumber, parseBoolean, CollectionStats } from './helpers';

const OLD_DB_URI = process.env.OLD_MONGO_URI || 'mongodb://127.0.0.1:27017/neo-db';
const NEW_DB_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/neo_app';
const BATCH_SIZE = 500;

export function transformProjectAnalytics(doc: Record<string, any>): Record<string, any> | null {
  const _id = toObjectId(doc._id);
  const project = toObjectId(doc.project);
  if (!_id || !project) return null;

  const idTimestamp = _id.getTimestamp ? _id.getTimestamp() : new Date();
  const createdAt = parseDate(doc.createdAt) || parseDate(doc.created_at) || idTimestamp;
  const updatedAt = getLatestDate(doc.updatedAt, doc.updated_at, createdAt) || createdAt;
  const date = parseDate(doc.date, null);

  return {
    _id,
    project,
    count: parseNumber(doc.count, 0) || 0,
    phoneCount: parseNumber(doc.phoneCount, 0) || 0,
    whatsappCount: parseNumber(doc.whatsappCount, 0) || 0,
    emailLeads: parseNumber(doc.emailLeads, 0) || 0,
    digitalDelete: parseBoolean(doc.digitalDelete, false),
    date,
    createdAt,
    updatedAt
  };
}

export async function migrateProjectAnalytics(): Promise<CollectionStats> {
  const stats: CollectionStats = { sourceCollection: 'newprojectviews', targetCollection: 'projectanalytics', totalFound: 0, processed: 0, upsertedCount: 0, modifiedCount: 0, matchedCount: 0, failedCount: 0, failedRecords: [] };

  console.log('================================================================');
  console.log(' Migrating ProjectAnalytics (Source: newprojectviews -> Target: projectanalytics)...');
  console.log(` Source: ${OLD_DB_URI}`);
  console.log(` Target: ${NEW_DB_URI}`);
  console.log('================================================================');

  const oldConn = await mongoose.createConnection(OLD_DB_URI).asPromise();
  const newConn = await mongoose.createConnection(NEW_DB_URI).asPromise();

  try {
    const sourceCol = oldConn.db!.collection('newprojectviews');
    const targetCol = newConn.db!.collection('projectanalytics');

    stats.totalFound = await sourceCol.countDocuments();
    console.log(` Found ${stats.totalFound} legacy newprojectviews records to migrate.`);

    if (stats.totalFound === 0) {
      console.log(' No records found to migrate.');
      return stats;
    }

    const cursor = sourceCol.find({});
    let batch: any[] = [];
    let batchIndex = 0;

    for await (const doc of cursor) {
      try {
        const transformed = transformProjectAnalytics(doc);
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
        console.log(` Processed ${stats.processed}/${stats.totalFound} projectanalytics...`);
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

    console.log(` Successfully migrated ${stats.processed}/${stats.totalFound} projectanalytics.`);
    return stats;
  } finally {
    await oldConn.close();
    await newConn.close();
  }
}

// Run migration
// (This modal name is newprojectviews in previous project I change name to projectAnalytics in new model because we don't use new project anywhere)
// migrateProjectAnalytics().catch(console.error);
