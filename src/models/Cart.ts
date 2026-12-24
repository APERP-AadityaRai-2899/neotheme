/** *****************************************************************************
 * Cart Model
 * (Stores user checkout shopping cart and selected package products)
 ******************************************************************************/

import { Schema, model, Types } from 'mongoose';

// --------------------------------------------------
// Subdocument Interfaces
// --------------------------------------------------
export interface ICartProduct {
  productId: string;
  quantity: number;
  name: string;
  price: number;
}

// --------------------------------------------------
// Main Cart Interface (Plain Interface)
// --------------------------------------------------
export interface ICart {
  user: Types.ObjectId;
  products: ICartProduct[];
  status: boolean;
  digitalDelete: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

// --------------------------------------------------
// Sub-schemas
// --------------------------------------------------
const CartProductSchema = new Schema<ICartProduct>({
  productId: { type: String, default: '', trim: true },
  quantity: { type: Number, default: 0 },
  name: { type: String, default: '', trim: true },
  price: { type: Number, default: 0 }
}, { _id: false });

// --------------------------------------------------
// Main Cart Schema
// --------------------------------------------------
const CartSchema = new Schema<ICart>({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  products: { type: [CartProductSchema], default: [] },
  status: { type: Boolean, default: true },
  digitalDelete: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
CartSchema.index({ user: 1, status: 1 });

export default model<ICart>('Cart', CartSchema);
