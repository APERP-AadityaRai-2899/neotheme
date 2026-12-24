import dotenv from 'dotenv';
dotenv.config({ quiet: true });
import mongoose from 'mongoose';
import { toObjectId, parseDate, getLatestDate, parseNumber, parseBoolean, CollectionStats } from './helpers';

const OLD_DB_URI = process.env.OLD_MONGO_URI || 'mongodb://127.0.0.1:27017/neo-db';
const NEW_DB_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/neo_app';
const BATCH_SIZE = 500;

export function transformBuilderTransaction(doc: Record<string, any>): Record<string, any> | null {
  const _id = toObjectId(doc._id);
  const user = toObjectId(doc.user);
  const project = toObjectId(doc.project);
  if (!_id || !user || !project) return null;

  const idTimestamp = _id.getTimestamp ? _id.getTimestamp() : new Date();
  const createdAt = parseDate(doc.createdAt) || parseDate(doc.created_at) || idTimestamp;
  const updatedAt = getLatestDate(doc.updatedAt, doc.updated_at, createdAt) || createdAt;

  const validStatus = [1, 2, 3, 4];
  const statusNum = parseNumber(doc.status, 1)!;
  const status = validStatus.includes(statusNum) ? statusNum : 1;

  const planTypeNum = parseNumber(doc.planType, 1)!;
  const planType = [1, 2].includes(planTypeNum) ? planTypeNum : 1;

  return {
    _id,
    user,
    project,
    invoiceNumber: parseNumber(doc.invoiceNumber, 1) || 1,
    projectTitle: (doc.projectTitle || '').trim(),
    projectLocation: (doc.projectLocation || '').trim(),
    userName: (doc.userName || '').trim(),
    planName: (doc.planName || '').trim(),
    planType,
    productDescription: (doc.productDescription || '').trim(),
    price: parseNumber(doc.price, 0) || 0,
    currency: (doc.currency || 'USD').trim(),
    currencySymbol: (doc.currencySymbol || '$').trim(),
    userInformation: typeof doc.userInformation === 'object' && doc.userInformation !== null ? doc.userInformation : {},
    transactionId: (doc.transactionId || '').toString().trim(),
    transactionResponse: typeof doc.transactionResponse === 'object' && doc.transactionResponse !== null ? doc.transactionResponse : {},
    specialOffer: parseNumber(doc.specialOffer, 0) || 0,
    status,
    termOfUse: parseBoolean(doc.termOfUse, true),
    startDate: parseDate(doc.startDate, null),
    endDate: parseDate(doc.endDate, null),
    txnCancelReason: (doc.txnCancelReason || '').toString().trim(),
    webhookEventId: (doc.webhookEventId || '').toString().trim(),
    paymentMode: doc.paymentMode === 'Auto' ? 'Auto' : 'Authorize.net',
    isRecurring: parseBoolean(doc.isRecurring, false),
    subscriptionCycle: parseNumber(doc.subscriptionCycle, 0) || 0,
    paymentCycleStart: parseDate(doc.paymentCycleStart, null),
    paymentCycleEnd: parseDate(doc.paymentCycleEnd, null),
    createdAt,
    updatedAt
  };
}

export async function migrateBuilderTransactions(): Promise<CollectionStats> {
  const stats: CollectionStats = { sourceCollection: 'buildertransactions', targetCollection: 'buildertransactions', totalFound: 0, processed: 0, upsertedCount: 0, modifiedCount: 0, matchedCount: 0, failedCount: 0, failedRecords: [] };

  console.log('================================================================');
  console.log(' Migrating Builder Transactions...');
  console.log(` Source: ${OLD_DB_URI}`);
  console.log(` Target: ${NEW_DB_URI}`);
  console.log('================================================================');

  const oldConn = await mongoose.createConnection(OLD_DB_URI).asPromise();
  const newConn = await mongoose.createConnection(NEW_DB_URI).asPromise();

  try {
    const sourceCol = oldConn.db!.collection('buildertransactions');
    const targetCol = newConn.db!.collection('buildertransactions');

    stats.totalFound = await sourceCol.countDocuments();
    console.log(` Found ${stats.totalFound} BuilderTransaction records to migrate.`);

    if (stats.totalFound === 0) {
      console.log(' No builder transactions found to migrate.');
      return stats;
    }

    const cursor = sourceCol.find({});
    let batch: any[] = [];
    let batchIndex = 0;

    for await (const doc of cursor) {
      try {
        const transformed = transformBuilderTransaction(doc);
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
        console.log(` Processed ${stats.processed}/${stats.totalFound} builder transactions...`);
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
    console.log(` Builder Transactions migrated successfully: ${stats.upsertedCount} upserted, ${stats.failedCount} failed`);
    console.log('================================================================\n');

    return stats;
  } finally {
    await oldConn.close();
    await newConn.close();
  }
}

// Run migration
// migrateBuilderTransactions().catch(console.error);
