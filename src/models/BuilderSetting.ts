/** *****************************************************************************
 * BuilderSetting Model
 * (Stores global builder subscription tiers, limits, quotas, and special offer package pricing)
 ******************************************************************************/

import { Schema, model } from 'mongoose';

export interface IBuilderSetting {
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
  createdAt?: Date;
  updatedAt?: Date;
}

const BuilderSettingSchema = new Schema<IBuilderSetting>({
  minProjectPremiumPlan: { type: Number, default: 0 },
  minMonthlyPricePremiumPlan: { type: Number, default: 0 },
  minAnnualPricePremiumPlan: { type: Number, default: 0 },
  minSpecialOfferPremiumPlan: { type: Number, default: 0 },
  medMonthlyPricePremiumPlan: { type: Number, default: 0 },
  medAnnualPricePremiumPlan: { type: Number, default: 0 },
  medSpecialOfferPremiumPlan: { type: Number, default: 0 },
  maxProjectPremiumPlan: { type: Number, default: 0 },
  maxMonthlyPricePremiumPlan: { type: Number, default: 0 },
  maxAnnualPricePremiumPlan: { type: Number, default: 0 },
  maxSpecialOfferPremiumPlan: { type: Number, default: 0 },
  premiumPlanProjectManager: { type: Number, default: 0 },
  smallPackageSpecialOffer: { type: Number, default: 0 },
  smallPriceSpecialOffer: { type: Number, default: 0 },
  mediumPackageSpecialOffer: { type: Number, default: 0 },
  mediumPriceSpecialOffer: { type: Number, default: 0 },
  bigPackageSpecialOffer: { type: Number, default: 0 },
  bigPriceSpecialOffer: { type: Number, default: 0 },
  maxImageFreePlan: { type: Number, default: 0 },
  maxVideoFreePlan: { type: Number, default: 0 },
  enableLeadEmailFreePlan: { type: Boolean, default: false },
  maxEmailLeadsFreePlan: { type: Number, default: 0 },
  digitalDelete: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
BuilderSettingSchema.index({ digitalDelete: 1, createdAt: -1 });

export default model<IBuilderSetting>('BuilderSetting', BuilderSettingSchema);
