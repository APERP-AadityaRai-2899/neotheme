import dotenv from 'dotenv';
dotenv.config({ quiet: true });
import mongoose from 'mongoose';
import { toObjectId, parseDate, getLatestDate, parseNumber, parseBoolean, CollectionStats } from './helpers';

const OLD_DB_URI = process.env.OLD_MONGO_URI || 'mongodb://127.0.0.1:27017/neo-db';
const NEW_DB_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/neo_app';
const BATCH_SIZE = 500;

function transformAreaList(areas?: any[]): { areaId: string; title: string }[] {
  if (!Array.isArray(areas)) return [];
  return areas.map(a => ({
    areaId: (a?.areaId || '').toString().trim(),
    title: (a?.title || '').toString().trim()
  }));
}

function transformTrialDetails(trial?: Record<string, any>): Record<string, any> | null {
  if (!trial || typeof trial !== 'object') return null;
  return {
    trialNumber: parseNumber(trial.trialNumber, 1) || 1,
    totalTrialPayments: parseNumber(trial.totalTrialPayments, 1) || 1,
    isLastTrial: parseBoolean(trial.isLastTrial, false),
    originalPrice: parseNumber(trial.originalPrice, 0) || 0,
    trialPrice: parseNumber(trial.trialPrice, 0) || 0
  };
}

export function transformTransaction(doc: Record<string, any>): Record<string, any> | null {
  const _id = toObjectId(doc._id);
  const user = toObjectId(doc.user);
  if (!_id || !user) return null;

  const idTimestamp = _id.getTimestamp ? _id.getTimestamp() : new Date();
  const createdAt = parseDate(doc.createdAt) || parseDate(doc.created_at) || idTimestamp;
  const updatedAt = getLatestDate(doc.updatedAt, doc.updated_at, createdAt) || createdAt;

  const validStatus = [1, 2, 3, 4];
  const statusNum = parseNumber(doc.status, 1)!;
  const status = validStatus.includes(statusNum) ? statusNum : 1;

  const trialDetails = transformTrialDetails(doc.trialDetails);

  return {
    _id,
    user,
    invoiceNumber: parseNumber(doc.invoiceNumber, 1) || 1,
    agentName: (doc.agentName || '').trim(),
    showAdvertising: parseBoolean(doc.showAdvertising, false),
    subscription: toObjectId(doc.subscription),
    area: transformAreaList(doc.area),
    subscriptionName: (doc.subscriptionName || '').trim(),
    subscriptionMonths: (doc.subscriptionMonths || '').toString().trim(),
    subscriptionStartDate: (doc.subscriptionStartDate || '').toString().trim(),
    subscriptionEndDate: (doc.subscriptionEndDate || '').toString().trim(),
    price: parseNumber(doc.price, 0) || 0,
    discount: parseNumber(doc.discount, 0) || 0,
    discountPercentage: parseNumber(doc.discountPercentage, 0) || 0,
    couponName: (doc.couponName || '').trim(),
    couponCode: (doc.couponCode || '').trim(),
    couponType: (doc.couponType || '').trim(),
    finalPrice: parseNumber(doc.finalPrice, 0) || 0,
    currency: (doc.currency || 'USD').trim(),
    currencySymbol: (doc.currencySymbol || '$').trim(),
    userInformation: typeof doc.userInformation === 'object' && doc.userInformation !== null ? doc.userInformation : {},
    transactionId: (doc.transactionId || '').toString().trim(),
    transactionResponse: typeof doc.transactionResponse === 'object' && doc.transactionResponse !== null ? doc.transactionResponse : {},
    status,
    termOfUse: parseBoolean(doc.termOfUse, true),
    oldId: toObjectId(doc.oldId),
    originalOrderId: doc.originalOrderId ?? '',
    webhookEventId: (doc.webhookEventId || '').toString().trim(),
    subscriptionId: (doc.subscriptionId || '').toString().trim(),
    subscriptionCycle: parseNumber(doc.subscriptionCycle, 1) || 1,
    paymentCycleStart: parseDate(doc.paymentCycleStart, null),
    paymentCycleEnd: parseDate(doc.paymentCycleEnd, null),
    paymentMode: doc.paymentMode === 'Auto' ? 'Auto' : 'Direct',
    paymentMethod: (doc.paymentMethod || 'Authorize.net').trim(),
    isPaid: parseBoolean(doc.isPaid, false),
    description: (doc.description || '').trim(),
    isTrialPayment: parseBoolean(doc.isTrialPayment, false),
    isRegularPayment: parseBoolean(doc.isRegularPayment, true),
    isRecurring: parseBoolean(doc.isRecurring, false),
    trialDetails,
    txnCancelReason: (doc.txnCancelReason || '').toString().trim(),
    successTxnwebhook: doc.successTxnwebhook || undefined,
    cancelTxnwebhook: doc.cancelTxnwebhook || undefined,
    createdAt,
    updatedAt
  };
}

export async function migrateTransactions(): Promise<CollectionStats> {
  const stats: CollectionStats = {
    sourceCollection: 'transactions',
    targetCollection: 'transactions',
    totalFound: 0,
    processed: 0,
    upsertedCount: 0,
    modifiedCount: 0,
    matchedCount: 0,
    failedCount: 0,
    failedRecords: []
  };

  console.log('================================================================');
  console.log(' Migrating Transactions...');
  console.log(` Source: ${OLD_DB_URI}`);
  console.log(` Target: ${NEW_DB_URI}`);
  console.log('================================================================');

  const oldConn = await mongoose.createConnection(OLD_DB_URI).asPromise();
  const newConn = await mongoose.createConnection(NEW_DB_URI).asPromise();

  try {
    const sourceCol = oldConn.db!.collection('transactions');
    const targetCol = newConn.db!.collection('transactions');

    stats.totalFound = await sourceCol.countDocuments();
    console.log(` Found ${stats.totalFound} Transaction records to migrate.`);

    if (stats.totalFound === 0) {
      console.log(' No transactions found to migrate.');
      return stats;
    }

    const cursor = sourceCol.find({});
    let batch: any[] = [];
    let batchIndex = 0;

    for await (const doc of cursor) {
      try {
        const transformed = transformTransaction(doc);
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
        console.log(` Processed ${stats.processed}/${stats.totalFound} transactions...`);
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
    console.log(` Transactions migrated successfully: ${stats.upsertedCount} upserted, ${stats.failedCount} failed`);
    console.log('================================================================\n');

    return stats;
  } finally {
    await oldConn.close();
    await newConn.close();
  }
}

// Run migration
// migrateTransactions().catch(console.error);
