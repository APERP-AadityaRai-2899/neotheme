import dotenv from 'dotenv';
dotenv.config({ quiet: true });
import mongoose from 'mongoose';
import { toObjectId, parseDate, getLatestDate, parseBoolean, CollectionStats } from './helpers';

const OLD_DB_URI = process.env.OLD_MONGO_URI || 'mongodb://127.0.0.1:27017/neo-db';
const NEW_DB_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/neo_app';
const BATCH_SIZE = 500;

export function transformSeoCategoryLocalityCity(doc: Record<string, any>): Record<string, any> | null {
  const _id = toObjectId(doc._id);
  if (!_id) return null;

  const idTimestamp = _id.getTimestamp ? _id.getTimestamp() : new Date();
  const createdAt = parseDate(doc.createdAt) || parseDate(doc.created_at) || idTimestamp;
  const updatedAt = getLatestDate(doc.updatedAt, doc.updated_at, createdAt) || createdAt;

  const image = doc.image ? {
    original: (doc.image.original || '').toString().trim(),
    large: (doc.image.large || '').toString().trim(),
    name: (doc.image.name || '').toString().trim(),
    slug: (doc.image.slug || '').toString().trim()
  } : undefined;

  return {
    _id,
    type: (doc.type || '').toString().trim(),
    categoryType: (doc.categoryType || '').toString().trim(),
    state: (doc.state || '').toString().trim(),
    title: (doc.title || '').toString().trim(),
    image,
    descriptionEN: (doc.descriptionEN || '').toString().trim(),
    descriptionES: (doc.descriptionES || '').toString().trim(),
    descriptionPT: (doc.descriptionPT || '').toString().trim(),
    descriptionIT: (doc.descriptionIT || '').toString().trim(),
    descriptionFR: (doc.descriptionFR || '').toString().trim(),
    descriptionHI: (doc.descriptionHI || '').toString().trim(),
    descriptionZH: (doc.descriptionZH || '').toString().trim(),
    descriptionDE: (doc.descriptionDE || '').toString().trim(),
    digitalDelete: parseBoolean(doc.digitalDelete, false),
    createdAt,
    updatedAt
  };
}

export async function migrateSeoCategoryLocalityCities(): Promise<CollectionStats> {
  const stats: CollectionStats = { sourceCollection: 'seocategorylocalitycities', targetCollection: 'seocategorylocalitycities', totalFound: 0, processed: 0, upsertedCount: 0, modifiedCount: 0, matchedCount: 0, failedCount: 0, failedRecords: [] };

  console.log('================================================================');
  console.log(' Migrating SeoCategoryLocalityCities...');
  console.log(` Source: ${OLD_DB_URI}`);
  console.log(` Target: ${NEW_DB_URI}`);
  console.log('================================================================');

  const oldConn = await mongoose.createConnection(OLD_DB_URI).asPromise();
  const newConn = await mongoose.createConnection(NEW_DB_URI).asPromise();

  try {
    const sourceCol = oldConn.db!.collection('seocategorylocalitycities');
    const targetCol = newConn.db!.collection('seocategorylocalitycities');

    stats.totalFound = await sourceCol.countDocuments();
    console.log(` Found ${stats.totalFound} SeoCategoryLocalityCity records to migrate.`);

    if (stats.totalFound === 0) {
      console.log(' No seocategorylocalitycities found to migrate.');
      return stats;
    }

    const cursor = sourceCol.find({});
    let batch: any[] = [];
    let batchIndex = 0;

    for await (const doc of cursor) {
      try {
        const transformed = transformSeoCategoryLocalityCity(doc);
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
        console.log(` Processed ${stats.processed}/${stats.totalFound} seocategorylocalitycities...`);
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

    console.log(` Successfully migrated ${stats.processed}/${stats.totalFound} seocategorylocalitycities.`);
    return stats;
  } finally {
    await oldConn.close();
    await newConn.close();
  }
}

// Run migration
// migrateSeoCategoryLocalityCities().catch(console.error);
