/** *****************************************************************************
 * UserProfilePayment Model
 * (Stores CIM customer profile IDs and saved payment profiles with payment gateways)
 ******************************************************************************/

import { Schema, model, Types } from 'mongoose';

export interface IUserProfilePayment {
  user: Types.ObjectId;
  customerProfileId?: number;
  customerPaymentProfileId?: number;
  customerAddressId?: number;
  status: 'Active' | 'InActive';
  createdAt?: Date;
  updatedAt?: Date;
}

const UserProfilePaymentSchema = new Schema<IUserProfilePayment>({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  customerProfileId: { type: Number },
  customerPaymentProfileId: { type: Number },
  customerAddressId: { type: Number },
  status: { type: String, enum: ['Active', 'InActive'], default: 'Active' }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
UserProfilePaymentSchema.index({ user: 1 });
UserProfilePaymentSchema.index({ customerProfileId: 1 });
UserProfilePaymentSchema.index({ customerPaymentProfileId: 1 });

export default model<IUserProfilePayment>('UserProfilePayment', UserProfilePaymentSchema);
