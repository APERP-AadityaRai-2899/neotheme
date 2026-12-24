import dotenv from 'dotenv';
dotenv.config({ quiet: true });
import mongoose from 'mongoose';
import { toObjectId, parseDate, getLatestDate, parseBoolean, CollectionStats } from './helpers';

const OLD_DB_URI = process.env.OLD_MONGO_URI || 'mongodb://127.0.0.1:27017/neo-db';
const NEW_DB_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/neo_app';
const BATCH_SIZE = 500;

export function transformProjectNewsletter(doc: Record<string, any>): Record<string, any> | null {
  const _id = toObjectId(doc._id);
  const user = toObjectId(doc.user);
  const project = toObjectId(doc.project);
  if (!_id || !user || !project) return null;

  const idTimestamp = _id.getTimestamp ? _id.getTimestamp() : new Date();
  const createdAt = parseDate(doc.createdAt) || parseDate(doc.created_at) || idTimestamp;
  const updatedAt = getLatestDate(doc.updatedAt, doc.updated_at, createdAt) || createdAt;

  return {
    _id,
    user,
    project,
    zipCode: (doc.zipCode || '').toString().trim(),
    acceptTerms: parseBoolean(doc.acceptTerms, false),
    digitalDelete: parseBoolean(doc.digitalDelete, false),
    createdAt,
    updatedAt
  };
}

export async function migrateProjectNewsletters(): Promise<CollectionStats> {
  const stats: CollectionStats = { sourceCollection: 'projectnewsletters', targetCollection: 'projectnewsletters', totalFound: 0, processed: 0, upsertedCount: 0, modifiedCount: 0, matchedCount: 0, failedCount: 0, failedRecords: [] };

  console.log('================================================================');
  console.log(' Migrating ProjectNewsletters...');
  console.log(` Source: ${OLD_DB_URI}`);
  console.log(` Target: ${NEW_DB_URI}`);
  console.log('================================================================');

  const oldConn = await mongoose.createConnection(OLD_DB_URI).asPromise();
  const newConn = await mongoose.createConnection(NEW_DB_URI).asPromise();

  try {
    const sourceCol = oldConn.db!.collection('projectnewsletters');
    const targetCol = newConn.db!.collection('projectnewsletters');

    stats.totalFound = await sourceCol.countDocuments();
    console.log(` Found ${stats.totalFound} ProjectNewsletter records to migrate.`);

    if (stats.totalFound === 0) {
      console.log(' No projectnewsletters found to migrate.');
      return stats;
    }

    const cursor = sourceCol.find({});
    let batch: any[] = [];
    let batchIndex = 0;

    for await (const doc of cursor) {
      try {
        const transformed = transformProjectNewsletter(doc);
        if (transformed && transformed.user && transformed.project) {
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
        console.log(` Processed ${stats.processed}/${stats.totalFound} projectnewsletters...`);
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

    console.log(` Successfully migrated ${stats.processed}/${stats.totalFound} projectnewsletters.`);
    return stats;
  } finally {
    await oldConn.close();
    await newConn.close();
  }
}

// Run migration
// migrateProjectNewsletters().catch(console.error);
