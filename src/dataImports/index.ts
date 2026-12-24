/** *****************************************************************************
 * Central Data Imports & Migration Runners
 ******************************************************************************/

// Geographic & Master Data
import './migrateDefaultLanguages';
import './migrateDefaultPrices';
import './migrateCities';
import './migrateAreas';

// Core Domain
import './migrateUsers';
import './migrateBuilderTemplates';
import './migrateProjects';

// Group 1: User Engagement & Leads
import './migrateUserFavorites';
import './migrateContactUs';
import './migrateBuilderLeads';
import './migrateAssistances';
import './migrateWhatsappContacts';
import './migrateReviews';
import './migrateDownloadAvailabilities';

// Group 2: Subscriptions, Billing & Monetization
import './migrateSubscriptions';
import './migrateUserSubscriptions';
import './migrateAdminSubscriptions';
import './migrateTransactions';
import './migrateBuilderTransactions';
import './migrateBillingAddresses';
import './migrateCarts';
import './migrateCoupons';
import './migrateUsageCoupons';
import './migratePackagePricings';

// Group 3: B2B iFrame & Analytics
import './migrateIframeWhitelists';
import './migrateProjectViews';
import './migrateProjectAnalytics';
import './migrateProjectSearchAnalytics';
import './migrateIframeProjectAnalytics';
import './migrateIframeProjectAnalyticsTimePeriods';
import './migrateIframeSearchAnalytics';

// Group 4: Marketing, Banners & SEO
import './migrateProjectNewsletters';
import './migrateProjectUpdateDetails';
import './migrateSpecialOfferProperties';
import './migrateCarouselLogos';
import './migrateYoutubeLogos';
import './migrateSponsorBanners';
import './migrateSeoCategoryLocalityCities';
import './migrateSeoDataGeoLocations';

// Group 5: 3rd-Party XML Feeds & Broker Imports
import './migrateAgentBrokerImports';
import './migrateAgentXmls';
import './migrateBuilderXmls';
import './migrateUserXmls';

// Group 6: Settings, Terms, Compliance & Logs
import './migrateBuilderSettings';
import './migrateAgentTerms';
import './migrateBuilderTerms';
import './migrateCookieConsents';
import './migrateWebhookLogs';
import './migrateUserProfilePayments';
import './migrateRenewalPremiumSubscriptions';
import './migrateRenewalPremiumSubscriptionReminders';
