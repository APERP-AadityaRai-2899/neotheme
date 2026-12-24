import dotenv from 'dotenv';
dotenv.config({ quiet: true });
import mongoose from 'mongoose';
import { toObjectId, parseDate, getLatestDate, parseNumber, parseBoolean, CollectionStats } from './helpers';

const OLD_DB_URI = process.env.OLD_MONGO_URI || 'mongodb://127.0.0.1:27017/neo-db';
const NEW_DB_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/neo_app';
const BATCH_SIZE = 500;

export function transformBuilderXml(doc: Record<string, any>): Record<string, any> | null {
  const _id = toObjectId(doc._id);
  if (!_id) return null;

  const idTimestamp = _id.getTimestamp ? _id.getTimestamp() : new Date();
  const createdAt = parseDate(doc.createdAt) || parseDate(doc.created_at) || idTimestamp;
  const updatedAt = getLatestDate(doc.updatedAt, doc.updated_at, createdAt) || createdAt;

  const project = Array.isArray(doc.project) ? doc.project.map((p: any) => ({
    name: (p.name || '').toString().trim(),
    collectionName: (p.collectionName || '').toString().trim(),
    projectFound: parseBoolean(p.projectFound, false),
    createdAt: parseDate(p.createdAt) || createdAt,
    updatedAt: parseDate(p.updatedAt) || updatedAt,
    homedesign: Array.isArray(p.homedesign) ? p.homedesign.map((hd: any) => ({
      name: (hd.name || '').toString().trim(),
      pnum: (hd.pnum || '').toString().trim(),
      hdPlanAvailable: parseNumber(hd.hdPlanAvailable, 0) || 0,
      hdBasePrice: parseNumber(hd.hdBasePrice, 0) || 0,
      hdBaseSqft: parseNumber(hd.hdBaseSqft, 0) || 0,
      hdBaths: parseNumber(hd.hdBaths, 0) || 0,
      hdBeds: parseNumber(hd.hdBeds, 0) || 0,
      hdGarage: parseNumber(hd.hdGarage, 0) || 0,
      hdFound: parseBoolean(hd.hdFound, true),
      createdAt: parseDate(hd.createdAt) || createdAt,
      updatedAt: parseDate(hd.updatedAt) || updatedAt,
      units: Array.isArray(hd.units) ? hd.units.map((u: any) => ({
        name: (u.name || '').toString().trim(),
        specType: (u.specType || '').toString().trim(),
        specBeds: (u.specBeds || '').toString().trim(),
        specBath: (u.specBath || '').toString().trim(),
        underConstruction: parseBoolean(u.underConstruction, false),
        quickMoveIn: parseBoolean(u.quickMoveIn, false),
        specPrice: parseNumber(u.specPrice, 0) || 0,
        info: (u.info || '').toString().trim(),
        unitFound: parseBoolean(u.unitFound, true),
        createdAt: parseDate(u.createdAt) || createdAt,
        updatedAt: parseDate(u.updatedAt) || updatedAt
      })) : []
    })) : []
  })) : [];

  return {
    _id,
    builderName: (doc.builderName || '').toString().trim(),
    builderId: toObjectId(doc.builderId),
    date: parseDate(doc.date),
    status: parseBoolean(doc.status, false),
    project,
    xmlLink: (doc.xmlLink || '').toString().trim(),
    digitalDelete: parseBoolean(doc.digitalDelete, false),
    state: (doc.state || '').toString().trim(),
    createdAt,
    updatedAt
  };
}

export async function migrateBuilderXmls(): Promise<CollectionStats> {
  const stats: CollectionStats = { sourceCollection: 'buildersxmls', targetCollection: 'builderxmls', totalFound: 0, processed: 0, upsertedCount: 0, modifiedCount: 0, matchedCount: 0, failedCount: 0, failedRecords: [] };

  console.log('================================================================');
  console.log(' Migrating BuildersXML...');
  console.log(` Source: ${OLD_DB_URI}`);
  console.log(` Target: ${NEW_DB_URI}`);
  console.log('================================================================');

  const oldConn = await mongoose.createConnection(OLD_DB_URI).asPromise();
  const newConn = await mongoose.createConnection(NEW_DB_URI).asPromise();

  try {
    const sourceCol = oldConn.db!.collection('buildersxmls');
    const targetCol = newConn.db!.collection('builderxmls');

    stats.totalFound = await sourceCol.countDocuments();
    console.log(` Found ${stats.totalFound} BuildersXML records to migrate.`);

    if (stats.totalFound === 0) {
      console.log(' No buildersxmls found to migrate.');
      return stats;
    }

    const cursor = sourceCol.find({});
    let batch: any[] = [];
    let batchIndex = 0;

    for await (const doc of cursor) {
      try {
        const transformed = transformBuilderXml(doc);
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
        console.log(` Processed ${stats.processed}/${stats.totalFound} buildersxmls...`);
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

    console.log(` Successfully migrated ${stats.processed}/${stats.totalFound} buildersxmls.`);
    return stats;
  } finally {
    await oldConn.close();
    await newConn.close();
  }
}

// Run migration
// migrateBuilderXmls().catch(console.error);
