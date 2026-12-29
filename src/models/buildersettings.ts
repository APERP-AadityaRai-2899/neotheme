import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'buildersettings' as const;

export interface BuilderSettings {
  _id: Types.ObjectId;
  minProjectPremiumPlan: number;
  minMonthlyPricePremiumPlan: number;
  minAnnualPricePremiumPlan: number;
  minSpecialOfferPremiumPlan: number;
  medMonthlyPricePremiumPlan: number;
  medAnnualPricePremiumPlan: number;
  medSpecialOfferPremiumPlan: number;
  maxProjectPremiumPlan: number;
  maxMonthlyPricePremiumPlan: number;
  maxAnnualPricePremiumPlan: number;
  maxSpecialOfferPremiumPlan: number;
  premiumPlanProjectManager: number;
  smallPackageSpecialOffer: number;
  smallPriceSpecialOffer: number;
  mediumPackageSpecialOffer: number;
  mediumPriceSpecialOffer: number;
  bigPackageSpecialOffer: number;
  bigPriceSpecialOffer: number;
  maxImageFreePlan: number;
  maxVideoFreePlan: number;
  enableLeadEmailFreePlan: boolean;
  maxEmailLeadsFreePlan: number;
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const BuilderSettingsSchema = new Schema<BuilderSettings>(
  {
    minProjectPremiumPlan: { type: Number, required: true },
    minMonthlyPricePremiumPlan: { type: Number, required: true },
    minAnnualPricePremiumPlan: { type: Number, required: true },
    minSpecialOfferPremiumPlan: { type: Number, required: true },
    medMonthlyPricePremiumPlan: { type: Number, required: true },
    medAnnualPricePremiumPlan: { type: Number, required: true },
    medSpecialOfferPremiumPlan: { type: Number, required: true },
    maxProjectPremiumPlan: { type: Number, required: true },
    maxMonthlyPricePremiumPlan: { type: Number, required: true },
    maxAnnualPricePremiumPlan: { type: Number, required: true },
    maxSpecialOfferPremiumPlan: { type: Number, required: true },
    premiumPlanProjectManager: { type: Number, required: true },
    smallPackageSpecialOffer: { type: Number, required: true },
    smallPriceSpecialOffer: { type: Number, required: true },
    mediumPackageSpecialOffer: { type: Number, required: true },
    mediumPriceSpecialOffer: { type: Number, required: true },
    bigPackageSpecialOffer: { type: Number, required: true },
    bigPriceSpecialOffer: { type: Number, required: true },
    maxImageFreePlan: { type: Number, required: true },
    maxVideoFreePlan: { type: Number, required: true },
    enableLeadEmailFreePlan: { type: Boolean, default: false, required: true },
    maxEmailLeadsFreePlan: { type: Number, required: true },
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

BuilderSettingsSchema.index({ digitalDelete: 1 }, { name: 'idx_buildersettings_active' });

export const BuilderSettingsModel =
  (models.BuilderSettings as Model<BuilderSettings>) ||
  model<BuilderSettings>('BuilderSettings', BuilderSettingsSchema);
