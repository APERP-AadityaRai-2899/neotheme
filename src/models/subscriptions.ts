import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'subscriptions' as const;

export interface Subscription {
  _id: Types.ObjectId;
  name: string;
  description: string;
  price: number;
  months: number;
  currency: string;
  currencySymbol: string;
  status: boolean;
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const SubscriptionSchema = new Schema<Subscription>(
  {
    name: { type: String, required: true },
    description: { type: String, default: '', required: true },
    price: { type: Number, required: true },
    months: { type: Number, required: true },
    currency: { type: String, default: 'USD', required: true },
    currencySymbol: { type: String, default: '$', required: true },
    status: { type: Boolean, default: true, required: true },
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

SubscriptionSchema.index({ digitalDelete: 1, status: 1 }, { name: 'idx_sub_active' });

export const SubscriptionModel =
  (models.Subscription as Model<Subscription>) ||
  model<Subscription>('Subscription', SubscriptionSchema);
