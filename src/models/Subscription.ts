/** *****************************************************************************
 * Subscription Model
 * (Defines subscription packages, monthly/yearly durations, pricing, and currency)
 ******************************************************************************/

import { Schema, model } from 'mongoose';

// --------------------------------------------------
// Main Subscription Interface (Plain Interface)
// --------------------------------------------------
export interface ISubscription {
  name: string;
  description?: string;
  months: number;
  price: number;
  currency: string;
  currencySymbol: string;
  status: boolean;
  digitalDelete: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

// --------------------------------------------------
// Main Subscription Schema
// --------------------------------------------------
const SubscriptionSchema = new Schema<ISubscription>({
  name: { type: String, required: true, trim: true },
  description: { type: String, default: '', trim: true },
  months: { type: Number, default: 1 },
  price: { type: Number, required: true, default: 0 },
  currency: { type: String, default: 'USD', trim: true },
  currencySymbol: { type: String, default: '$', trim: true },
  status: { type: Boolean, default: true },
  digitalDelete: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
SubscriptionSchema.index({ status: 1, digitalDelete: 1, months: 1 });
SubscriptionSchema.index({ name: 1 });

export default model<ISubscription>('Subscription', SubscriptionSchema);
