import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'agentplanentitlementoverrides' as const;

export interface PlanEntitlementFeatureOverride {
  crmFullAccess?: boolean;
  landingCuratedBackground?: boolean;
  landingPremiumLayoutTemplates?: boolean;
  landingGrowthDistributionKit?: boolean;
  registrationGateInEmbed?: boolean;
  availabilityToggleInEmbed?: boolean;
  analyticsInsights?: boolean;
  iframeDefaultSearchAreaUnlocked?: boolean;
  iframeStatesIncluded?: number;
}

export interface PlanCatalogEntry {
  mongoSubscriptionSlug?: string;
  marketingMonthlyUsd?: number;
  marketingAnnualUsd?: number;
  displayName?: string;
}

export interface AgentPlanEntitlementOverride {
  _id: Types.ObjectId;
  key: string;
  overrides: Map<string, PlanEntitlementFeatureOverride>;
  platformVisibility?: Map<string, boolean>;
  planCatalog?: Map<string, PlanCatalogEntry>;
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const PlanEntitlementFeatureOverrideSchema = new Schema<PlanEntitlementFeatureOverride>(
  {
    crmFullAccess: { type: Boolean },
    landingCuratedBackground: { type: Boolean },
    landingPremiumLayoutTemplates: { type: Boolean },
    landingGrowthDistributionKit: { type: Boolean },
    registrationGateInEmbed: { type: Boolean },
    availabilityToggleInEmbed: { type: Boolean },
    analyticsInsights: { type: Boolean },
    iframeDefaultSearchAreaUnlocked: { type: Boolean },
    iframeStatesIncluded: { type: Number },
  },
  { _id: false },
);

const PlanCatalogEntrySchema = new Schema<PlanCatalogEntry>(
  {
    mongoSubscriptionSlug: { type: String },
    marketingMonthlyUsd: { type: Number },
    marketingAnnualUsd: { type: Number },
    displayName: { type: String },
  },
  { _id: false },
);

export const AgentPlanEntitlementOverrideSchema = new Schema<AgentPlanEntitlementOverride>(
  {
    key: { type: String, required: true },
    overrides: { type: Map, of: PlanEntitlementFeatureOverrideSchema, default: () => new Map() },
    platformVisibility: { type: Map, of: Boolean },
    planCatalog: { type: Map, of: PlanCatalogEntrySchema },
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

AgentPlanEntitlementOverrideSchema.index({ key: 1 }, { unique: true, name: 'uniq_entitlement_key' });

export const AgentPlanEntitlementOverrideModel =
  (models.AgentPlanEntitlementOverride as Model<AgentPlanEntitlementOverride>) ||
  model<AgentPlanEntitlementOverride>('AgentPlanEntitlementOverride', AgentPlanEntitlementOverrideSchema);
