/** *****************************************************************************
 * RenewalPremiumSubscription Model
 * (Tracks pending renewals for builder project premium subscriptions)
 ******************************************************************************/

import { Schema, model } from 'mongoose';

export interface IRenewalPremiumSubscription {
  userId: string;
  userName: string;
  userEmail: string;
  projectTitle: string;
  subscriptionEndDate: string;
  digitalDelete: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const RenewalPremiumSubscriptionSchema = new Schema<IRenewalPremiumSubscription>({
  userId: { type: String, default: '', trim: true },
  userName: { type: String, default: '', trim: true },
  userEmail: { type: String, default: '', trim: true },
  projectTitle: { type: String, default: '', trim: true },
  subscriptionEndDate: { type: String, default: '', trim: true },
  digitalDelete: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
RenewalPremiumSubscriptionSchema.index({ userId: 1 });
RenewalPremiumSubscriptionSchema.index({ digitalDelete: 1, createdAt: -1 });

export default model<IRenewalPremiumSubscription>('RenewalPremiumSubscription', RenewalPremiumSubscriptionSchema);
