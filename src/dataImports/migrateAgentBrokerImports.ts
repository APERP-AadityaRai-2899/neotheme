import dotenv from 'dotenv';
dotenv.config({ quiet: true });
import mongoose from 'mongoose';
import { toObjectId, parseDate, getLatestDate, parseNumber, parseBoolean, CollectionStats } from './helpers';

const OLD_DB_URI = process.env.OLD_MONGO_URI || 'mongodb://127.0.0.1:27017/neo-db';
const NEW_DB_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/neo_app';
const BATCH_SIZE = 500;

export function transformAgentBrokerImport(doc: Record<string, any>): Record<string, any> | null {
  const _id = toObjectId(doc._id);
  if (!_id) return null;

  const adminUser = toObjectId(doc.adminUser);
  if (!adminUser) return null;

  const idTimestamp = _id.getTimestamp ? _id.getTimestamp() : new Date();
  const createdAt = parseDate(doc.createdAt) || parseDate(doc.created_at) || idTimestamp;
  const updatedAt = getLatestDate(doc.updatedAt, doc.updated_at, createdAt) || createdAt;

  const validStatuses = ['processing', 'completed', 'failed'];
  const status = validStatuses.includes(doc.status) ? doc.status : 'processing';

  const importedAgents = Array.isArray(doc.importedAgents)
    ? doc.importedAgents.map((agent: any) => ({
      userId: toObjectId(agent.userId),
      email: (agent.email || '').toString().trim().toLowerCase(),
      firstName: (agent.firstName || '').toString().trim(),
      lastName: (agent.lastName || '').toString().trim(),
      phone: (agent.phone || '').toString().trim(),
      brokerId: (agent.brokerId && agent.brokerId !== 'null') ? agent.brokerId.toString().trim() : '',
      status: agent.status === 'failed' ? 'failed' : 'success',
      errorMessage: (agent.errorMessage && agent.errorMessage !== 'null') ? agent.errorMessage.toString().trim() : '',
      source: agent.source === 'new' || agent.source === 'existing' ? agent.source : undefined,
      welcomeEmailSent: parseBoolean(agent.welcomeEmailSent, false),
      welcomeEmailSentAt: parseDate(agent.welcomeEmailSentAt),
      welcomeEmailError: (agent.welcomeEmailError && agent.welcomeEmailError !== 'null') ? agent.welcomeEmailError.toString().trim() : ''
    }))
    : [];

  return {
    _id,
    adminUser,
    fileName: (doc.fileName || '').toString().trim(),
    totalRecords: parseNumber(doc.totalRecords, 0) || 0,
    successfulRecords: parseNumber(doc.successfulRecords, 0) || 0,
    failedRecords: parseNumber(doc.failedRecords, 0) || 0,
    importConfig: {
      sendWelcomeEmail: parseBoolean(doc.importConfig?.sendWelcomeEmail, true),
      customization: {
        primaryColor: (doc.importConfig?.customization?.primaryColor || '#ff532f').toString().trim(),
        secondaryColor: (doc.importConfig?.customization?.secondaryColor || '#ffb004').toString().trim(),
        companyLogo: (doc.importConfig?.customization?.companyLogo || '').toString().trim(),
        bannerImage: (doc.importConfig?.customization?.bannerImage || '').toString().trim()
      }
    },
    couponId: toObjectId(doc.couponId),
    importedAgents,
    status,
    completedAt: parseDate(doc.completedAt),
    createdAt,
    updatedAt
  };
}

export async function migrateAgentBrokerImports(): Promise<CollectionStats> {
  const stats: CollectionStats = { sourceCollection: 'agentbrokerimports', targetCollection: 'agentbrokerimports', totalFound: 0, processed: 0, upsertedCount: 0, modifiedCount: 0, matchedCount: 0, failedCount: 0, failedRecords: [] };

  console.log('================================================================');
  console.log(' Migrating AgentBrokerImports...');
  console.log(` Source: ${OLD_DB_URI}`);
  console.log(` Target: ${NEW_DB_URI}`);
  console.log('================================================================');

  const oldConn = await mongoose.createConnection(OLD_DB_URI).asPromise();
  const newConn = await mongoose.createConnection(NEW_DB_URI).asPromise();

  try {
    const sourceCol = oldConn.db!.collection('agentbrokerimports');
    const targetCol = newConn.db!.collection('agentbrokerimports');

    stats.totalFound = await sourceCol.countDocuments();
    console.log(` Found ${stats.totalFound} AgentBrokerImport records to migrate.`);

    if (stats.totalFound === 0) {
      console.log(' No agentbrokerimports found to migrate.');
      return stats;
    }

    const cursor = sourceCol.find({});
    let batch: any[] = [];
    let batchIndex = 0;

    for await (const doc of cursor) {
      try {
        const transformed = transformAgentBrokerImport(doc);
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
        console.log(` Processed ${stats.processed}/${stats.totalFound} agentbrokerimports...`);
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

    console.log(` Successfully migrated ${stats.processed}/${stats.totalFound} agentbrokerimports.`);
    return stats;
  } finally {
    await oldConn.close();
    await newConn.close();
  }
}

// Run migration
// migrateAgentBrokerImports().catch(console.error);
