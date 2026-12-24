/** *****************************************************************************
 * RenewalPremiumSubscriptionReminder Model
 * (Tracks scheduled reminders and expiry notices sent for premium subscriptions)
 ******************************************************************************/

import { Schema, model } from 'mongoose';

export interface IRenewalPremiumSubscriptionReminder {
  userId: string;
  userName: string;
  userEmail: string;
  projectManagerEmail: string[];
  projectTitle: string;
  subscriptionEndDate?: Date | null;
  isRenew: boolean;
  price: number;
  digitalDelete: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const RenewalPremiumSubscriptionReminderSchema = new Schema<IRenewalPremiumSubscriptionReminder>({
  userId: { type: String, default: '', trim: true },
  userName: { type: String, default: '', trim: true },
  userEmail: { type: String, default: '', trim: true },
  projectManagerEmail: { type: [String], default: [] },
  projectTitle: { type: String, default: '', trim: true },
  subscriptionEndDate: { type: Date, default: null },
  isRenew: { type: Boolean, default: false },
  price: { type: Number, default: 0 },
  digitalDelete: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
RenewalPremiumSubscriptionReminderSchema.index({ userId: 1 });
RenewalPremiumSubscriptionReminderSchema.index({ isRenew: 1 });
RenewalPremiumSubscriptionReminderSchema.index({ subscriptionEndDate: 1 });
RenewalPremiumSubscriptionReminderSchema.index({ digitalDelete: 1, createdAt: -1 });

export default model<IRenewalPremiumSubscriptionReminder>('RenewalPremiumSubscriptionReminder', RenewalPremiumSubscriptionReminderSchema);
