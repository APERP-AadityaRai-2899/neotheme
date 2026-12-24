import dotenv from 'dotenv';
dotenv.config({ quiet: true });
import mongoose from 'mongoose';
import { toObjectId, parseDate, getLatestDate, parseNumber, parseBoolean, CollectionStats } from './helpers';

const OLD_DB_URI = process.env.OLD_MONGO_URI || 'mongodb://127.0.0.1:27017/neo-db';
const NEW_DB_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/neo_app';
const BATCH_SIZE = 500;

export function transformAdminSubscription(doc: Record<string, any>): Record<string, any> | null {
  const _id = toObjectId(doc._id);
  const user = toObjectId(doc.user);
  const project = toObjectId(doc.project);
  if (!_id || !user || !project) return null;

  const idTimestamp = _id.getTimestamp ? _id.getTimestamp() : new Date();
  const createdAt = parseDate(doc.createdAt) || parseDate(doc.created_at) || idTimestamp;
  const updatedAt = getLatestDate(doc.updatedAt, doc.updated_at, createdAt) || createdAt;

  const validStatus = [0, 1, 2, 3, 4, 5, 6];
  const statusNum = parseNumber(doc.subscriptionStatus, 0)!;
  const subscriptionStatus = validStatus.includes(statusNum) ? statusNum : 0;

  const validTypes = [1, 2, 3, 4];
  const typeNum = parseNumber(doc.subscriptionType, 1)!;
  const subscriptionType = validTypes.includes(typeNum) ? typeNum : 1;

  return {
    _id,
    user,
    builder: toObjectId(doc.builder),
    project,
    transactionId: (doc.transactionId || '').toString().trim(),
    subscriptionId: (doc.subscriptionId || '').toString().trim(),
    suspendedId: (doc.suspendedId || '').toString().trim(),
    isCancelSubscriptionByUser: parseBoolean(doc.isCancelSubscriptionByUser, false),
    isCancelSubscriptionByServer: parseBoolean(doc.isCancelSubscriptionByServer, false),
    cancelSubscriptionByUserDate: parseDate(doc.cancelSubscriptionByUserDate, null),
    projectTitle: (doc.projectTitle || '').trim(),
    planName: (doc.planName || '').trim(),
    projectLocation: (doc.projectLocation || '').trim(),
    userName: (doc.userName || '').trim(),
    editContact: doc.editContact === 'yes' ? 'yes' : 'no',
    subscriptionStatus,
    subscriptionType,
    proStatus: parseBoolean(doc.proStatus, false),
    price: parseNumber(doc.price, 0) || 0,
    currency: (doc.currency || 'USD').trim(),
    currencySymbol: (doc.currencySymbol || '$').trim(),
    specialOffer: parseNumber(doc.specialOffer, 0) || 0,
    startDate: parseDate(doc.startDate, null),
    endDate: parseDate(doc.endDate, null),
    status: parseBoolean(doc.status, true),
    askUpdateCard: parseBoolean(doc.askUpdateCard, false),
    isSuspended: parseBoolean(doc.isSuspended, false),
    digitalDelete: parseBoolean(doc.digitalDelete, false),
    createdAt,
    updatedAt
  };
}

export async function migrateAdminSubscriptions(): Promise<CollectionStats> {
  const stats: CollectionStats = { sourceCollection: 'adminsubscriptions', targetCollection: 'adminsubscriptions', totalFound: 0, processed: 0, upsertedCount: 0, modifiedCount: 0, matchedCount: 0, failedCount: 0, failedRecords: [] };

  console.log('================================================================');
  console.log(' Migrating Admin Subscriptions...');
  console.log(` Source: ${OLD_DB_URI}`);
  console.log(` Target: ${NEW_DB_URI}`);
  console.log('================================================================');

  const oldConn = await mongoose.createConnection(OLD_DB_URI).asPromise();
  const newConn = await mongoose.createConnection(NEW_DB_URI).asPromise();

  try {
    const sourceCol = oldConn.db!.collection('adminsubscriptions');
    const targetCol = newConn.db!.collection('adminsubscriptions');

    stats.totalFound = await sourceCol.countDocuments();
    console.log(` Found ${stats.totalFound} AdminSubscription records to migrate.`);

    if (stats.totalFound === 0) {
      console.log(' No admin subscriptions found to migrate.');
      return stats;
    }

    const cursor = sourceCol.find({});
    let batch: any[] = [];
    let batchIndex = 0;

    for await (const doc of cursor) {
      try {
        const transformed = transformAdminSubscription(doc);
        if (transformed && transformed.user && transformed.project) {
          batch.push({ replaceOne: { filter: { _id: transformed._id }, replacement: transformed, upsert: true }});
        }
      } catch (err: any) {
        stats.failedCount++;
        stats.failedRecords.push({
          id: doc._id?.toString(),
          batchIndex,
          message: err.message || 'Transform error'
        });
      }

      if (batch.length >= BATCH_SIZE) {
        batchIndex++;
        const res = await targetCol.bulkWrite(batch, { ordered: false });
        stats.processed += batch.length;
        stats.upsertedCount += res.upsertedCount || 0;
        stats.modifiedCount += res.modifiedCount || 0;
        stats.matchedCount += res.matchedCount || 0;
        console.log(` Processed ${stats.processed}/${stats.totalFound} admin subscriptions...`);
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
    console.log(` Admin Subscriptions migrated successfully: ${stats.upsertedCount} upserted, ${stats.failedCount} failed`);
    console.log('================================================================\n');

    return stats;
  } finally {
    await oldConn.close();
    await newConn.close();
  }
}

// Run migration
// migrateAdminSubscriptions().catch(console.error);
