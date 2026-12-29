import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'buildersettings' as const;

export const BuilderSettingsSchema = z.object({
  _id: ObjectIdSchema,
  minProjectPremiumPlan: z.number(),
  minMonthlyPricePremiumPlan: z.number(),
  minAnnualPricePremiumPlan: z.number(),
  minSpecialOfferPremiumPlan: z.number(),
  medMonthlyPricePremiumPlan: z.number(),
  medAnnualPricePremiumPlan: z.number(),
  medSpecialOfferPremiumPlan: z.number(),
  maxProjectPremiumPlan: z.number(),
  maxMonthlyPricePremiumPlan: z.number(),
  maxAnnualPricePremiumPlan: z.number(),
  maxSpecialOfferPremiumPlan: z.number(),
  premiumPlanProjectManager: z.number(),
  smallPackageSpecialOffer: z.number(),
  smallPriceSpecialOffer: z.number(),
  mediumPackageSpecialOffer: z.number(),
  mediumPriceSpecialOffer: z.number(),
  bigPackageSpecialOffer: z.number(),
  bigPriceSpecialOffer: z.number(),
  maxImageFreePlan: z.number(),
  maxVideoFreePlan: z.number(),
  enableLeadEmailFreePlan: z.boolean(),
  maxEmailLeadsFreePlan: z.number(),
  digitalDelete: z.boolean(),
  created_at: z.date(),
  updated_at: z.date(),
});

export type BuilderSettingsDoc = z.infer<typeof BuilderSettingsSchema>;

export const BUILDERSETTINGS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { digitalDelete: 1 }, options: { name: 'idx_buildersettings_active' } },
];
