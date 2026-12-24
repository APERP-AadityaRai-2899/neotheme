import dotenv from 'dotenv';
dotenv.config({ quiet: true });

import mongoose from 'mongoose';
import { toObjectId, parseDate, getLatestDate, parseNumber, parseBoolean, CollectionStats } from './helpers';

/**
 * --------------------------------------------------------------------------------
 * Whatsapp & Chat Contacts Migration Script
 * --------------------------------------------------------------------------------
 */

const OLD_DB_URI = process.env.OLD_MONGO_URI || 'mongodb://127.0.0.1:27017/neo-db';
const NEW_DB_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/neo_app';
const BATCH_SIZE = 500;

export function transformWhatsappContact(doc: Record<string, any>): Record<string, any> | null {
  const _id = toObjectId(doc._id);
  if (!_id) return null;

  const idTimestamp = _id.getTimestamp ? _id.getTimestamp() : new Date();
  const createdAt = parseDate(doc.createdAt) || parseDate(doc.created_at) || idTimestamp;
  const updatedAt = getLatestDate(doc.updatedAt, doc.updated_at, createdAt) || createdAt;

  const validLangs = ['en', 'es', 'pt', 'zh', 'it', 'fr', 'hi', 'de'];
  const language = validLangs.includes(doc.language) ? doc.language : 'en';

  const validTypes = [1, 2, 3];
  const typeNum = parseNumber(doc.type, 1)!;
  const type = validTypes.includes(typeNum) ? typeNum : 1;

  return {
    _id,
    name: (doc.name || '').trim(),
    firstName: (doc.firstName || '').trim(),
    lastName: (doc.lastName || '').trim(),
    mobile: (doc.mobile || '').trim(),
    city: (doc.city || '').trim(),
    state: (doc.state || '').trim(),
    country: (doc.country || '').trim(),
    message: (doc.message || '').trim(),
    email: (doc.email || '').toLowerCase().trim(),
    link: (doc.link || '').trim(),
    type,
    isReplied: parseBoolean(doc.isReplied, false),
    sendNewsletters: parseBoolean(doc.sendNewsletters, false),
    sendCommercial: parseBoolean(doc.sendCommercial, false),
    digitalDelete: parseBoolean(doc.digitalDelete, false),
    agentOrBuyer: ['agent', 'buyer', ''].includes(doc.agentOrBuyer) ? doc.agentOrBuyer : '',
    language,
    isPremium: doc.isPremium === 'Y' ? 'Y' : 'N',
    isLennarProject: parseBoolean(doc.isLennarProject, false),
    areYouAgent: parseBoolean(doc.areYouAgent, false),
    dnum: (doc.dnum || '').toString().trim(),
    cnum: (doc.cnum || '').toString().trim(),
    cname: (doc.cname || '').toString().trim(),
    pnum: (doc.pnum || '').toString().trim(),
    pname: (doc.pname || '').toString().trim(),
    sendBuilderEmailForFreeAndPro: parseBoolean(doc.sendBuilderEmailForFreeAndPro, false),
    createdAt,
    updatedAt
  };
}

export async function migrateWhatsappContacts(): Promise<CollectionStats> {
  const stats: CollectionStats = { sourceCollection: 'whatsappcontacts', targetCollection: 'whatsappcontacts', totalFound: 0, processed: 0, upsertedCount: 0, modifiedCount: 0, matchedCount: 0, failedCount: 0, failedRecords: [] };

  console.log('================================================================');
  console.log(' Migrating Whatsapp & Chat Contacts...');
  console.log(` Source: ${OLD_DB_URI} (whatsappcontacts)`);
  console.log(` Target: ${NEW_DB_URI} (whatsappcontacts)`);
  console.log('================================================================');

  const oldConn = await mongoose.createConnection(OLD_DB_URI).asPromise();
  const newConn = await mongoose.createConnection(NEW_DB_URI).asPromise();

  try {
    const sourceCol = oldConn.db!.collection('whatsappcontacts');
    const targetCol = newConn.db!.collection('whatsappcontacts');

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
        const transformed = transformWhatsappContact(doc);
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
    console.log(` Whatsapp Contacts migrated successfully: ${stats.upsertedCount} upserted, ${stats.failedCount} failed`);
    console.log('================================================================\n');

    return stats;
  } finally {
    await oldConn.close();
    await newConn.close();
  }
}

// Run migration
// migrateWhatsappContacts().catch(console.error);
