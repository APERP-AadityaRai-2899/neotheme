import dotenv from 'dotenv';
dotenv.config({ quiet: true });
import mongoose, { Types } from 'mongoose';
import fs from 'fs';
import path from 'path';
import { toObjectId, parseDate, getLatestDate, parseNumber, parseBoolean, parseCoordinate, FailedRecord, CollectionStats } from './helpers';

/**
 * --------------------------------------------------------------------------------
 * Users Migration Script
 * --------------------------------------------------------------------------------
 */

const OLD_DB_URI = process.env.OLD_MONGO_URI || 'mongodb://127.0.0.1:27017/neo-db';
const NEW_DB_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/neo_app';
const BATCH_SIZE = 500;

// --------------------------------------------------------------------------------
// 1. Data Transformers & Subdocument Helpers
// --------------------------------------------------------------------------------

function transformPicture(pic?: Record<string, any>): { small: string; original: string } | undefined {
  if (!pic || typeof pic !== 'object') return undefined;
  const small = pic.small || '';
  const original = pic.original || '';
  if (!small && !original) return undefined;
  return { small, original };
}

function transformAboutMe(about?: Record<string, any>): { title: string; specialities: string; description: string } | undefined {
  if (!about || typeof about !== 'object') return undefined;
  const title = about.title || '';
  const specialities = about.specialities || '';
  const description = about.description || '';
  if (!title && !specialities && !description) return undefined;
  return { title, specialities, description };
}

export function transformUser(old: Record<string, any>): Record<string, any> {
  const firstName = (old.firstName || '').trim();
  const lastName = (old.lastName || '').trim();
  const fNameFormatted = firstName ? firstName.charAt(0).toUpperCase() + firstName.slice(1) : '';
  const lNameFormatted = lastName ? lastName.charAt(0).toUpperCase() + lastName.slice(1) : '';
  const docId = toObjectId(old._id) || new Types.ObjectId();
  const fallbackDate = docId.getTimestamp() || new Date();
  const createdAtDate = parseDate(old.createdAt || old.created_at, fallbackDate)!;
  const updatedAtDate = getLatestDate(old.updated_at, old.updatedAt) || createdAtDate;

  const doc: Record<string, any> = {
    _id: docId,
    userName: (old.userName || (old.email ? old.email.split('@')[0] : 'user')).toLowerCase().trim(),
    firstName: fNameFormatted,
    lastName: lNameFormatted,
    fullName: `${fNameFormatted} ${lNameFormatted}`.trim(),
    gender: old.gender || '',
    email: (old.email || '').toLowerCase().trim(),
    password: old.password,
    passwordOld: old.passwordOld || undefined,
    mobile: old.mobile || '',
    mobilePrefix: old.mobilePrefix || '',
    dob: parseDate(old.dob, null),
    address: old.address || '',
    lat: parseCoordinate(old.lat),
    lng: parseCoordinate(old.lng),
    zipCode: old.zipCode || '',
    city: old.city || '',
    currency: old.currency === 'INR' ? 'INR' : 'EUR',
    images: Array.isArray(old.images) ? old.images : [],
    description: old.description || '',
    vatNumber: old.vatNumber || '',
    fiscalCode: old.fiscalCode || '',
    isEmailVerified: parseBoolean(old.isEmailVerified, false),
    emailVerifyToken: old.emailVerifyToken || '',
    builderTemplate: toObjectId(old.builderTemplate),
    owner: old.owner || '',
    subOwner: old.subOwner || '',
    userType: parseNumber(old.userType, 1)!,
    adminType: parseNumber(old.adminType, null),
    group: parseNumber(old.group, 0)!,
    pushNotification: parseNumber(old.pushNotification, 0)!,
    loginIp: old.loginIp || '',
    registerIp: old.registerIp || '',
    loginDeviceId: old.loginDeviceId || '',
    loginDeviceToken: old.loginDeviceToken || '',
    loginDeviceType: ['web', 'android', 'iphone'].includes(old.loginDeviceType) ? old.loginDeviceType : 'web',
    registerDeviceId: old.registerDeviceId || '',
    registerDeviceToken: old.registerDeviceToken || '',
    registerDeviceType: ['web', 'android', 'iphone'].includes(old.registerDeviceType) ? old.registerDeviceType : 'web',
    activePicture: ['N', 'F', 'G'].includes(old.activePicture) ? old.activePicture : 'N',
    phoneCountryCode: old.phoneCountryCode || '',
    officeCountryCode: old.officeCountryCode || '',
    whatsappCountryCode: old.whatsappCountryCode || '',
    phoneCountryName: old.phoneCountryName || '',
    officeCountryName: old.officeCountryName || '',
    phoneNumber: old.phoneNumber || '',
    whatsappNumber: old.whatsappNumber || '',
    officeNumber: old.officeNumber || '',
    companyName: old.companyName || '',
    preferredLanguage: old.preferredLanguage || 'en',
    lennarIframeLanguage: old.lennarIframeLanguage || 'en',
    country: old.country || '',
    state: old.state || '',
    brokerName: old.brokerName || '',
    licenseNumber: old.licenseNumber || '',
    associationMember: old.associationMember || '',
    acceptTerms: parseBoolean(old.acceptTerms, false),
    fbId: old.fbId || null,
    googleId: old.googleId || null,
    googlePicture: old.googlePicture || null,
    fbPicture: old.fbPicture || null,
    socialType: ['N', 'F', 'G'].includes(old.socialType) ? old.socialType : 'N',
    website: old.website || '',
    companyEmail: old.companyEmail || '',
    referentPerson: old.referentPerson || '',
    referentMobile: old.referentMobile || '',
    companyWhatsapp: old.companyWhatsapp || '',
    memberOf: old.memberOf || '',
    nrdsId: old.nrdsId || '',
    sub: old.sub || '',
    loginId: old.loginId || '',
    iss: old.iss || '',
    officeId: old.officeId || '',
    DMGID: old.DMGID || '',
    aud: old.aud || '',
    mls: old.mls || '',
    associationId: old.associationId || '',
    showBuilderBanner: parseBoolean(old.showBuilderBanner, true),
    builderNewsletter: parseBoolean(old.builderNewsletter, false),
    signupMode: parseNumber(old.signupMode, 1)!,
    manager: parseNumber(old.manager, 0)!,
    isManagerBanned: parseBoolean(old.isManagerBanned, false),
    isUnlockPro: parseBoolean(old.isUnlockPro, false),
    digitalDelete: parseBoolean(old.digitalDelete, false),
    isAccepted: parseBoolean(old.isAccepted, false),
    isChangedPassword: parseBoolean(old.isChangedPassword, false),
    acceptNewsletter: parseBoolean(old.acceptNewsletter, false),
    isViewAll: parseBoolean(old.isViewAll, false),
    isDistrictManager: parseBoolean(old.isDistrictManager, false),
    isIframeForDM: parseBoolean(old.isIframeForDM, false),
    isEnableBuySubscription: parseBoolean(old.isEnableBuySubscription, false),
    isAllowAdminLogin: parseBoolean(old.isAllowAdminLogin, false),
    sockets: Array.isArray(old.sockets) ? old.sockets : [],
    installationPageUrl: old.installationPageUrl || '',
    orraMemberMlsId: old.orraMemberMlsId || '',
    orraMemberNationalAssociationId: old.orraMemberNationalAssociationId || '',
    orraMlsId: old.orraMlsId || '',
    orraOfficeId: old.orraOfficeId || '',
    orraAssociationId: old.orraAssociationId || '',
    orraBrokerName: old.orraBrokerName || '',
    orraCompanyName: old.orraCompanyName || '',
    orraMemberLoginId: old.orraMemberLoginId || '',
    orraPicture: old.orraPicture || '',
    orraSub: old.orraSub || '',
    orraIss: old.orraIss || '',
    orraAud: old.orraAud || '',
    orraIat: old.orraIat || '',
    orraExp: old.orraExp || '',
    orraMemberOf: old.orraMemberOf || '',
    fblink: old.fblink || '',
    iglink: old.iglink || '',
    linkedinlink: old.linkedinlink || '',
    twitterlink: old.twitterlink || '',
    youtubelink: old.youtubelink || '',
    spokenLanguage: Array.isArray(old.spokenLanguage) ? old.spokenLanguage : [],
    biography: old.biography || '',
    certifications: Array.isArray(old.certifications) ? old.certifications : [],
    designations: Array.isArray(old.designations) ? old.designations : [],
    projectFollow: Array.isArray(old.projectFollow) ? old.projectFollow : [],
    contactEmail: old.contactEmail || '',
    landingUniqueCode: old.landingUniqueCode || '',
    maimiFirstTimeLogin: parseBoolean(old.maimiFirstTimeLogin, false),
    orraFirstTimeLogin: parseBoolean(old.orraFirstTimeLogin, false),
    hasLoggedInAsMiami: parseBoolean(old.hasLoggedInAsMiami, false),
    hasLoggedInAsO: parseBoolean(old.hasLoggedInAsO, false),
    hasLoggedInAsU: parseBoolean(old.hasLoggedInAsU, false),
    isRALSC: parseBoolean(old.isRALSC, false),
    bannerImage: old.bannerImage || '',
    createdAt: createdAtDate,
    updatedAt: updatedAtDate
  };

  const picture = transformPicture(old.picture);
  if (picture) doc.picture = picture;

  const logo = transformPicture(old.logo);
  if (logo) doc.logo = logo;

  const aboutMe = transformAboutMe(old.aboutMe);
  if (aboutMe) doc.aboutMe = aboutMe;

  return doc;
}

// --------------------------------------------------------------------------------
// 2. Batch Collection Migration Engine
// --------------------------------------------------------------------------------
async function migrateCollection(oldDb: mongoose.mongo.Db, newDb: mongoose.mongo.Db, sourceName: string, targetName: string, transformer: (doc: Record<string, any>) => Record<string, any>): Promise<CollectionStats> {
  const sourceCol = oldDb.collection(sourceName);
  const targetCol = newDb.collection(targetName);

  const stats: CollectionStats = { sourceCollection: sourceName, targetCollection: targetName, totalFound: 0, processed: 0, upsertedCount: 0, modifiedCount: 0, matchedCount: 0, failedCount: 0, failedRecords: [] };

  stats.totalFound = await sourceCol.countDocuments();
  if (stats.totalFound === 0) {
    console.log(`[INFO] No documents in [${sourceName}]. Skipping.`);
    return stats;
  }

  console.log(`[INFO] Found ${stats.totalFound} record(s) in [${sourceName}]. Migrating to [${targetName}] in batches of ${BATCH_SIZE}...`);

  const cursor = sourceCol.find({});
  let batch: mongoose.mongo.AnyBulkWriteOperation[] = [];
  let currentBatchDocs: Record<string, any>[] = [];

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
      const transformed = transformer(oldDoc);
      currentBatchDocs.push(transformed);

      batch.push({ replaceOne: { filter: { _id: transformed._id }, replacement: transformed, upsert: true }});

      if (batch.length >= BATCH_SIZE) {
        await executeBatch();
      }
    } catch (transformErr: any) {
      stats.failedCount += 1;
      stats.failedRecords.push({
        id: oldDoc._id?.toString() || 'unknown',
        batchIndex: batch.length,
        message: `Transformation Error: ${transformErr.message}`
      });
      console.error(`  [ERROR] Transformation error on doc [${oldDoc._id}]:`, transformErr.message);
    }
  }

  // Flush remaining documents
  if (batch.length > 0) {
    await executeBatch();
  }

  console.log(`[DONE] [${targetName}] Migration Finished. Total: ${stats.processed} (Upserted: ${stats.upsertedCount}, Modified: ${stats.modifiedCount}, Matched: ${stats.matchedCount}, Failed: ${stats.failedCount})\n`);

  return stats;
}

// --------------------------------------------------------------------------------
// 3. Standalone Runner for Users Migration
// --------------------------------------------------------------------------------
export async function runUsersMigration(): Promise<Record<string, CollectionStats>> {
  const startTime = Date.now();

  console.log('================================================================');
  console.log('Starting Users Migration');
  console.log('================================================================');
  console.log(`Source DB URI : ${OLD_DB_URI}`);
  console.log(`Target DB URI : ${NEW_DB_URI}`);
  console.log(`Batch Size    : ${BATCH_SIZE}\n`);

  let oldConn: mongoose.Connection | null = null;
  let newConn: mongoose.Connection | null = null;

  const collectionStatsReport: Record<string, CollectionStats> = {};

  try {
    oldConn = await mongoose.createConnection(OLD_DB_URI).asPromise();
    console.log('[INFO] Connected to Source Database');

    newConn = await mongoose.createConnection(NEW_DB_URI).asPromise();
    console.log('[INFO] Connected to Target Database\n');

    const oldDb = oldConn.db!;
    const newDb = newConn.db!;

    // 1. Migrate Users
    console.log('----------------------------------------------------------------');
    console.log('[Users] Pipeline');
    console.log('----------------------------------------------------------------');
    collectionStatsReport.users = await migrateCollection(oldDb, newDb, 'users', 'users', transformUser);

    const durationSeconds = ((Date.now() - startTime) / 1000).toFixed(2);

    const reportData = {
      timestamp: new Date().toISOString(),
      duration: `${durationSeconds}s`,
      connections: { source: OLD_DB_URI, target: NEW_DB_URI },
      collections: collectionStatsReport
    };

    const reportPath = path.resolve(process.cwd(), 'users-migration-report.json');
    fs.writeFileSync(reportPath, JSON.stringify(reportData, null, 2), 'utf-8');

    console.log('================================================================');
    console.log(`Users migration finished in ${durationSeconds}s`);
    console.log(`Report saved to: ${reportPath}`);
    console.log('================================================================\n');

    return collectionStatsReport;
  } catch (error: any) {
    console.error('[FATAL] Users migration failed:', error.message || error);
    throw error;
  } finally {
    if (oldConn) await oldConn.close();
    if (newConn) await newConn.close();
  }
}

// --------------------------------------------------------------------------------
// 4. Direct Execution
// --------------------------------------------------------------------------------
// runUsersMigration();
