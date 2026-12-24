/** *****************************************************************************
 * CookieConsent Model
 * (Tracks user and visitor GDPR / Privacy Policy acceptance records)
 ******************************************************************************/

import { Schema, model } from 'mongoose';

export interface ICookieConsent {
  ip: string;
  userId: string;
  isAcceptedPNP: boolean;
  pnpStatus: boolean;
  acceptedAt?: Date | null;
  digitalDelete: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const CookieConsentSchema = new Schema<ICookieConsent>({
  ip: { type: String, default: '', trim: true },
  userId: { type: String, default: '', trim: true },
  isAcceptedPNP: { type: Boolean, default: false },
  pnpStatus: { type: Boolean, default: true },
  acceptedAt: { type: Date, default: null },
  digitalDelete: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
CookieConsentSchema.index({ userId: 1 });
CookieConsentSchema.index({ ip: 1 });
CookieConsentSchema.index({ digitalDelete: 1, createdAt: -1 });

export default model<ICookieConsent>('CookieConsent', CookieConsentSchema);
