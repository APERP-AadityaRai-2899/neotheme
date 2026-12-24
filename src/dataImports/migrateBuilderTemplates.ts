import dotenv from 'dotenv';
dotenv.config({ quiet: true });

import mongoose, { Types } from 'mongoose';
import { toObjectId, parseDate, getLatestDate, parseBoolean, FailedRecord, CollectionStats } from './helpers';

/**
 * --------------------------------------------------------------------------------
 * BuilderTemplates Migration Script
 * --------------------------------------------------------------------------------
 */

const OLD_DB_URI = process.env.OLD_MONGO_URI || 'mongodb://127.0.0.1:27017/neo-db';
const NEW_DB_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/neo_app';
const BATCH_SIZE = 500;

function transformPicture(pic?: Record<string, any>): { small: string; original: string } | undefined {
  if (!pic || typeof pic !== 'object') return undefined;
  const small = pic.small || '';
  const original = pic.original || '';
  if (!small && !original) return undefined;
  return { small, original };
}

function transformColors(colors?: Record<string, any>): { primary: string; secondary: string } | undefined {
  if (!colors || typeof colors !== 'object') return undefined;
  const primary = colors.primary || '';
  const secondary = colors.secondary || '';
  if (!primary && !secondary) return undefined;
  return { primary, secondary };
}

export function transformBuilderTemplate(old: Record<string, any>): Record<string, any> {
  const docId = toObjectId(old._id) || new Types.ObjectId();
  const fallbackDate = docId.getTimestamp() || new Date();
  const createdAtDate = parseDate(old.createdAt || old.created_at, fallbackDate)!;
  const updatedAtDate = getLatestDate(old.updated_at, old.updatedAt) || createdAtDate;

  const doc: Record<string, any> = {
    _id: docId,
    name: old.name || '',
    userName: (old.userName || '').trim(),
    companyName: (old.companyName || '').trim(),
    address: old.address || '',
    phoneNumber: old.phoneNumber || '',
    city: old.city || '',
    state: old.state || '',
    country: old.country || '',
    zipCode: old.zipCode || '',
    website: old.website || '',
    spokenLanguage: Array.isArray(old.spokenLanguage) ? old.spokenLanguage : [],
    projectManager: toObjectId(old.projectManager),
    description: old.description || '',
    digitalDelete: parseBoolean(old.digitalDelete, false),
    createdAt: createdAtDate,
    updatedAt: updatedAtDate
  };

  const logo = transformPicture(old.logo);
  if (logo) doc.logo = logo;

  const banner = transformPicture(old.banner);
  if (banner) doc.banner = banner;

  const colors = transformColors(old.colors);
  if (colors) doc.colors = colors;

  return doc;
}

export async function migrateBuilderTemplates(): Promise<CollectionStats> {
  const stats: CollectionStats = { sourceCollection: 'buildertemplates', targetCollection: 'buildertemplates', totalFound: 0, processed: 0, upsertedCount: 0, modifiedCount: 0, matchedCount: 0, failedCount: 0, failedRecords: [] };

  console.log('================================================================');
  console.log(' Migrating BuilderTemplates...');
  console.log(` Source: ${OLD_DB_URI}`);
  console.log(` Target: ${NEW_DB_URI}`);
  console.log('================================================================');

  const oldConn = await mongoose.createConnection(OLD_DB_URI).asPromise();
  const newConn = await mongoose.createConnection(NEW_DB_URI).asPromise();

  try {
    const sourceCol = oldConn.db!.collection('buildertemplates');
    const targetCol = newConn.db!.collection('buildertemplates');

    const total = await sourceCol.countDocuments();
    stats.totalFound = total;
    console.log(`Total records to migrate: ${total}`);

    if (total === 0) {
      console.log('No documents found to migrate.');
      return stats;
    }

    const cursor = sourceCol.find({});
    let batch: any[] = [];
    let currentBatchDocs: Record<string, any>[] = [];
    const batchIndex = 0;

    const executeBatch = async() => {
      if (batch.length === 0) return;

      try {
        const res = await targetCol.bulkWrite(batch, { ordered: false });
        stats.matchedCount += res.matchedCount || 0;
        stats.upsertedCount += res.upsertedCount || 0;
        stats.modifiedCount += res.modifiedCount || 0;
        stats.processed += batch.length;
        console.log(`  Migrated ${stats.processed}/${stats.totalFound} records...`);
      } catch (err: any) {
        console.error(`  [ERROR] Batch write error at records ${stats.processed} - ${stats.processed + batch.length}:`, err.message);

        if (err.result) {
          stats.matchedCount += err.result.nMatched || err.result.matchedCount || 0;
          stats.upsertedCount += err.result.nUpserted || err.result.upsertedCount || 0;
          stats.modifiedCount += err.result.nModified || err.result.modifiedCount || 0;
        }

        if (Array.isArray(err.writeErrors)) {
          for (const writeErr of err.writeErrors) {
            stats.failedCount += 1;
            const culpritDoc = currentBatchDocs[writeErr.index];
            const recordInfo: FailedRecord = {
              id: culpritDoc?._id?.toString?.() || culpritDoc?._id || 'unknown',
              batchIndex: writeErr.index,
              message: writeErr.errmsg || writeErr.message,
              code: writeErr.code
            };
            stats.failedRecords.push(recordInfo);
            console.error(`    [ERROR] Doc [${recordInfo.id}] Failed: ${recordInfo.message}`);
          }
        } else {
          stats.failedCount += batch.length;
        }

        stats.processed += batch.length;
      } finally {
        batch = [];
        currentBatchDocs = [];
      }
    };

    for await (const oldDoc of cursor) {
      try {
        const transformed = transformBuilderTemplate(oldDoc);
        currentBatchDocs.push(transformed);

        batch.push({ replaceOne: { filter: { _id: transformed._id }, replacement: transformed, upsert: true }});

        if (batch.length >= BATCH_SIZE) {
          await executeBatch();
        }
      } catch (transformErr: any) {
        stats.failedCount += 1;
        stats.failedRecords.push({
          id: oldDoc._id?.toString() || 'unknown',
          batchIndex: batchIndex,
          message: `Transformation Error: ${transformErr.message}`
        });
        console.error(`  [ERROR] Transformation error on doc [${oldDoc._id}]:`, transformErr.message);
      }
    }

    if (batch.length > 0) {
      await executeBatch();
    }

    console.log('================================================================');
    console.log(` BuilderTemplates migrated successfully: ${stats.upsertedCount} upserted, ${stats.failedCount} failed`);
    console.log('================================================================\n');

    return stats;
  } finally {
    await oldConn.close();
    await newConn.close();
  }
}

// Run migration
// migrateBuilderTemplates().catch(console.error);
