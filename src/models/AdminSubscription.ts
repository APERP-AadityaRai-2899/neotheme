/** *****************************************************************************
 * AdminSubscription Model
 ******************************************************************************/

import { Schema, model, Types } from 'mongoose';

// --------------------------------------------------
// Main AdminSubscription Interface (Plain Interface)
// --------------------------------------------------
export interface IAdminSubscription {
  user: Types.ObjectId;
  builder?: Types.ObjectId | null;
  project: Types.ObjectId;
  transactionId?: string;
  subscriptionId?: string;
  suspendedId?: string;
  isCancelSubscriptionByUser: boolean;
  isCancelSubscriptionByServer: boolean;
  cancelSubscriptionByUserDate?: Date | null;
  projectTitle: string;
  planName: string;
  projectLocation: string;
  userName: string;
  editContact: 'no' | 'yes';
  subscriptionStatus: number; // 0: Pending, 1: Active, 2: Expired, 3: Suspended, 4: Canceled, 5: Terminated, 6: Failed
  subscriptionType: number; // 1: Free, 2: Premium, 3: Pro, 4: Processing
  proStatus: boolean;
  price: number;
  currency: string;
  currencySymbol: string;
  specialOffer: number;
  startDate?: Date | null;
  endDate?: Date | null;
  status: boolean;
  askUpdateCard: boolean;
  isSuspended: boolean;
  digitalDelete: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

// --------------------------------------------------
// Main AdminSubscription Schema
// --------------------------------------------------
const AdminSubscriptionSchema = new Schema<IAdminSubscription>({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  builder: { type: Schema.Types.ObjectId, ref: 'User', default: null },
  project: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
  transactionId: { type: String, default: '', trim: true },
  subscriptionId: { type: String, default: '', trim: true },
  suspendedId: { type: String, default: '', trim: true },
  isCancelSubscriptionByUser: { type: Boolean, default: false },
  isCancelSubscriptionByServer: { type: Boolean, default: false },
  cancelSubscriptionByUserDate: { type: Date, default: null },
  projectTitle: { type: String, default: '', trim: true },
  planName: { type: String, default: '', trim: true },
  projectLocation: { type: String, default: '', trim: true },
  userName: { type: String, default: '', trim: true },
  editContact: { type: String, enum: ['no', 'yes'], default: 'no' },
  subscriptionStatus: { type: Number, enum: [0, 1, 2, 3, 4, 5, 6], default: 0 }, // 0 => Pending 1=> Active, 2=>Expired, 3=>Suspended, 4=>Canceled, 5=>Terminated, 6 => failed
  subscriptionType: { type: Number, enum: [1, 2, 3, 4], default: 1 }, // 1=> Free, 2=>Premium, 3=> Pro, 4=> Processing
  proStatus: { type: Boolean, default: false },
  price: { type: Number, default: 0 },
  currency: { type: String, default: 'USD', trim: true },
  currencySymbol: { type: String, default: '$', trim: true },
  specialOffer: { type: Number, default: 0 },
  startDate: { type: Date, default: null },
  endDate: { type: Date, default: null },
  status: { type: Boolean, default: true },
  askUpdateCard: { type: Boolean, default: false },
  isSuspended: { type: Boolean, default: false },
  digitalDelete: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
AdminSubscriptionSchema.index({ user: 1, project: 1, subscriptionStatus: 1 });
AdminSubscriptionSchema.index({ project: 1, digitalDelete: 1 });
AdminSubscriptionSchema.index({ builder: 1, digitalDelete: 1 });
AdminSubscriptionSchema.index({ subscriptionId: 1 });
AdminSubscriptionSchema.index({ endDate: 1, status: 1 });

export default model<IAdminSubscription>('AdminSubscription', AdminSubscriptionSchema);
