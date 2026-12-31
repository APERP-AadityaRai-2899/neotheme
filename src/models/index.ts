import type { Model } from 'mongoose';

// Common enums & types (excluding Mongoose sub-schemas)
export {
  DEVELOPMENT_AMENITY_STATUSES,
  PROJECT_STATUSES,
  type DevelopmentAmenityStatus,
  type ProjectStatus,
  type LocalizedText,
  type GeoLocation,
  type NamedImage,
  type PlanimetryTagData,
  type PlanimetryTag,
  type LegacyMediaImage,
  type EmbeddedLegacyLocation,
  type MediaImageItem,
  type DevelopmentAmenity,
  type UserInformation,
  type MapBounds,
  type SearchFilters,
  type ResultCounts,
} from './common';

// Domain A: Catalog, Geo & SEO (6)
export {
  NewProjectModel,
  PROJECT_CATEGORIES,
  PROJECT_REVIEW_STATUSES,
  PROPERTY_DISPLAY_METHODS,
  VIRTUAL_TOUR_TYPES,
  AVAILABLE_UNIT_STATUSES,
  SALES_CENTER_DAYS,
  type NewProject,
  type ProjectCategory,
  type ProjectReviewStatus,
  type PropertyDisplayMethod,
  type VirtualTourType,
  type AvailableUnitStatus,
  type SalesCenterDay,
  type ProjectPhase,
  type ProjectCollection,
  type ProjectCollectionAvailableUnit,
  type ProjectDocumentFile,
  type ProjectDocumentSection,
  type ProjectAgentDocument,
  type SalesCenterDayRow,
  type SalesCenter,
  type ForAgentsOnly,
  type ProjectPromotion,
  type PhaseFinancingPromo,
  type XmlFeedAnnouncementItem,
  type ProjectChangeHistoryEntry,
  type ProjectAboutCity,
  type ProjectLegacyMeta,
  type SupportedLanguageMeta,
  type ProjectUploadedMedia,
  type FeedFieldChange,
  type HortonNewProjectMeta,
} from './newprojects';
export {
  HomeDesignModel,
  HOME_DESIGN_ENTITY_KINDS,
  HOME_DESIGN_VIRTUAL_TOUR_TYPES,
  type HomeDesign,
  type HomeDesignEntityKind,
  type HomeDesignVirtualTourType,
  type GreyedOutMeta,
  type AvailableUnit,
  type HomeDesignAmenity,
  type HortonManagedValues,
  type HortonSource,
} from './home_designs';
export { AreaModel, type Area, type AreaLocation } from './areas';
export { CityModel, type City } from './cities';

// Domain B: Users, Auth, Brokerages & Legal (12)
export {
  UserModel,
  USER_ROLES,
  USER_STATUSES,
  ADMIN_ACCESS_LEVELS,
  type User,
  type UserRole,
  type UserStatus,
  type AdminAccessLevel,
  type UserSocialLinks,
  type NeoIframeLandingSettings,
  type SubscriptionPlanMirror,
  type UserSso,
  type UserTermsAcceptance,
} from './users';
export {
  EmailVerificationTokenModel,
  type EmailVerificationToken,
} from './email_verification_tokens';
export { PasswordResetTokenModel, type PasswordResetToken } from './password_reset_tokens';
export { EmbedAuthCodeModel, type EmbedAuthCode } from './embedAuthCodes';
export { Neo2SessionModel, type Neo2Session } from './neo2_sessions';
export {
  BrokerageModel,
  BROKERAGE_STATUSES,
  BROKERAGE_BILLING_STATUSES,
  BROKERAGE_COUPON_STATUSES,
  PARTNER_DISCOUNT_KINDS,
  type Brokerage,
  type BrokerageStatus,
  type BrokerageBillingStatus,
  type BrokerageCouponStatus,
  type PartnerDiscountKind,
  type BrokerageBranding,
  type PartnerDiscount,
  type BrokerageBilling,
} from './brokerages';
export {
  BrokerageMembershipModel,
  BROKERAGE_ROLES,
  BROKERAGE_MEMBERSHIP_STATUSES,
  type BrokerageMembership,
  type BrokerageRole,
  type BrokerageMembershipStatus,
} from './brokerage_memberships';
export {
  BrokerageActivityEventModel,
  BROKERAGE_ACTIVITY_EVENT_TYPES,
  type BrokerageActivityEvent,
  type BrokerageActivityEventType,
  type BrokerageActivityEventMetadata,
} from './brokerage_activity_events';
export { LegalTermsDocumentModel, type LegalTermsDocument } from './legalTermsDocuments';
export { LegalTermsHistoryModel, type LegalTermsHistory } from './legalTermsHistory';
export { AgentTcsModel, type AgentTcs } from './agentstcs';
export { BuilderTcsModel, type BuilderTcs } from './builderstcs';

// Domain C: Leads, CRM, Notifications & Saved Searches (10)
export {
  ContactUsModel,
  CONTACT_US_INTENTS,
  CRM_WEBHOOK_STATUSES,
  type ContactUs,
  type ContactUsIntent,
  type CrmWebhookStatus,
} from './contactus';
export { WhatsappContactModel, type WhatsappContact } from './whatsappcontacts';
export {
  DownloadAvailabilityModel,
  type DownloadAvailability,
} from './downloadavailabilities';
export { ProjectNewsletterModel, type ProjectNewsletter } from './projectnewsletters';
export {
  AgentCrmModel,
  type AgentCrm,
  type CrmLead,
  type CrmClient,
  type CrmMessage,
  type CrmNoteHistoryEntry,
  type CrmSavedSearchEntry,
} from './agentcrm';
export {
  AgentNotificationModel,
  type AgentNotification,
  type AgentNotificationMeta,
} from './agentnotifications';
export {
  CommunicationHubThreadModel,
  COMM_HUB_CHANNELS,
  type CommunicationHubThread,
  type CommHubChannel,
  type CommHubMessage,
  type CommunicationHubThreadMeta,
} from './communicationhubthreads';
export { SavedSearchModel, type SavedSearch } from './savedsearches';
export {
  AgentEmbedVisitorModel,
  type AgentEmbedVisitor,
  type VisitorSavedSearch,
  type VisitorFeedback,
} from './agentEmbedVisitors';
export {
  PropertyFollowSubscriptionModel,
  type PropertyFollowSubscription,
} from './propertyfollowsubscriptions';

// Domain D: Billing, Subscriptions, Zoho & Coupons (18)
export { UserSubscriptionModel, type UserSubscription } from './usersubscriptions';
export { AdminSubscriptionModel, type AdminSubscription } from './adminsubscriptions';
export {
  BuilderProjectBillingModel,
  BILLING_PERIODS,
  type BuilderProjectBilling,
  type BillingPeriod,
} from './builder_project_billing';
export {
  BuilderEnterpriseInvoiceModel,
  ENTERPRISE_PAYMENT_STATUSES,
  type BuilderEnterpriseInvoice,
  type EnterprisePaymentStatus,
} from './builder_enterprise_invoices';
export {
  AgentBillingInvoiceModel,
  type AgentBillingInvoice,
  type AgentInvoiceDetail,
  type AgentInvoiceLineItem,
  type AgentInvoicePayment,
  type AgentInvoiceCoupon,
} from './agent_billing_invoices';
export {
  TransactionModel,
  type Transaction,
  type TransactionCouponSnapshot,
  type TransactionPaymentSnapshot,
  type TransactionAreaRef,
} from './transactions';
export { BuilderTransactionModel, type BuilderTransaction } from './buildertransactions';
export { SubscriptionModel, type Subscription } from './subscriptions';
export {
  PackagePricingModel,
  PACKAGE_PRICING_STATUSES,
  type PackagePricing,
  type PackagePricingStatus,
} from './packagepricings';
export { BuilderSettingsModel, type BuilderSettings } from './buildersettings';
export {
  AgentPlanEntitlementOverrideModel,
  type AgentPlanEntitlementOverride,
  type PlanEntitlementFeatureOverride,
  type PlanCatalogEntry,
} from './agentplanentitlementoverrides';
export {
  CouponModel,
  COUPON_TYPES,
  EXPIRY_TYPES,
  type Coupon,
  type CouponType,
  type ExpiryType,
} from './coupons';
export { UsageCouponModel, type UsageCoupon } from './usagecoupons';
export { RedeemCodeModel, type RedeemCode } from './redeem_codes';
export { RedeemUsageModel, type RedeemUsage } from './redeem_usages';
export {
  ZohoPendingSubscriptionModel,
  type ZohoPendingSubscription,
} from './zoho_pending_subscriptions';
export {
  ZohoBillingCatalogModel,
  type ZohoBillingCatalog,
  type ZohoBillingCatalogPlanRow,
  type ZohoBillingCatalogAddonRow,
} from './zoho_billing_catalog';
export {
  GetCoreCheckoutModel,
  GET_CORE_CHECKOUT_STATUSES,
  type GetCoreCheckout,
  type GetCoreCheckoutStatus,
} from './get_core_checkouts';
export {
  GetCoreEmailCodeModel,
  type GetCoreEmailCode,
} from './get_core_email_codes';
export { WebhookEventModel, type WebhookEvent } from './webhook_events';

// Domain E: Feeds, Scraper, Templates, Monetization, Iframes & CMS (19)
export {
  BuildersXmlModel,
  type BuildersXml,
  type BuilderXmlProjectRef,
  type BuilderXmlCustomRules,
  type BuilderXmlRawMeta,
} from './buildersxmls';
export { AgentsXmlModel, type AgentsXml } from './agentsxmls';
export { UsersXmlModel, type UsersXml } from './usersxmls';
export {
  AgentBrokerImportModel,
  BROKER_IMPORT_STATUSES,
  type AgentBrokerImport,
  type BrokerImportStatus,
  type ImportedAgentRow,
  type AgentBrokerImportConfig,
} from './agentbrokerimports';
export {
  AperpCommunityCollectorModel,
  type AperpCommunityCollector,
} from './aperp_community_collector';
export {
  BuilderTemplateModel,
  type BuilderTemplate,
  type BuilderTemplateColors,
} from './buildertemplates';
export {
  BuilderTemplateProjectGroupModel,
  type BuilderTemplateProjectGroup,
} from './buildertemplateprojectgroups';
export {
  AdPlacementModel,
  AD_PLACEMENT_STATUSES,
  AD_PLACEMENT_SURFACES,
  AD_WIDTH_OPTIONS,
  type AdPlacement,
  type AdPlacementStatus,
  type AdPlacementSurface,
  type AdWidthOption,
} from './ad_placements';
export { FeaturedConfigModel, type FeaturedConfig } from './featured_config';
export {
  FeaturedSlotModel,
  FEATURED_SLOT_TYPES,
  FEATURED_SLOT_STATUSES,
  type FeaturedSlot,
  type FeaturedSlotType,
  type FeaturedSlotStatus,
  type FeaturedSlotAudit,
} from './featured_slots';
export {
  MonetizationEventModel,
  MONETIZATION_EVENT_TYPES,
  MONETIZATION_ENTITY_TYPES,
  MONETIZATION_TABS,
  MONETIZATION_ORIGINS,
  MONETIZATION_ATTRIBUTIONS,
  type MonetizationEvent,
  type MonetizationEventType,
  type MonetizationEntityType,
  type MonetizationTab,
  type MonetizationOrigin,
  type MonetizationAttribution,
  type MonetizationEventMetadata,
} from './monetization_events';
export { IframeWhitelistModel, type IframeWhitelist } from './iframewhitelists';
export {
  IframeLanguagePreferenceModel,
  type IframeLanguagePreference,
} from './iframelanguagepreferences';
export { IframePromoCodeModel, type IframePromoCode } from './iframepromocodes';
export {
  VideoTutorialModel,
  VIDEO_TUTORIAL_AUDIENCES,
  type VideoTutorial,
  type VideoTutorialAudience,
} from './videotutorials';

// Domain F: Analytics, Outbox & Audit Logs (5)
export {
  AnalyticsEventModel,
  ANALYTICS_EVENT_TYPES,
  ANALYTICS_EVENT_SOURCES,
  type AnalyticsEvent,
  type AnalyticsEventType,
  type AnalyticsEventSource,
  type AnalyticsEventProperties,
  type AnalyticsEventAttribution,
  type AnalyticsEventGeo,
  type AnalyticsEventDevice,
} from './analytics_events';
export {
  AnalyticsAiLogModel,
  AI_LOG_VOTES,
  type AnalyticsAiLog,
  type AiLogVote,
  type AnalyticsAiToolRun,
} from './analytics_ai_log';
export {
  OutboxEventModel,
  OUTBOX_AGGREGATE_TYPES,
  OUTBOX_EVENT_TYPES,
  OUTBOX_STATUSES,
  type OutboxEvent,
  type OutboxAggregateType,
  type OutboxEventType,
  type OutboxStatus,
  type OutboxEventPayload,
} from './outbox_events';
export {
  AdminPermissionAuditModel,
  ADMIN_PERMISSION_AUDIT_TYPES,
  type AdminPermissionAudit,
  type AdminPermissionAuditType,
  type AdminAccessChange,
} from './admin_permission_audit';
export {
  ProjectDeleteAuditModel,
  PROJECT_DELETE_MODES,
  type ProjectDeleteAudit,
  type ProjectDeleteMode,
} from './project_delete_audit';
export { ProjectViewModel, type ProjectView } from './projectviews';
export { NewProjectViewModel, type NewProjectView } from './newprojectviews';
export {
  IframeProjectAnalyticsModel,
  type IframeProjectAnalytics,
} from './iframeprojectanalytics';
export {
  IframeProjectAnalyticsTimePeriodModel,
  type IframeProjectAnalyticsTimePeriod,
} from './iframeprojectanalyticstimeperiods';
export {
  IframeSearchAnalyticsModel,
  type IframeSearchAnalytics,
  type SearchAiMetadata,
} from './iframesearchanalytics';
export {
  ProjectSearchAnalyticsModel,
  type ProjectSearchAnalytics,
} from './projectsearchanalytics';
export {
  MarketingUtmByEmailModel,
  type MarketingUtmByEmail,
} from './marketing_utm_by_email';

// Domain G: Agent Referrals, Sales & Procuring Cause (4)
export { AgentReferralCodeModel, type AgentReferralCode } from './agent_referral_codes';
export {
  AgentReferralRewardModel,
  REFERRAL_REWARD_STATUSES,
  REFERRAL_REWARD_TYPES,
  type AgentReferralReward,
  type ReferralRewardStatus,
  type ReferralRewardType,
} from './agent_referral_rewards';
export {
  AgentProcuringCauseExportModel,
  PROCURING_CAUSE_DOWNLOADER_ROLES,
  type AgentProcuringCauseExport,
  type ProcuringCauseDownloaderRole,
} from './agent_procuring_cause_exports';
export {
  AgentSaleModel,
  AGENT_SALE_BUYER_TYPES,
  type AgentSale,
  type AgentSaleBuyerType,
} from './agent_sales';

// Model Imports for Registry
import { NewProjectModel } from './newprojects';
import { HomeDesignModel } from './home_designs';
import { AreaModel } from './areas';
import { CityModel } from './cities';
import { UserModel } from './users';
import { EmailVerificationTokenModel } from './email_verification_tokens';
import { PasswordResetTokenModel } from './password_reset_tokens';
import { EmbedAuthCodeModel } from './embedAuthCodes';
import { Neo2SessionModel } from './neo2_sessions';
import { BrokerageModel } from './brokerages';
import { BrokerageMembershipModel } from './brokerage_memberships';
import { BrokerageActivityEventModel } from './brokerage_activity_events';
import { LegalTermsDocumentModel } from './legalTermsDocuments';
import { LegalTermsHistoryModel } from './legalTermsHistory';
import { AgentTcsModel } from './agentstcs';
import { BuilderTcsModel } from './builderstcs';
import { ContactUsModel } from './contactus';
import { WhatsappContactModel } from './whatsappcontacts';
import { DownloadAvailabilityModel } from './downloadavailabilities';
import { ProjectNewsletterModel } from './projectnewsletters';
import { AgentCrmModel } from './agentcrm';
import { AgentNotificationModel } from './agentnotifications';
import { CommunicationHubThreadModel } from './communicationhubthreads';
import { SavedSearchModel } from './savedsearches';
import { AgentEmbedVisitorModel } from './agentEmbedVisitors';
import { PropertyFollowSubscriptionModel } from './propertyfollowsubscriptions';
import { UserSubscriptionModel } from './usersubscriptions';
import { AdminSubscriptionModel } from './adminsubscriptions';
import { BuilderProjectBillingModel } from './builder_project_billing';
import { BuilderEnterpriseInvoiceModel } from './builder_enterprise_invoices';
import { AgentBillingInvoiceModel } from './agent_billing_invoices';
import { TransactionModel } from './transactions';
import { BuilderTransactionModel } from './buildertransactions';
import { SubscriptionModel } from './subscriptions';
import { PackagePricingModel } from './packagepricings';
import { BuilderSettingsModel } from './buildersettings';
import { AgentPlanEntitlementOverrideModel } from './agentplanentitlementoverrides';
import { CouponModel } from './coupons';
import { UsageCouponModel } from './usagecoupons';
import { RedeemCodeModel } from './redeem_codes';
import { RedeemUsageModel } from './redeem_usages';
import { ZohoPendingSubscriptionModel } from './zoho_pending_subscriptions';
import { ZohoBillingCatalogModel } from './zoho_billing_catalog';
import { GetCoreCheckoutModel } from './get_core_checkouts';
import { GetCoreEmailCodeModel } from './get_core_email_codes';
import { WebhookEventModel } from './webhook_events';
import { BuildersXmlModel } from './buildersxmls';
import { AgentsXmlModel } from './agentsxmls';
import { UsersXmlModel } from './usersxmls';
import { AgentBrokerImportModel } from './agentbrokerimports';
import { AperpCommunityCollectorModel } from './aperp_community_collector';
import { BuilderTemplateModel } from './buildertemplates';
import { BuilderTemplateProjectGroupModel } from './buildertemplateprojectgroups';
import { AdPlacementModel } from './ad_placements';
import { FeaturedConfigModel } from './featured_config';
import { FeaturedSlotModel } from './featured_slots';
import { MonetizationEventModel } from './monetization_events';
import { IframeWhitelistModel } from './iframewhitelists';
import { IframeLanguagePreferenceModel } from './iframelanguagepreferences';
import { IframePromoCodeModel } from './iframepromocodes';
import { VideoTutorialModel } from './videotutorials';
import { AnalyticsEventModel } from './analytics_events';
import { AnalyticsAiLogModel } from './analytics_ai_log';
import { OutboxEventModel } from './outbox_events';
import { AdminPermissionAuditModel } from './admin_permission_audit';
import { ProjectDeleteAuditModel } from './project_delete_audit';
import { ProjectViewModel } from './projectviews';
import { NewProjectViewModel } from './newprojectviews';
import { IframeProjectAnalyticsModel } from './iframeprojectanalytics';
import { IframeProjectAnalyticsTimePeriodModel } from './iframeprojectanalyticstimeperiods';
import { IframeSearchAnalyticsModel } from './iframesearchanalytics';
import { ProjectSearchAnalyticsModel } from './projectsearchanalytics';
import { MarketingUtmByEmailModel } from './marketing_utm_by_email';
import { AgentReferralCodeModel } from './agent_referral_codes';
import { AgentReferralRewardModel } from './agent_referral_rewards';
import { AgentProcuringCauseExportModel } from './agent_procuring_cause_exports';
import { AgentSaleModel } from './agent_sales';

export const COLLECTIONS = [
  'newprojects',
  'home_designs',
  'areas',
  'cities',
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
  'buildersettings',
  'agentplanentitlementoverrides',
  'coupons',
  'usagecoupons',
  'redeem_codes',
  'redeem_usages',
  'zoho_pending_subscriptions',
  'zoho_billing_catalog',
  'get_core_checkouts',
  'get_core_email_codes',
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
  'monetization_events',
  'iframewhitelists',
  'iframelanguagepreferences',
  'iframepromocodes',
  'videotutorials',
  'analytics_events',
  'analytics_ai_log',
  'outbox_events',
  'admin_permission_audit',
  'project_delete_audit',
  'projectviews',
  'newprojectviews',
  'iframeprojectanalytics',
  'iframeprojectanalyticstimeperiods',
  'iframesearchanalytics',
  'projectsearchanalytics',
  'marketing_utm_by_email',
  'agent_referral_codes',
  'agent_referral_rewards',
  'agent_procuring_cause_exports',
  'agent_sales',
] as const;

export type CollectionName = (typeof COLLECTIONS)[number];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const MODELS: Record<CollectionName, Model<any>> = {
  newprojects: NewProjectModel,
  home_designs: HomeDesignModel,
  areas: AreaModel,
  cities: CityModel,
  users: UserModel,
  email_verification_tokens: EmailVerificationTokenModel,
  password_reset_tokens: PasswordResetTokenModel,
  embedAuthCodes: EmbedAuthCodeModel,
  neo2_sessions: Neo2SessionModel,
  brokerages: BrokerageModel,
  brokerage_memberships: BrokerageMembershipModel,
  brokerage_activity_events: BrokerageActivityEventModel,
  legalTermsDocuments: LegalTermsDocumentModel,
  legalTermsHistory: LegalTermsHistoryModel,
  agentstcs: AgentTcsModel,
  builderstcs: BuilderTcsModel,
  contactus: ContactUsModel,
  whatsappcontacts: WhatsappContactModel,
  downloadavailabilities: DownloadAvailabilityModel,
  projectnewsletters: ProjectNewsletterModel,
  agentcrm: AgentCrmModel,
  agentnotifications: AgentNotificationModel,
  communicationhubthreads: CommunicationHubThreadModel,
  savedsearches: SavedSearchModel,
  agentEmbedVisitors: AgentEmbedVisitorModel,
  propertyfollowsubscriptions: PropertyFollowSubscriptionModel,
  usersubscriptions: UserSubscriptionModel,
  adminsubscriptions: AdminSubscriptionModel,
  builder_project_billing: BuilderProjectBillingModel,
  builder_enterprise_invoices: BuilderEnterpriseInvoiceModel,
  agent_billing_invoices: AgentBillingInvoiceModel,
  transactions: TransactionModel,
  buildertransactions: BuilderTransactionModel,
  subscriptions: SubscriptionModel,
  packagepricings: PackagePricingModel,
  buildersettings: BuilderSettingsModel,
  agentplanentitlementoverrides: AgentPlanEntitlementOverrideModel,
  coupons: CouponModel,
  usagecoupons: UsageCouponModel,
  redeem_codes: RedeemCodeModel,
  redeem_usages: RedeemUsageModel,
  zoho_pending_subscriptions: ZohoPendingSubscriptionModel,
  zoho_billing_catalog: ZohoBillingCatalogModel,
  get_core_checkouts: GetCoreCheckoutModel,
  get_core_email_codes: GetCoreEmailCodeModel,
  webhook_events: WebhookEventModel,
  buildersxmls: BuildersXmlModel,
  agentsxmls: AgentsXmlModel,
  usersxmls: UsersXmlModel,
  agentbrokerimports: AgentBrokerImportModel,
  aperp_community_collector: AperpCommunityCollectorModel,
  buildertemplates: BuilderTemplateModel,
  buildertemplateprojectgroups: BuilderTemplateProjectGroupModel,
  ad_placements: AdPlacementModel,
  featured_config: FeaturedConfigModel,
  featured_slots: FeaturedSlotModel,
  monetization_events: MonetizationEventModel,
  iframewhitelists: IframeWhitelistModel,
  iframelanguagepreferences: IframeLanguagePreferenceModel,
  iframepromocodes: IframePromoCodeModel,
  videotutorials: VideoTutorialModel,
  analytics_events: AnalyticsEventModel,
  analytics_ai_log: AnalyticsAiLogModel,
  outbox_events: OutboxEventModel,
  admin_permission_audit: AdminPermissionAuditModel,
  project_delete_audit: ProjectDeleteAuditModel,
  projectviews: ProjectViewModel,
  newprojectviews: NewProjectViewModel,
  iframeprojectanalytics: IframeProjectAnalyticsModel,
  iframeprojectanalyticstimeperiods: IframeProjectAnalyticsTimePeriodModel,
  iframesearchanalytics: IframeSearchAnalyticsModel,
  projectsearchanalytics: ProjectSearchAnalyticsModel,
  marketing_utm_by_email: MarketingUtmByEmailModel,
  agent_referral_codes: AgentReferralCodeModel,
  agent_referral_rewards: AgentReferralRewardModel,
  agent_procuring_cause_exports: AgentProcuringCauseExportModel,
  agent_sales: AgentSaleModel,
};
