export * from './common';

// Domain A: Catalog, Geo & SEO (6)
export { NewProjectSchema, type NewProjectDoc, NEWPROJECTS_INDEXES } from './newprojects';
export { HomeDesignSchema, type HomeDesignDoc, HOME_DESIGNS_INDEXES } from './home_designs';
export { AreaSchema, type AreaDoc, AREAS_INDEXES } from './areas';
export { CitySchema, type CityDoc, CITIES_INDEXES } from './cities';
export { SeoDataGeoLocationSchema, type SeoDataGeoLocationDoc, SEODATAGEOLOCATIONS_INDEXES } from './seodatageolocations';
export {
  SeoCategoryLocalityCitySchema,
  type SeoCategoryLocalityCityDoc,
  SEOCATEGORYLOCALITYCITIES_INDEXES,
} from './seocategorylocalitycities';

// Domain B: Users, Auth, Brokerages & Legal (12)
export { UserSchema, type UserDoc, USERS_INDEXES } from './users';
export {
  EmailVerificationTokenSchema,
  type EmailVerificationTokenDoc,
  EMAIL_VERIFICATION_TOKENS_INDEXES,
} from './email_verification_tokens';
export { PasswordResetTokenSchema, type PasswordResetTokenDoc, PASSWORD_RESET_TOKENS_INDEXES } from './password_reset_tokens';
export { EmbedAuthCodeSchema, type EmbedAuthCodeDoc, EMBED_AUTH_CODES_INDEXES } from './embedAuthCodes';
export { Neo2SessionSchema, type Neo2SessionDoc, NEO2_SESSIONS_INDEXES } from './neo2_sessions';
export { BrokerageSchema, type BrokerageDoc, BROKERAGES_INDEXES } from './brokerages';
export { BrokerageMembershipSchema, type BrokerageMembershipDoc, BROKERAGE_MEMBERSHIPS_INDEXES } from './brokerage_memberships';
export {
  BrokerageActivityEventSchema,
  type BrokerageActivityEventDoc,
  BROKERAGE_ACTIVITY_EVENTS_INDEXES,
} from './brokerage_activity_events';
export { LegalTermsDocumentSchema, type LegalTermsDocumentDoc, LEGAL_TERMS_DOCUMENTS_INDEXES } from './legalTermsDocuments';
export { LegalTermsHistorySchema, type LegalTermsHistoryDoc, LEGAL_TERMS_HISTORY_INDEXES } from './legalTermsHistory';
export { AgentTcsSchema, type AgentTcsDoc, AGENTSTCS_INDEXES } from './agentstcs';
export { BuilderTcsSchema, type BuilderTcsDoc, BUILDERSTCS_INDEXES } from './builderstcs';

// Domain C: Leads, CRM, Notifications & Saved Searches (10)
export { ContactUsSchema, type ContactUsDoc, CONTACTUS_INDEXES } from './contactus';
export { WhatsappContactSchema, type WhatsappContactDoc, WHATSAPPCONTACTS_INDEXES } from './whatsappcontacts';
export { DownloadAvailabilitySchema, type DownloadAvailabilityDoc, DOWNLOADAVAILABILITIES_INDEXES } from './downloadavailabilities';
export { ProjectNewsletterSchema, type ProjectNewsletterDoc, PROJECTNEWSLETTERS_INDEXES } from './projectnewsletters';
export { AgentCrmSchema, type AgentCrmDoc, AGENTCRM_INDEXES } from './agentcrm';
export { AgentNotificationSchema, type AgentNotificationDoc, AGENTNOTIFICATIONS_INDEXES } from './agentnotifications';
export {
  CommunicationHubThreadSchema,
  type CommunicationHubThreadDoc,
  COMMUNICATIONHUBTHREADS_INDEXES,
} from './communicationhubthreads';
export { SavedSearchSchema, type SavedSearchDoc, SAVEDSEARCHES_INDEXES } from './savedsearches';
export { AgentEmbedVisitorSchema, type AgentEmbedVisitorDoc, AGENT_EMBED_VISITORS_INDEXES } from './agentEmbedVisitors';
export {
  PropertyFollowSubscriptionSchema,
  type PropertyFollowSubscriptionDoc,
  PROPERTYFOLLOWSUBSCRIPTIONS_INDEXES,
} from './propertyfollowsubscriptions';

// Domain D: Billing, Subscriptions, Zoho & Coupons (18)
export { UserSubscriptionSchema, type UserSubscriptionDoc, USERSUBSCRIPTIONS_INDEXES } from './usersubscriptions';
export { AdminSubscriptionSchema, type AdminSubscriptionDoc, ADMINSUBSCRIPTIONS_INDEXES } from './adminsubscriptions';
export { BuilderProjectBillingSchema, type BuilderProjectBillingDoc, BUILDER_PROJECT_BILLING_INDEXES } from './builder_project_billing';
export {
  BuilderEnterpriseInvoiceSchema,
  type BuilderEnterpriseInvoiceDoc,
  BUILDER_ENTERPRISE_INVOICES_INDEXES,
} from './builder_enterprise_invoices';
export { AgentBillingInvoiceSchema, type AgentBillingInvoiceDoc, AGENT_BILLING_INVOICES_INDEXES } from './agent_billing_invoices';
export { TransactionSchema, type TransactionDoc, TRANSACTIONS_INDEXES } from './transactions';
export { BuilderTransactionSchema, type BuilderTransactionDoc, BUILDERTRANSACTIONS_INDEXES } from './buildertransactions';
export { SubscriptionPlanSchema, type SubscriptionPlanDoc, SUBSCRIPTIONS_INDEXES } from './subscriptions';
export { PackagePricingSchema, type PackagePricingDoc, PACKAGEPRICINGS_INDEXES } from './packagepricings';
export { DefaultPriceSchema, type DefaultPriceDoc, DEFAULTPRICES_INDEXES } from './defaultprices';
export { BuilderSettingsSchema, type BuilderSettingsDoc, BUILDERSETTINGS_INDEXES } from './buildersettings';
export {
  AgentPlanEntitlementOverrideSchema,
  type AgentPlanEntitlementOverrideDoc,
  AGENTPLANENTITLEMENTOVERRIDES_INDEXES,
} from './agentplanentitlementoverrides';
export { CouponSchema, type CouponDoc, COUPONS_INDEXES } from './coupons';
export { UsageCouponSchema, type UsageCouponDoc, USAGECOUPONS_INDEXES } from './usagecoupons';
export { RedeemCodeSchema, type RedeemCodeDoc, REDEEM_CODES_INDEXES } from './redeem_codes';
export { RedeemUsageSchema, type RedeemUsageDoc, REDEEM_USAGES_INDEXES } from './redeem_usages';
export {
  ZohoPendingSubscriptionSchema,
  type ZohoPendingSubscriptionDoc,
  ZOHO_PENDING_SUBSCRIPTIONS_INDEXES,
} from './zoho_pending_subscriptions';
export { WebhookEventSchema, type WebhookEventDoc, WEBHOOK_EVENTS_INDEXES } from './webhook_events';

// Domain E: Feeds, Scraper, Templates, Monetization, Iframes & CMS (19)
export { BuildersXmlSchema, type BuildersXmlDoc, BUILDERSXMLS_INDEXES } from './buildersxmls';
export { AgentsXmlSchema, type AgentsXmlDoc, AGENTSXMLS_INDEXES } from './agentsxmls';
export { UsersXmlSchema, type UsersXmlDoc, USERSXMLS_INDEXES } from './usersxmls';
export { AgentBrokerImportSchema, type AgentBrokerImportDoc, AGENTBROKERIMPORTS_INDEXES } from './agentbrokerimports';
export {
  AperpCommunityCollectorSchema,
  type AperpCommunityCollectorDoc,
  APERP_COMMUNITY_COLLECTOR_INDEXES,
} from './aperp_community_collector';
export { BuilderTemplateSchema, type BuilderTemplateDoc, BUILDERTEMPLATES_INDEXES } from './buildertemplates';
export {
  BuilderTemplateProjectGroupSchema,
  type BuilderTemplateProjectGroupDoc,
  BUILDERTEMPLATEPROJECTGROUPS_INDEXES,
} from './buildertemplateprojectgroups';
export { AdPlacementSchema, type AdPlacementDoc, AD_PLACEMENTS_INDEXES } from './ad_placements';
export { FeaturedConfigSchema, type FeaturedConfigDoc, FEATURED_CONFIG_INDEXES } from './featured_config';
export { FeaturedSlotSchema, type FeaturedSlotDoc, FEATURED_SLOTS_INDEXES } from './featured_slots';
export { SearchMonetizationAdSchema, type SearchMonetizationAdDoc, SEARCH_MONETIZATION_ADS_INDEXES } from './search_monetization_ads';
export {
  SearchMonetizationFeaturedSchema,
  type SearchMonetizationFeaturedDoc,
  SEARCH_MONETIZATION_FEATURED_INDEXES,
} from './search_monetization_featured';
export { MonetizationEventSchema, type MonetizationEventDoc, MONETIZATION_EVENTS_INDEXES } from './monetization_events';
export { IframeWhitelistSchema, type IframeWhitelistDoc, IFRAMEWHITELISTS_INDEXES } from './iframewhitelists';
export {
  IframeLanguagePreferenceSchema,
  type IframeLanguagePreferenceDoc,
  IFRAMELANGUAGEPREFERENCES_INDEXES,
} from './iframelanguagepreferences';
export { IframePromoCodeSchema, type IframePromoCodeDoc, IFRAMEPROMOCODES_INDEXES } from './iframepromocodes';
export { CarouselLogoSchema, type CarouselLogoDoc, CAROUSELLOGOS_INDEXES } from './carousellogos';
export { YoutubeLogoSchema, type YoutubeLogoDoc, YOUTUBELOGOS_INDEXES } from './youtubelogos';
export { VideoTutorialSchema, type VideoTutorialDoc, VIDEOTUTORIALS_INDEXES } from './videotutorials';

// Domain F: Analytics, Outbox & Audit Logs (9)
export { AnalyticsEventSchema, type AnalyticsEventDoc, ANALYTICS_EVENTS_INDEXES } from './analytics_events';
export { AnalyticsAiLogSchema, type AnalyticsAiLogDoc, ANALYTICS_AI_LOG_INDEXES } from './analytics_ai_log';
export { OutboxEventSchema, type OutboxEventDoc, OUTBOX_EVENTS_INDEXES } from './outbox_events';
export { AdminPermissionAuditSchema, type AdminPermissionAuditDoc, ADMIN_PERMISSION_AUDIT_INDEXES } from './admin_permission_audit';
export { ProjectDeleteAuditSchema, type ProjectDeleteAuditDoc, PROJECT_DELETE_AUDIT_INDEXES } from './project_delete_audit';

// Domain G: Agent Referrals, Sales & Procuring Cause (4)
export { AgentReferralCodeSchema, type AgentReferralCodeDoc, AGENT_REFERRAL_CODES_INDEXES } from './agent_referral_codes';
export { AgentReferralRewardSchema, type AgentReferralRewardDoc, AGENT_REFERRAL_REWARDS_INDEXES } from './agent_referral_rewards';
export {
  AgentProcuringCauseExportSchema,
  type AgentProcuringCauseExportDoc,
  AGENT_PROCURING_CAUSE_EXPORTS_INDEXES,
} from './agent_procuring_cause_exports';
export { AgentSaleSchema, type AgentSaleDoc, AGENT_SALES_INDEXES } from './agent_sales';

// Registry & Index Aggregates
import type { z } from 'zod';
import type { ModelIndexDef } from './common';

import { NewProjectSchema, NEWPROJECTS_INDEXES } from './newprojects';
import { HomeDesignSchema, HOME_DESIGNS_INDEXES } from './home_designs';
import { AreaSchema, AREAS_INDEXES } from './areas';
import { CitySchema, CITIES_INDEXES } from './cities';
import { SeoDataGeoLocationSchema, SEODATAGEOLOCATIONS_INDEXES } from './seodatageolocations';
import { SeoCategoryLocalityCitySchema, SEOCATEGORYLOCALITYCITIES_INDEXES } from './seocategorylocalitycities';
import { UserSchema, USERS_INDEXES } from './users';
import { EmailVerificationTokenSchema, EMAIL_VERIFICATION_TOKENS_INDEXES } from './email_verification_tokens';
import { PasswordResetTokenSchema, PASSWORD_RESET_TOKENS_INDEXES } from './password_reset_tokens';
import { EmbedAuthCodeSchema, EMBED_AUTH_CODES_INDEXES } from './embedAuthCodes';
import { Neo2SessionSchema, NEO2_SESSIONS_INDEXES } from './neo2_sessions';
import { BrokerageSchema, BROKERAGES_INDEXES } from './brokerages';
import { BrokerageMembershipSchema, BROKERAGE_MEMBERSHIPS_INDEXES } from './brokerage_memberships';
import { BrokerageActivityEventSchema, BROKERAGE_ACTIVITY_EVENTS_INDEXES } from './brokerage_activity_events';
import { LegalTermsDocumentSchema, LEGAL_TERMS_DOCUMENTS_INDEXES } from './legalTermsDocuments';
import { LegalTermsHistorySchema, LEGAL_TERMS_HISTORY_INDEXES } from './legalTermsHistory';
import { AgentTcsSchema, AGENTSTCS_INDEXES } from './agentstcs';
import { BuilderTcsSchema, BUILDERSTCS_INDEXES } from './builderstcs';
import { ContactUsSchema, CONTACTUS_INDEXES } from './contactus';
import { WhatsappContactSchema, WHATSAPPCONTACTS_INDEXES } from './whatsappcontacts';
import { DownloadAvailabilitySchema, DOWNLOADAVAILABILITIES_INDEXES } from './downloadavailabilities';
import { ProjectNewsletterSchema, PROJECTNEWSLETTERS_INDEXES } from './projectnewsletters';
import { AgentCrmSchema, AGENTCRM_INDEXES } from './agentcrm';
import { AgentNotificationSchema, AGENTNOTIFICATIONS_INDEXES } from './agentnotifications';
import { CommunicationHubThreadSchema, COMMUNICATIONHUBTHREADS_INDEXES } from './communicationhubthreads';
import { SavedSearchSchema, SAVEDSEARCHES_INDEXES } from './savedsearches';
import { AgentEmbedVisitorSchema, AGENT_EMBED_VISITORS_INDEXES } from './agentEmbedVisitors';
import { PropertyFollowSubscriptionSchema, PROPERTYFOLLOWSUBSCRIPTIONS_INDEXES } from './propertyfollowsubscriptions';
import { UserSubscriptionSchema, USERSUBSCRIPTIONS_INDEXES } from './usersubscriptions';
import { AdminSubscriptionSchema, ADMINSUBSCRIPTIONS_INDEXES } from './adminsubscriptions';
import { BuilderProjectBillingSchema, BUILDER_PROJECT_BILLING_INDEXES } from './builder_project_billing';
import { BuilderEnterpriseInvoiceSchema, BUILDER_ENTERPRISE_INVOICES_INDEXES } from './builder_enterprise_invoices';
import { AgentBillingInvoiceSchema, AGENT_BILLING_INVOICES_INDEXES } from './agent_billing_invoices';
import { TransactionSchema, TRANSACTIONS_INDEXES } from './transactions';
import { BuilderTransactionSchema, BUILDERTRANSACTIONS_INDEXES } from './buildertransactions';
import { SubscriptionPlanSchema, SUBSCRIPTIONS_INDEXES } from './subscriptions';
import { PackagePricingSchema, PACKAGEPRICINGS_INDEXES } from './packagepricings';
import { DefaultPriceSchema, DEFAULTPRICES_INDEXES } from './defaultprices';
import { BuilderSettingsSchema, BUILDERSETTINGS_INDEXES } from './buildersettings';
import { AgentPlanEntitlementOverrideSchema, AGENTPLANENTITLEMENTOVERRIDES_INDEXES } from './agentplanentitlementoverrides';
import { CouponSchema, COUPONS_INDEXES } from './coupons';
import { UsageCouponSchema, USAGECOUPONS_INDEXES } from './usagecoupons';
import { RedeemCodeSchema, REDEEM_CODES_INDEXES } from './redeem_codes';
import { RedeemUsageSchema, REDEEM_USAGES_INDEXES } from './redeem_usages';
import { ZohoPendingSubscriptionSchema, ZOHO_PENDING_SUBSCRIPTIONS_INDEXES } from './zoho_pending_subscriptions';
import { WebhookEventSchema, WEBHOOK_EVENTS_INDEXES } from './webhook_events';
import { BuildersXmlSchema, BUILDERSXMLS_INDEXES } from './buildersxmls';
import { AgentsXmlSchema, AGENTSXMLS_INDEXES } from './agentsxmls';
import { UsersXmlSchema, USERSXMLS_INDEXES } from './usersxmls';
import { AgentBrokerImportSchema, AGENTBROKERIMPORTS_INDEXES } from './agentbrokerimports';
import { AperpCommunityCollectorSchema, APERP_COMMUNITY_COLLECTOR_INDEXES } from './aperp_community_collector';
import { BuilderTemplateSchema, BUILDERTEMPLATES_INDEXES } from './buildertemplates';
import { BuilderTemplateProjectGroupSchema, BUILDERTEMPLATEPROJECTGROUPS_INDEXES } from './buildertemplateprojectgroups';
import { AdPlacementSchema, AD_PLACEMENTS_INDEXES } from './ad_placements';
import { FeaturedConfigSchema, FEATURED_CONFIG_INDEXES } from './featured_config';
import { FeaturedSlotSchema, FEATURED_SLOTS_INDEXES } from './featured_slots';
import { SearchMonetizationAdSchema, SEARCH_MONETIZATION_ADS_INDEXES } from './search_monetization_ads';
import { SearchMonetizationFeaturedSchema, SEARCH_MONETIZATION_FEATURED_INDEXES } from './search_monetization_featured';
import { MonetizationEventSchema, MONETIZATION_EVENTS_INDEXES } from './monetization_events';
import { IframeWhitelistSchema, IFRAMEWHITELISTS_INDEXES } from './iframewhitelists';
import { IframeLanguagePreferenceSchema, IFRAMELANGUAGEPREFERENCES_INDEXES } from './iframelanguagepreferences';
import { IframePromoCodeSchema, IFRAMEPROMOCODES_INDEXES } from './iframepromocodes';
import { CarouselLogoSchema, CAROUSELLOGOS_INDEXES } from './carousellogos';
import { YoutubeLogoSchema, YOUTUBELOGOS_INDEXES } from './youtubelogos';
import { VideoTutorialSchema, VIDEOTUTORIALS_INDEXES } from './videotutorials';
import { AnalyticsEventSchema, ANALYTICS_EVENTS_INDEXES } from './analytics_events';
import { AnalyticsAiLogSchema, ANALYTICS_AI_LOG_INDEXES } from './analytics_ai_log';
import { OutboxEventSchema, OUTBOX_EVENTS_INDEXES } from './outbox_events';
import { AdminPermissionAuditSchema, ADMIN_PERMISSION_AUDIT_INDEXES } from './admin_permission_audit';
import { ProjectDeleteAuditSchema, PROJECT_DELETE_AUDIT_INDEXES } from './project_delete_audit';
import { AgentReferralCodeSchema, AGENT_REFERRAL_CODES_INDEXES } from './agent_referral_codes';
import { AgentReferralRewardSchema, AGENT_REFERRAL_REWARDS_INDEXES } from './agent_referral_rewards';
import { AgentProcuringCauseExportSchema, AGENT_PROCURING_CAUSE_EXPORTS_INDEXES } from './agent_procuring_cause_exports';
import { AgentSaleSchema, AGENT_SALES_INDEXES } from './agent_sales';

export const V2_COLLECTIONS = [
  'newprojects',
  'home_designs',
  'areas',
  'cities',
  'seodatageolocations',
  'seocategorylocalitycities',
  'users',
  'email_verification_tokens',
  'password_reset_tokens',
  'embedAuthCodes',
  'neo2_sessions',
  'brokerages',
  'brokerage_memberships',
  'brokerage_activity_events',
  'legalTermsDocuments',
  'legalTermsHistory',
  'agentstcs',
  'builderstcs',
  'contactus',
  'whatsappcontacts',
  'downloadavailabilities',
  'projectnewsletters',
  'agentcrm',
  'agentnotifications',
  'communicationhubthreads',
  'savedsearches',
  'agentEmbedVisitors',
  'propertyfollowsubscriptions',
  'usersubscriptions',
  'adminsubscriptions',
  'builder_project_billing',
  'builder_enterprise_invoices',
  'agent_billing_invoices',
  'transactions',
  'buildertransactions',
  'subscriptions',
  'packagepricings',
  'defaultprices',
  'buildersettings',
  'agentplanentitlementoverrides',
  'coupons',
  'usagecoupons',
  'redeem_codes',
  'redeem_usages',
  'zoho_pending_subscriptions',
  'webhook_events',
  'buildersxmls',
  'agentsxmls',
  'usersxmls',
  'agentbrokerimports',
  'aperp_community_collector',
  'buildertemplates',
  'buildertemplateprojectgroups',
  'ad_placements',
  'featured_config',
  'featured_slots',
  'search_monetization_ads',
  'search_monetization_featured',
  'monetization_events',
  'iframewhitelists',
  'iframelanguagepreferences',
  'iframepromocodes',
  'carousellogos',
  'youtubelogos',
  'videotutorials',
  'analytics_events',
  'analytics_ai_log',
  'outbox_events',
  'admin_permission_audit',
  'project_delete_audit',
  'agent_referral_codes',
  'agent_referral_rewards',
  'agent_procuring_cause_exports',
  'agent_sales',
] as const;

export type V2CollectionName = (typeof V2_COLLECTIONS)[number];

/** Code-first / newly introduced collections not yet populated as legacy collections in neo-db-5oct. */
export const NEW_V2_COLLECTIONS: readonly V2CollectionName[] = [
  'home_designs',
  'brokerages',
  'brokerage_memberships',
  'brokerage_activity_events',
  'builder_enterprise_invoices',
  'outbox_events',
  'analytics_ai_log',
  'admin_permission_audit',
  'project_delete_audit',
  'agent_referral_codes',
  'agent_referral_rewards',
  'agent_procuring_cause_exports',
  'agent_sales',
];

/** Collections expected empty prior to data migration or runtime writes. */
export const EMPTY_V2_COLLECTIONS: readonly V2CollectionName[] = [
  'home_designs',
  'brokerages',
  'brokerage_memberships',
  'brokerage_activity_events',
  'builder_enterprise_invoices',
  'outbox_events',
  'builder_project_billing',
  'agent_billing_invoices',
  'propertyfollowsubscriptions',
  'monetization_events',
  'analytics_ai_log',
  'admin_permission_audit',
  'project_delete_audit',
  'agent_referral_codes',
  'agent_referral_rewards',
  'agent_procuring_cause_exports',
  'agent_sales',
];

export const ALL_V2_INDEXES: ModelIndexDef[] = [
  ...NEWPROJECTS_INDEXES,
  ...HOME_DESIGNS_INDEXES,
  ...AREAS_INDEXES,
  ...CITIES_INDEXES,
  ...SEODATAGEOLOCATIONS_INDEXES,
  ...SEOCATEGORYLOCALITYCITIES_INDEXES,
  ...USERS_INDEXES,
  ...EMAIL_VERIFICATION_TOKENS_INDEXES,
  ...PASSWORD_RESET_TOKENS_INDEXES,
  ...EMBED_AUTH_CODES_INDEXES,
  ...NEO2_SESSIONS_INDEXES,
  ...BROKERAGES_INDEXES,
  ...BROKERAGE_MEMBERSHIPS_INDEXES,
  ...BROKERAGE_ACTIVITY_EVENTS_INDEXES,
  ...LEGAL_TERMS_DOCUMENTS_INDEXES,
  ...LEGAL_TERMS_HISTORY_INDEXES,
  ...AGENTSTCS_INDEXES,
  ...BUILDERSTCS_INDEXES,
  ...CONTACTUS_INDEXES,
  ...WHATSAPPCONTACTS_INDEXES,
  ...DOWNLOADAVAILABILITIES_INDEXES,
  ...PROJECTNEWSLETTERS_INDEXES,
  ...AGENTCRM_INDEXES,
  ...AGENTNOTIFICATIONS_INDEXES,
  ...COMMUNICATIONHUBTHREADS_INDEXES,
  ...SAVEDSEARCHES_INDEXES,
  ...AGENT_EMBED_VISITORS_INDEXES,
  ...PROPERTYFOLLOWSUBSCRIPTIONS_INDEXES,
  ...USERSUBSCRIPTIONS_INDEXES,
  ...ADMINSUBSCRIPTIONS_INDEXES,
  ...BUILDER_PROJECT_BILLING_INDEXES,
  ...BUILDER_ENTERPRISE_INVOICES_INDEXES,
  ...AGENT_BILLING_INVOICES_INDEXES,
  ...TRANSACTIONS_INDEXES,
  ...BUILDERTRANSACTIONS_INDEXES,
  ...SUBSCRIPTIONS_INDEXES,
  ...PACKAGEPRICINGS_INDEXES,
  ...DEFAULTPRICES_INDEXES,
  ...BUILDERSETTINGS_INDEXES,
  ...AGENTPLANENTITLEMENTOVERRIDES_INDEXES,
  ...COUPONS_INDEXES,
  ...USAGECOUPONS_INDEXES,
  ...REDEEM_CODES_INDEXES,
  ...REDEEM_USAGES_INDEXES,
  ...ZOHO_PENDING_SUBSCRIPTIONS_INDEXES,
  ...WEBHOOK_EVENTS_INDEXES,
  ...BUILDERSXMLS_INDEXES,
  ...AGENTSXMLS_INDEXES,
  ...USERSXMLS_INDEXES,
  ...AGENTBROKERIMPORTS_INDEXES,
  ...APERP_COMMUNITY_COLLECTOR_INDEXES,
  ...BUILDERTEMPLATES_INDEXES,
  ...BUILDERTEMPLATEPROJECTGROUPS_INDEXES,
  ...AD_PLACEMENTS_INDEXES,
  ...FEATURED_CONFIG_INDEXES,
  ...FEATURED_SLOTS_INDEXES,
  ...SEARCH_MONETIZATION_ADS_INDEXES,
  ...SEARCH_MONETIZATION_FEATURED_INDEXES,
  ...MONETIZATION_EVENTS_INDEXES,
  ...IFRAMEWHITELISTS_INDEXES,
  ...IFRAMELANGUAGEPREFERENCES_INDEXES,
  ...IFRAMEPROMOCODES_INDEXES,
  ...CAROUSELLOGOS_INDEXES,
  ...YOUTUBELOGOS_INDEXES,
  ...VIDEOTUTORIALS_INDEXES,
  ...ANALYTICS_EVENTS_INDEXES,
  ...ANALYTICS_AI_LOG_INDEXES,
  ...OUTBOX_EVENTS_INDEXES,
  ...ADMIN_PERMISSION_AUDIT_INDEXES,
  ...PROJECT_DELETE_AUDIT_INDEXES,
  ...AGENT_REFERRAL_CODES_INDEXES,
  ...AGENT_REFERRAL_REWARDS_INDEXES,
  ...AGENT_PROCURING_CAUSE_EXPORTS_INDEXES,
  ...AGENT_SALES_INDEXES,
];

export const MODEL_SCHEMAS: Record<V2CollectionName, z.ZodTypeAny> = {
  newprojects: NewProjectSchema,
  home_designs: HomeDesignSchema,
  areas: AreaSchema,
  cities: CitySchema,
  seodatageolocations: SeoDataGeoLocationSchema,
  seocategorylocalitycities: SeoCategoryLocalityCitySchema,
  users: UserSchema,
  email_verification_tokens: EmailVerificationTokenSchema,
  password_reset_tokens: PasswordResetTokenSchema,
  embedAuthCodes: EmbedAuthCodeSchema,
  neo2_sessions: Neo2SessionSchema,
  brokerages: BrokerageSchema,
  brokerage_memberships: BrokerageMembershipSchema,
  brokerage_activity_events: BrokerageActivityEventSchema,
  legalTermsDocuments: LegalTermsDocumentSchema,
  legalTermsHistory: LegalTermsHistorySchema,
  agentstcs: AgentTcsSchema,
  builderstcs: BuilderTcsSchema,
  contactus: ContactUsSchema,
  whatsappcontacts: WhatsappContactSchema,
  downloadavailabilities: DownloadAvailabilitySchema,
  projectnewsletters: ProjectNewsletterSchema,
  agentcrm: AgentCrmSchema,
  agentnotifications: AgentNotificationSchema,
  communicationhubthreads: CommunicationHubThreadSchema,
  savedsearches: SavedSearchSchema,
  agentEmbedVisitors: AgentEmbedVisitorSchema,
  propertyfollowsubscriptions: PropertyFollowSubscriptionSchema,
  usersubscriptions: UserSubscriptionSchema,
  adminsubscriptions: AdminSubscriptionSchema,
  builder_project_billing: BuilderProjectBillingSchema,
  builder_enterprise_invoices: BuilderEnterpriseInvoiceSchema,
  agent_billing_invoices: AgentBillingInvoiceSchema,
  transactions: TransactionSchema,
  buildertransactions: BuilderTransactionSchema,
  subscriptions: SubscriptionPlanSchema,
  packagepricings: PackagePricingSchema,
  defaultprices: DefaultPriceSchema,
  buildersettings: BuilderSettingsSchema,
  agentplanentitlementoverrides: AgentPlanEntitlementOverrideSchema,
  coupons: CouponSchema,
  usagecoupons: UsageCouponSchema,
  redeem_codes: RedeemCodeSchema,
  redeem_usages: RedeemUsageSchema,
  zoho_pending_subscriptions: ZohoPendingSubscriptionSchema,
  webhook_events: WebhookEventSchema,
  buildersxmls: BuildersXmlSchema,
  agentsxmls: AgentsXmlSchema,
  usersxmls: UsersXmlSchema,
  agentbrokerimports: AgentBrokerImportSchema,
  aperp_community_collector: AperpCommunityCollectorSchema,
  buildertemplates: BuilderTemplateSchema,
  buildertemplateprojectgroups: BuilderTemplateProjectGroupSchema,
  ad_placements: AdPlacementSchema,
  featured_config: FeaturedConfigSchema,
  featured_slots: FeaturedSlotSchema,
  search_monetization_ads: SearchMonetizationAdSchema,
  search_monetization_featured: SearchMonetizationFeaturedSchema,
  monetization_events: MonetizationEventSchema,
  iframewhitelists: IframeWhitelistSchema,
  iframelanguagepreferences: IframeLanguagePreferenceSchema,
  iframepromocodes: IframePromoCodeSchema,
  carousellogos: CarouselLogoSchema,
  youtubelogos: YoutubeLogoSchema,
  videotutorials: VideoTutorialSchema,
  analytics_events: AnalyticsEventSchema,
  analytics_ai_log: AnalyticsAiLogSchema,
  outbox_events: OutboxEventSchema,
  admin_permission_audit: AdminPermissionAuditSchema,
  project_delete_audit: ProjectDeleteAuditSchema,
  agent_referral_codes: AgentReferralCodeSchema,
  agent_referral_rewards: AgentReferralRewardSchema,
  agent_procuring_cause_exports: AgentProcuringCauseExportSchema,
  agent_sales: AgentSaleSchema,
};
