/** *****************************************************************************
 * BillingAddress Model
 * (Stores user and company invoicing and billing address records)
 ******************************************************************************/

import { Schema, model, Types } from 'mongoose';

// --------------------------------------------------
// Main BillingAddress Interface (Plain Interface)
// --------------------------------------------------
export interface IBillingAddress {
  user: Types.ObjectId;
  firstName: string;
  lastName: string;
  companyName: string;
  address: string;
  zipCode: string;
  country: string;
  state: string;
  city: string;
  digitalDelete: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

// --------------------------------------------------
// Main BillingAddress Schema
// --------------------------------------------------
const BillingAddressSchema = new Schema<IBillingAddress>({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  firstName: { type: String, default: '', trim: true },
  lastName: { type: String, default: '', trim: true },
  companyName: { type: String, default: '', trim: true },
  address: { type: String, default: '', trim: true },
  zipCode: { type: String, default: '', trim: true },
  country: { type: String, default: '', trim: true },
  state: { type: String, default: '', trim: true },
  city: { type: String, default: '', trim: true },
  digitalDelete: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
BillingAddressSchema.index({ user: 1, digitalDelete: 1 });

export default model<IBillingAddress>('BillingAddress', BillingAddressSchema);
