import dotenv from 'dotenv';
dotenv.config({ quiet: true });
import mongoose from 'mongoose';
import { toObjectId, parseDate, getLatestDate, parseNumber, parseBoolean, CollectionStats } from './helpers';

const OLD_DB_URI = process.env.OLD_MONGO_URI || 'mongodb://127.0.0.1:27017/neo-db';
const NEW_DB_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/neo_app';
const BATCH_SIZE = 500;

export function transformUserSubscription(doc: Record<string, any>): Record<string, any> | null {
  const _id = toObjectId(doc._id);
  const user = toObjectId(doc.user);
  if (!_id || !user) return null;

  const idTimestamp = _id.getTimestamp ? _id.getTimestamp() : new Date();
  const createdAt = parseDate(doc.createdAt) || parseDate(doc.created_at) || idTimestamp;
  const updatedAt = getLatestDate(doc.updatedAt, doc.updated_at, createdAt) || createdAt;

  const validLangs = ['en', 'es', 'pt', 'zh', 'it', 'fr', 'hi', 'de'];
  const lang = validLangs.includes(doc.lang) ? doc.lang : 'en';

  const validStatus = [0, 1, 2, 3, 4, 5];
  const subStatusNum = parseNumber(doc.subscriptionStatus, 0)!;
  const subscriptionStatus = validStatus.includes(subStatusNum) ? subStatusNum : 0;

  return {
    _id,
    user,
    name: (doc.name || '').trim(),
    description: (doc.description || '').trim(),
    showAdvertising: parseBoolean(doc.showAdvertising, false),
    areaId: (doc.areaId || '').toString().trim(),
    areaTitle: (doc.areaTitle || '').trim(),
    months: parseNumber(doc.months, 1) || 1,
    price: parseNumber(doc.price, 0) || 0,
    fprice: parseNumber(doc.fprice, 60) || 60,
    currency: (doc.currency || 'USD').trim(),
    currencySymbol: (doc.currencySymbol || '$').trim(),
    status: parseBoolean(doc.status, true),
    expiryDate: (doc.expiryDate || '').toString().trim(),
    domain: (doc.domain || '').trim(),
    lang,
    remainingDays: parseNumber(doc.remainingDays, 0) || 0,
    iFrameCode: (doc.iFrameCode || '').trim(),
    mainColor: (doc.mainColor || '').trim(),
    secondaryColor: (doc.secondaryColor || '').trim(),
    landingPage: (doc.landingPage || '').trim(),
    landingUniqueCode: (doc.landingUniqueCode || '').trim(),
    isCancelSubscriptionByUser: parseBoolean(doc.isCancelSubscriptionByUser, false),
    isCancelSubscriptionByServer: parseBoolean(doc.isCancelSubscriptionByServer, false),
    cancelSubscriptionByUserDate: parseDate(doc.cancelSubscriptionByUserDate, null),
    subscriptionStatus,
    transactionId: toObjectId(doc.transactionId),
    subscriptionId: (doc.subscriptionId || '').toString().trim(),
    firstSubscriptionDate: parseDate(doc.firstSubscriptionDate, null),
    lastRenewalDate: parseDate(doc.lastRenewalDate, null),
    lastRenewalMode: (doc.lastRenewalMode || '').trim(),
    startDate: parseDate(doc.startDate, null),
    endDate: parseDate(doc.endDate, null),
    currentCycle: parseNumber(doc.currentCycle, 0) || 0,
    paymentCycles: parseNumber(doc.paymentCycles, 0) || 0,
    nextPaymentDate: parseDate(doc.nextPaymentDate, null),
    trialOccurrences: parseNumber(doc.trialOccurrences, 0) || 0,
    trialPaymentsMade: parseNumber(doc.trialPaymentsMade, 0) || 0,
    trialComplete: parseBoolean(doc.trialComplete, false),
    nextPaymentAmount: parseNumber(doc.nextPaymentAmount, 0) || 0,
    digitalDelete: parseBoolean(doc.digitalDelete, false),
    createdAt,
    updatedAt
  };
}

export async function migrateUserSubscriptions(): Promise<CollectionStats> {
  const stats: CollectionStats = { sourceCollection: 'usersubscriptions', targetCollection: 'usersubscriptions', totalFound: 0, processed: 0, upsertedCount: 0, modifiedCount: 0, matchedCount: 0, failedCount: 0, failedRecords: [] };

  console.log('================================================================');
  console.log(' Migrating User Subscriptions...');
  console.log(` Source: ${OLD_DB_URI}`);
  console.log(` Target: ${NEW_DB_URI}`);
  console.log('================================================================');

  const oldConn = await mongoose.createConnection(OLD_DB_URI).asPromise();
  const newConn = await mongoose.createConnection(NEW_DB_URI).asPromise();

  try {
    const sourceCol = oldConn.db!.collection('usersubscriptions');
    const targetCol = newConn.db!.collection('usersubscriptions');

    stats.totalFound = await sourceCol.countDocuments();
    console.log(` Found ${stats.totalFound} UserSubscription records to migrate.`);

    if (stats.totalFound === 0) {
      console.log(' No user subscriptions found to migrate.');
      return stats;
    }

    const cursor = sourceCol.find({});
    let batch: any[] = [];
    let batchIndex = 0;

    for await (const doc of cursor) {
      try {
        const transformed = transformUserSubscription(doc);
        if (transformed && transformed.user) {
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
        console.log(` Processed ${stats.processed}/${stats.totalFound} user subscriptions...`);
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
    console.log(` User Subscriptions migrated successfully: ${stats.upsertedCount} upserted, ${stats.failedCount} failed`);
    console.log('================================================================\n');

    return stats;
  } finally {
    await oldConn.close();
    await newConn.close();
  }
}

// Run migration
// migrateUserSubscriptions().catch(console.error);
