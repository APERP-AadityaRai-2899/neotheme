import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'defaultprices' as const;

export const DEFAULT_PRICE_TYPES = ['Area', 'Package'] as const;
export type DefaultPriceType = (typeof DEFAULT_PRICE_TYPES)[number];

export interface DefaultPrice {
  _id: Types.ObjectId;
  type: DefaultPriceType;
  price: number;
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const DefaultPriceSchema = new Schema<DefaultPrice>(
  {
    type: { type: String, enum: DEFAULT_PRICE_TYPES, required: true },
    price: { type: Number, required: true },
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

DefaultPriceSchema.index({ type: 1 }, { name: 'idx_defaultprice_type' });

export const DefaultPriceModel =
  (models.DefaultPrice as Model<DefaultPrice>) || model<DefaultPrice>('DefaultPrice', DefaultPriceSchema);
