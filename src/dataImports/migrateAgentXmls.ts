import dotenv from 'dotenv';
dotenv.config({ quiet: true });
import mongoose from 'mongoose';
import { toObjectId, parseDate, getLatestDate, parseBoolean, CollectionStats } from './helpers';

const OLD_DB_URI = process.env.OLD_MONGO_URI || 'mongodb://127.0.0.1:27017/neo-db';
const NEW_DB_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/neo_app';
const BATCH_SIZE = 500;

export function transformAgentXml(doc: Record<string, any>): Record<string, any> | null {
  const _id = toObjectId(doc._id);
  if (!_id) return null;

  const idTimestamp = _id.getTimestamp ? _id.getTimestamp() : new Date();
  const createdAt = parseDate(doc.createdAt) || parseDate(doc.created_at) || idTimestamp;
  const updatedAt = getLatestDate(doc.updatedAt, doc.updated_at, createdAt) || createdAt;

  const user = Array.isArray(doc.user) ? doc.user.map((u: any) => {
    const userId = toObjectId(u.userId);
    if (!userId) return null;
    return {
      userId,
      email: (u.email || '').toString().trim().toLowerCase(),
      fullName: (u.fullName || '').toString().trim(),
      userFound: parseBoolean(u.userFound, false)
    };
  }).filter(Boolean) : [];

  return {
    _id,
    agentGroup: (doc.agentGroup || '').toString().trim(),
    date: parseDate(doc.date),
    status: parseBoolean(doc.status, false),
    xmlLink: (doc.xmlLink || '').toString().trim(),
    digitalDelete: parseBoolean(doc.digitalDelete, false),
    user,
    createdAt,
    updatedAt
  };
}

export async function migrateAgentXmls(): Promise<CollectionStats> {
  const stats: CollectionStats = { sourceCollection: 'agentsxmls', targetCollection: 'agentxmls', totalFound: 0, processed: 0, upsertedCount: 0, modifiedCount: 0, matchedCount: 0, failedCount: 0, failedRecords: [] };

  console.log('================================================================');
  console.log(' Migrating AgentsXML...');
  console.log(` Source: ${OLD_DB_URI}`);
  console.log(` Target: ${NEW_DB_URI}`);
  console.log('================================================================');

  const oldConn = await mongoose.createConnection(OLD_DB_URI).asPromise();
  const newConn = await mongoose.createConnection(NEW_DB_URI).asPromise();

  try {
    const sourceCol = oldConn.db!.collection('agentsxmls');
    const targetCol = newConn.db!.collection('agentxmls');

    stats.totalFound = await sourceCol.countDocuments();
    console.log(` Found ${stats.totalFound} AgentsXML records to migrate.`);

    if (stats.totalFound === 0) {
      console.log(' No agentsxmls found to migrate.');
      return stats;
    }

    const cursor = sourceCol.find({});
    let batch: any[] = [];
    let batchIndex = 0;

    for await (const doc of cursor) {
      try {
        const transformed = transformAgentXml(doc);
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
        console.log(` Processed ${stats.processed}/${stats.totalFound} agentsxmls...`);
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

    console.log(` Successfully migrated ${stats.processed}/${stats.totalFound} agentsxmls.`);
    return stats;
  } finally {
    await oldConn.close();
    await newConn.close();
  }
}

// Run migration
// migrateAgentXmls().catch(console.error);
