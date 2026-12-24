import dotenv from 'dotenv';
dotenv.config({ quiet: true });
import mongoose from 'mongoose';
import { toObjectId, parseDate, getLatestDate, parseNumber, parseBoolean, CollectionStats } from './helpers';

const OLD_DB_URI = process.env.OLD_MONGO_URI || 'mongodb://127.0.0.1:27017/neo-db';
const NEW_DB_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/neo_app';
const BATCH_SIZE = 500;

export function transformBuilderSetting(doc: Record<string, any>): Record<string, any> | null {
  const _id = toObjectId(doc._id);
  if (!_id) return null;

  const idTimestamp = _id.getTimestamp ? _id.getTimestamp() : new Date();
  const createdAt = parseDate(doc.createdAt) || parseDate(doc.created_at) || idTimestamp;
  const updatedAt = getLatestDate(doc.updatedAt, doc.updated_at, createdAt) || createdAt;

  return {
    _id,
    minProjectPremiumPlan: parseNumber(doc.minProjectPremiumPlan, 0) || 0,
    minMonthlyPricePremiumPlan: parseNumber(doc.minMonthlyPricePremiumPlan, 0) || 0,
    minAnnualPricePremiumPlan: parseNumber(doc.minAnnualPricePremiumPlan, 0) || 0,
    minSpecialOfferPremiumPlan: parseNumber(doc.minSpecialOfferPremiumPlan, 0) || 0,
    medMonthlyPricePremiumPlan: parseNumber(doc.medMonthlyPricePremiumPlan, 0) || 0,
    medAnnualPricePremiumPlan: parseNumber(doc.medAnnualPricePremiumPlan, 0) || 0,
    medSpecialOfferPremiumPlan: parseNumber(doc.medSpecialOfferPremiumPlan, 0) || 0,
    maxProjectPremiumPlan: parseNumber(doc.maxProjectPremiumPlan, 0) || 0,
    maxMonthlyPricePremiumPlan: parseNumber(doc.maxMonthlyPricePremiumPlan, 0) || 0,
    maxAnnualPricePremiumPlan: parseNumber(doc.maxAnnualPricePremiumPlan, 0) || 0,
    maxSpecialOfferPremiumPlan: parseNumber(doc.maxSpecialOfferPremiumPlan, 0) || 0,
    premiumPlanProjectManager: parseNumber(doc.premiumPlanProjectManager, 0) || 0,
    smallPackageSpecialOffer: parseNumber(doc.smallPackageSpecialOffer, 0) || 0,
    smallPriceSpecialOffer: parseNumber(doc.smallPriceSpecialOffer, 0) || 0,
    mediumPackageSpecialOffer: parseNumber(doc.mediumPackageSpecialOffer, 0) || 0,
    mediumPriceSpecialOffer: parseNumber(doc.mediumPriceSpecialOffer, 0) || 0,
    bigPackageSpecialOffer: parseNumber(doc.bigPackageSpecialOffer, 0) || 0,
    bigPriceSpecialOffer: parseNumber(doc.bigPriceSpecialOffer, 0) || 0,
    maxImageFreePlan: parseNumber(doc.maxImageFreePlan, 0) || 0,
    maxVideoFreePlan: parseNumber(doc.maxVideoFreePlan, 0) || 0,
    enableLeadEmailFreePlan: parseBoolean(doc.enableLeadEmailFreePlan, false),
    maxEmailLeadsFreePlan: parseNumber(doc.maxEmailLeadsFreePlan, 0) || 0,
    digitalDelete: parseBoolean(doc.digitalDelete, false),
    createdAt,
    updatedAt
  };
}

export async function migrateBuilderSettings(): Promise<CollectionStats> {
  const stats: CollectionStats = { sourceCollection: 'buildersettings', targetCollection: 'buildersettings', totalFound: 0, processed: 0, upsertedCount: 0, modifiedCount: 0, matchedCount: 0, failedCount: 0, failedRecords: [] };

  console.log('================================================================');
  console.log(' Migrating BuilderSettings...');
  console.log(` Source: ${OLD_DB_URI}`);
  console.log(` Target: ${NEW_DB_URI}`);
  console.log('================================================================');

  const oldConn = await mongoose.createConnection(OLD_DB_URI).asPromise();
  const newConn = await mongoose.createConnection(NEW_DB_URI).asPromise();

  try {
    const sourceCol = oldConn.db!.collection('buildersettings');
    const targetCol = newConn.db!.collection('buildersettings');

    stats.totalFound = await sourceCol.countDocuments();
    console.log(` Found ${stats.totalFound} BuilderSetting records to migrate.`);

    if (stats.totalFound === 0) {
      console.log(' No buildersettings found to migrate.');
      return stats;
    }

    const cursor = sourceCol.find({});
    let batch: any[] = [];
    let batchIndex = 0;

    for await (const doc of cursor) {
      try {
        const transformed = transformBuilderSetting(doc);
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
        console.log(` Processed ${stats.processed}/${stats.totalFound} buildersettings...`);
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

    console.log(` Successfully migrated ${stats.processed}/${stats.totalFound} buildersettings.`);
    return stats;
  } finally {
    await oldConn.close();
    await newConn.close();
  }
}

// Run migration
// migrateBuilderSettings().catch(console.error);
