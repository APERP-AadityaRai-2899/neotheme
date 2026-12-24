import dotenv from 'dotenv';
dotenv.config({ quiet: true });
import mongoose from 'mongoose';
import { toObjectId, parseDate, getLatestDate, parseNumber, parseBoolean, CollectionStats } from './helpers';

const OLD_DB_URI = process.env.OLD_MONGO_URI || 'mongodb://127.0.0.1:27017/neo-db';
const NEW_DB_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/neo_app';
const BATCH_SIZE = 500;

function transformUpdateTypes(items?: any[]): { oldPrice: number; newPrice: number; type: string; name: string; link: string }[] {
  if (!Array.isArray(items)) return [];
  return items.map(i => ({
    oldPrice: parseNumber(i?.oldPrice, -1) ?? -1,
    newPrice: parseNumber(i?.newPrice, -1) ?? -1,
    type: (i?.type || '').toString().trim(),
    name: (i?.name || '').toString().trim(),
    link: (i?.link || '').toString().trim()
  }));
}

export function transformProjectUpdateDetail(doc: Record<string, any>): Record<string, any> | null {
  const _id = toObjectId(doc._id);
  const projectId = toObjectId(doc.projectId);
  if (!_id || !projectId) return null;

  const idTimestamp = _id.getTimestamp ? _id.getTimestamp() : new Date();
  const createdAt = parseDate(doc.createdAt) || parseDate(doc.created_at) || idTimestamp;
  const updatedAt = getLatestDate(doc.updatedAt, doc.updated_at, createdAt) || createdAt;

  return {
    _id,
    projectId,
    link: (doc.link || '').toString().trim(),
    title: (doc.title || '').toString().trim(),
    img: (doc.img || '').toString().trim(),
    location: (doc.location || '').toString().trim(),
    homedesign: transformUpdateTypes(doc.homedesign),
    building: transformUpdateTypes(doc.building),
    residence: transformUpdateTypes(doc.residence),
    availablityChanged: transformUpdateTypes(doc.availablityChanged),
    isHomeDesignUploaded: parseBoolean(doc.isHomeDesignUploaded, false),
    isCollectionUploaded: parseBoolean(doc.isCollectionUploaded, false),
    isAgentDetailUpdated: parseBoolean(doc.isAgentDetailUpdated, false),
    digitalDelete: parseBoolean(doc.digitalDelete, false),
    createdAt,
    updatedAt
  };
}

export async function migrateProjectUpdateDetails(): Promise<CollectionStats> {
  const stats: CollectionStats = { sourceCollection: 'projectupdatedetails', targetCollection: 'projectupdatedetails', totalFound: 0, processed: 0, upsertedCount: 0, modifiedCount: 0, matchedCount: 0, failedCount: 0, failedRecords: [] };

  console.log('================================================================');
  console.log(' Migrating ProjectUpdateDetails...');
  console.log(` Source: ${OLD_DB_URI}`);
  console.log(` Target: ${NEW_DB_URI}`);
  console.log('================================================================');

  const oldConn = await mongoose.createConnection(OLD_DB_URI).asPromise();
  const newConn = await mongoose.createConnection(NEW_DB_URI).asPromise();

  try {
    const sourceCol = oldConn.db!.collection('projectupdatedetails');
    const targetCol = newConn.db!.collection('projectupdatedetails');

    stats.totalFound = await sourceCol.countDocuments();
    console.log(` Found ${stats.totalFound} ProjectUpdateDetail records to migrate.`);

    if (stats.totalFound === 0) {
      console.log(' No projectupdatedetails found to migrate.');
      return stats;
    }

    const cursor = sourceCol.find({});
    let batch: any[] = [];
    let batchIndex = 0;

    for await (const doc of cursor) {
      try {
        const transformed = transformProjectUpdateDetail(doc);
        if (transformed && transformed.projectId) {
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
        console.log(` Processed ${stats.processed}/${stats.totalFound} projectupdatedetails...`);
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

    console.log(` Successfully migrated ${stats.processed}/${stats.totalFound} projectupdatedetails.`);
    return stats;
  } finally {
    await oldConn.close();
    await newConn.close();
  }
}

// Run migration
// migrateProjectUpdateDetails().catch(console.error);
