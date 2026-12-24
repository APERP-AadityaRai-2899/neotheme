/** *****************************************************************************
 * BuilderTransaction Model
 * (Stores payments, subscriptions, and special-offer transactions made by Builders)
 ******************************************************************************/

import { Schema, model, Types } from 'mongoose';

// --------------------------------------------------
// Main BuilderTransaction Interface (Plain Interface)
// --------------------------------------------------
export interface IBuilderTransaction {
  user: Types.ObjectId;
  project: Types.ObjectId;
  invoiceNumber: number;
  projectTitle: string;
  projectLocation: string;
  userName: string;
  planName: string;
  planType: number; // 1: plan, 2: special-offer
  productDescription: string;
  price: number;
  currency: string;
  currencySymbol: string;
  userInformation?: Record<string, any>;
  transactionId?: string;
  transactionResponse?: Record<string, any>;
  specialOffer: number;
  status: number; // 1: Init/Pending, 2: Completed, 3: Rejected, 4: Canceled
  termOfUse: boolean;
  startDate?: Date | null;
  endDate?: Date | null;
  txnCancelReason?: string;
  webhookEventId?: string;
  paymentMode: 'Authorize.net' | 'Auto';
  isRecurring: boolean;
  subscriptionCycle: number;
  paymentCycleStart?: Date | null;
  paymentCycleEnd?: Date | null;
  createdAt?: Date;
  updatedAt?: Date;
}

// --------------------------------------------------
// Main BuilderTransaction Schema
// --------------------------------------------------
const BuilderTransactionSchema = new Schema<IBuilderTransaction>({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  project: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
  invoiceNumber: { type: Number, default: 1 },
  projectTitle: { type: String, default: '', trim: true },
  projectLocation: { type: String, default: '', trim: true },
  userName: { type: String, default: '', trim: true },
  planName: { type: String, default: '', trim: true },
  planType: { type: Number, enum: [1, 2], default: 1 },
  productDescription: { type: String, default: '', trim: true },
  price: { type: Number, default: 0 },
  currency: { type: String, default: 'USD', trim: true },
  currencySymbol: { type: String, default: '$', trim: true },
  userInformation: { type: Schema.Types.Mixed, default: {}},
  transactionId: { type: String, default: '', trim: true },
  transactionResponse: { type: Schema.Types.Mixed, default: {}},
  specialOffer: { type: Number, default: 0 },
  status: { type: Number, enum: [1, 2, 3, 4], default: 1 },
  termOfUse: { type: Boolean, default: true },
  startDate: { type: Date, default: null },
  endDate: { type: Date, default: null },
  txnCancelReason: { type: String, default: '', trim: true },
  webhookEventId: { type: String, default: '', trim: true },
  paymentMode: { type: String, enum: ['Authorize.net', 'Auto'], default: 'Authorize.net' },
  isRecurring: { type: Boolean, default: false },
  subscriptionCycle: { type: Number, default: 0 },
  paymentCycleStart: { type: Date, default: null },
  paymentCycleEnd: { type: Date, default: null }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
BuilderTransactionSchema.index({ user: 1, project: 1, status: 1 });
BuilderTransactionSchema.index({ project: 1, status: 1 });
BuilderTransactionSchema.index({ invoiceNumber: 1 });
BuilderTransactionSchema.index({ transactionId: 1 });
BuilderTransactionSchema.index({ webhookEventId: 1 });
BuilderTransactionSchema.index({ createdAt: -1 });

export default model<IBuilderTransaction>('BuilderTransaction', BuilderTransactionSchema);
