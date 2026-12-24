import { Types } from 'mongoose';

export interface FailedRecord {
  id?: string;
  batchIndex: number;
  message: string;
  code?: number;
}

export interface CollectionStats {
  sourceCollection: string;
  targetCollection: string;
  totalFound: number;
  processed: number;
  upsertedCount: number;
  modifiedCount: number;
  matchedCount: number;
  failedCount: number;
  failedRecords: FailedRecord[];
}

/**
 * Safely converts any value (string, object, ObjectId) to BSON ObjectId
 */
export const toObjectId = (val: unknown): Types.ObjectId | null => {
  if (!val) return null;
  if (val instanceof Types.ObjectId) return val;
  if (typeof val === 'string' && Types.ObjectId.isValid(val.trim())) {
    return new Types.ObjectId(val.trim());
  }
  if (typeof val === 'object' && val !== null && '_id' in val) {
    return toObjectId((val as { _id: unknown })._id);
  }
  return null;
};

/**
 * Safely parses any date or timestamp, preventing "Invalid Date" errors
 */
export const parseDate = (val: unknown, fallback: Date | null = null): Date | null => {
  if (!val) return fallback;
  if (val instanceof Date) {
    return !Number.isNaN(val.getTime()) ? val : fallback;
  }
  if (typeof val === 'string' || typeof val === 'number') {
    const d = new Date(val);
    return !Number.isNaN(d.getTime()) ? d : fallback;
  }
  return fallback;
};

/**
 * Picks the most recent date among multiple candidate date values
 */
export const getLatestDate = (...dates: unknown[]): Date | null => {
  let latest: Date | null = null;
  for (const d of dates) {
    const parsed = parseDate(d, null);
    if (parsed) {
      if (!latest || parsed.getTime() > latest.getTime()) {
        latest = parsed;
      }
    }
  }
  return latest;
};

/**
 * Safely parses integer/float numbers from strings or numbers
 */
export const parseNumber = (val: unknown, fallback: number | null = null): number | null => {
  if (typeof val === 'number' && !Number.isNaN(val)) return val;
  if (typeof val === 'string' && val.trim() !== '') {
    const num = Number(val);
    if (!Number.isNaN(num)) return num;
  }
  return fallback;
};

/**
 * Safely parses boolean values from booleans, strings ('true'/'false'), or numbers (1/0)
 */
export const parseBoolean = (val: unknown, fallback: boolean = false): boolean => {
  if (typeof val === 'boolean') return val;
  if (typeof val === 'string') {
    const lower = val.trim().toLowerCase();
    if (lower === 'true' || lower === '1') return true;
    if (lower === 'false' || lower === '0') return false;
  }
  if (typeof val === 'number') return val === 1;
  return fallback;
};

/**
 * Geo coordinate validation: keep null if invalid/empty instead of defaulting to 0
 */
export const parseCoordinate = (val: unknown): number | null => {
  return parseNumber(val, null);
};
