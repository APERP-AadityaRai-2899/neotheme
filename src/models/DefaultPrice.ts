/** *****************************************************************************
 * DefaultPrice Model
 ******************************************************************************/

import { Schema, model } from 'mongoose';

// --------------------------------------------------
// Main DefaultPrice Interface
// --------------------------------------------------
export interface IDefaultPrice {
  type: 'area' | 'package';
  price: number;
  currency: string;
  digitalDelete: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

// --------------------------------------------------
// Main DefaultPrice Schema
// --------------------------------------------------
const DefaultPriceSchema = new Schema<IDefaultPrice>({
  type: { type: String, enum: ['area', 'package'], default: 'area' },
  price: { type: Number, default: 0 },
  currency: { type: String, default: 'USD', trim: true },
  digitalDelete: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
DefaultPriceSchema.index({ type: 1, digitalDelete: 1 });

export default model<IDefaultPrice>('DefaultPrice', DefaultPriceSchema);
