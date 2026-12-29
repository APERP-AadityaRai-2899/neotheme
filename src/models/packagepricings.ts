import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'packagepricings' as const;

export const PACKAGE_PRICING_STATUSES = ['Active', 'Deactive'] as const;
export type PackagePricingStatus = (typeof PACKAGE_PRICING_STATUSES)[number];

export interface PackagePricing {
  _id: Types.ObjectId;
  title: string;
  discount: number;
  status: PackagePricingStatus;
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const PackagePricingSchema = new Schema<PackagePricing>(
  {
    title: { type: String, required: true },
    discount: { type: Number, default: 0, required: true },
    status: { type: String, enum: PACKAGE_PRICING_STATUSES, default: 'Active', required: true },
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

PackagePricingSchema.index({ digitalDelete: 1 }, { name: 'idx_pkg_active' });

export const PackagePricingModel =
  (models.PackagePricing as Model<PackagePricing>) ||
  model<PackagePricing>('PackagePricing', PackagePricingSchema);
