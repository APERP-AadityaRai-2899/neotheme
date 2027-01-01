import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'users' as const;

// legacy: derived from adminType (1=Admin, 2=Builder, 3=Agent, 4=ProjectManager, 5=Nhc),
// userType (1=Buyer/Staff, 2=Builder/Admin/PM, 3=Agent/NHC, 5=PM), role_type ('agent'|'client'|'project_manager'),
// and isSuperAdmin ('SuperAdmin')
export const USER_ROLES = ['SuperAdmin', 'Admin', 'ProjectManager', 'Builder', 'Nhc', 'Broker', 'Agent', 'Buyer'] as const;
export type UserRole = (typeof USER_ROLES)[number];

// legacy: derived from adminAccountDisabled / isManagerBanned -> 'Banned', isAccepted=false -> 'Pending', else 'Active'
export const USER_STATUSES = ['Active', 'Pending', 'Banned'] as const;
export type UserStatus = (typeof USER_STATUSES)[number];

// legacy: adminMenuAccess lowercase ('off' | 'read' | 'write')
export const ADMIN_ACCESS_LEVELS = ['Off', 'Read', 'Write'] as const;
export type AdminAccessLevel = (typeof ADMIN_ACCESS_LEVELS)[number];

export interface UserSocialLinks {
  facebook?: string;
  instagram?: string;
  linkedin?: string;
  twitter?: string;
  youtube?: string;
}

export interface NeoIframeLandingSettings {
  defaultLanguage?: string; // legacy: defaultLanguage ?? settings.agentProfile.language_settings.website_landing_language
  websiteLandingLanguage?: string; // legacy: defaultLanguage ?? settings.agentProfile.language_settings.website_landing_language
  listingLanguage?: string; // legacy: settings.agentProfile.language_settings.listing_language
  defaultAreaLabel?: string;
  defaultAreaSlug?: string;
  legalCopyrightName?: string;
  legalCopyrightYear?: string;
  legalTermsLinkLabel?: string;
  legalTermsPageHtml?: string;
  legalFooterDisclaimer?: string;
  bookingUrl?: string;
  websiteUrl?: string; 
  template?: string;
  premiumLayoutId?: string;
  backgroundImageId?: string | null;
  hideCommunityAddress?: boolean;
  builderLogoSize?: string;
  customDomain?: string;
  useShortUrl?: boolean;
  showInventoryOptions?: boolean;
  visitorRegistryAfterClicks?: number;
  visitorRegistryAfterLandingViews?: number;
}

export interface SubscriptionPlanMirror {
  planId?: string;
  planName?: string;
  status?: string; // legacy: settings.subscriptionStatus
  billingPeriod?: string; // legacy: settings.subscriptionBillingPeriod
  periodEnd?: Date | null; // legacy: settings.subscriptionPeriodEnd
  autoRenewal?: boolean; // legacy: settings.subscriptionAutoRenewal
  zohoSubscriptionId?: string;
  zohoCustomerId?: string;
  includedStates?: string[]; // legacy: settings.planIncludedStates
  pendingIncludedStates?: string[]; // legacy: settings.pendingPlanIncludedStates
  stateAddons?: string[];
  addonExtraStates?: number;
  zohoAddonCodes?: string[];
  zohoBillingOrgId?: string;
  zohoBillingOrgMode?: string;
  zohoLastBillingSyncAt?: Date | null;
  cancellationDate?: Date | null; // legacy: settings.subscriptionCancellationDate
  cancellationReason?: string; // legacy: settings.subscriptionCancellationReason
  cancellationDetail?: string; // legacy: settings.subscriptionCancellationDetail
}

export interface UserSso {
  associationId?: string;
  officeId?: string;
  couponCode?: string;
  areaTitle?: string;
  entryFlow?: string;
  subscriptionProvisioned: boolean;
}

export interface UserTermsAcceptanceHistory {
  date: Date;
  ip?: string;
  version?: string;
  source: string;
}

export interface UserTermsAcceptance {
  acceptedAt?: Date;
  version?: string;
  history?: UserTermsAcceptanceHistory[];
}

export interface User {
  _id: Types.ObjectId;
  email: string;
  userName?: string; // legacy: username ?? userName
  password?: string; // legacy: password ?? password_hash
  firstName: string;
  lastName: string;
  fullName: string; // legacy: name ?? `${firstName} ${lastName}`
  displayName?: string;
  role: UserRole; // legacy: userType
  status: UserStatus;
  isAccepted: boolean;
  isEmailVerified: boolean; // legacy: isEmailVerified ?? email_verified
  emailVerifiedAt?: Date | null;
  emailVerifiedVia?: string; // legacy: settings.emailVerifiedVia
  digitalDelete: boolean;
  termsAccepted?: boolean; // legacy: acceptTerms ?? termsAcceptance.accepted
  contractAccepted?: boolean; // legacy: settings.contractAccepted
  ssoProvider?: string; // legacy: sso.provider
  ssoLoginId?: string; // legacy: sso.loginId ?? loginId
  landingSlug?: string; // legacy: settings.neoIframeLanding.landing.slug

  // Contact, Location & Branding
  phone?: string; // legacy: mobile ?? phoneNumber
  phoneCountryCode?: string; // legacy: countryCode
  officeNumber?: string; // legacy: officePhone
  officeCountryCode?: string; // legacy: officePhoneCountryCode
  officeAddress?: string; // legacy: settings.officeAddress (PM)
  whatsapp?: string; // legacy: whatsapp ?? whatsappNumber
  whatsappCountryCode?: string;
  contactEmail?: string;
  leadEmail?: string; // legacy: settings.leadEmail
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  zipCode?: string;
  companyName?: string;
  companyAddress?: string; // legacy: settings.companyAddress (Builder)
  companyPhone?: string; // legacy: settings.companyPhone (Builder)
  companyEmail?: string;
  companyWhatsApp?: string;
  website?: string;
  description?: string;
  biography?: string; // legacy: biography ?? bio
  avatarUrl?: string; // legacy: picture.original ?? picture ?? imageUrl ?? googlePicture
  logoUrl?: string; // legacy: logo.original ?? settings.companyLogoUrl
  bannerImageUrl?: string; // legacy: bannerImage
  gallery?: string[];
  preferredLanguage?: string;
  systemEmailLanguage?: string;
  spokenLanguage?: string[];
  viewerTimezone?: string;

  // Admin & Referral
  isSuperAdmin?: boolean;
  adminMenuAccess?: Map<string, AdminAccessLevel>;
  adminMenuAccessUpdatedAt?: Date;
  adminMenuAccessUpdatedBy?: string;
  adminPasswordUpdatedAt?: Date;
  adminPasswordUpdatedBy?: string;
  adminAccountActiveUpdatedAt?: Date;
  adminAccountActiveUpdatedBy?: string;
  adminAccountCreatedBy?: string;
  referredByAgent?: Types.ObjectId | null; // legacy: referredByAgentId
  referredByReferralCode?: string;

  // Builder / PM / NHC fields (optional flat fields, populated only for those roles)
  builder?: Types.ObjectId | null; // legacy: builderId
  owner?: Types.ObjectId | null; // legacy: ownerId
  projectManager?: Types.ObjectId | null; // legacy: settings.projectManagerId
  template?: Types.ObjectId | null; // legacy: templateId ?? builderTemplateId
  templateVisibleProjects?: Types.ObjectId[]; // legacy: settings.templateVisibleProjectIds
  createdBy?: string;
  referentPerson?: string;
  referentPhone?: string;
  maxProjectManagers?: number;
  maxNhcSeats?: number;
  activateBuilderBanner?: boolean; // legacy: activateClaimBanner
  monthlyReminderNextAt?: Date | null;
  jobTitle?: string;
  department?: string;
  isManagerBanned?: boolean;
  isUnlockPro?: boolean;
  isViewAll?: boolean;
  isDistrictManager?: boolean;
  isIframeForDM?: boolean;
  isEnableBuySubscription?: boolean;
  isNeoAdminViewAll?: boolean;

  // Agent / Broker / NHC / Buyer fields (optional flat fields)
  landingUniqueCode?: string;
  agentCodeWithNumber?: string; // legacy: agent_code_with_number
  templateName?: string;
  licenseNumber?: string;
  stateLicensed?: string;
  brokerName?: string;
  associationMember?: string;
  memberOf?: string;
  nrdsId?: string;
  mls?: string;
  mlsId?: string;
  orraMlsId?: string;
  ssoHomeState?: string; // legacy: settings.ssoHomeState
  group?: number; // legacy: broker roster group (4=BHHS, 5=Keyes, 6=IPRE, 10=EWM-BHHS, 12=CanvasRE, 13=WEICHERT)
  fiscalCode?: string;
  designations?: string[];
  certifications?: string[];
  socialLinks?: UserSocialLinks;
  embedMainColor?: string; // legacy: embedMainColor ?? settings.mainColor ?? neoIframeLanding.global.mainColor
  embedSecondaryColor?: string; // legacy: embedSecondaryColor ?? settings.secondaryColor ?? neoIframeLanding.global.secondaryColor
  iframeActive?: boolean;
  iframeCode?: string;
  landingPageUrl?: string;
  landingPageExpired?: boolean;
  source?: string;
  showAdvertising?: boolean;
  useOldIframe?: boolean; // legacy: useOldIframe ?? neoIframeLanding.iframe.useOldIframe
  iframeLandingConfig?: NeoIframeLandingSettings; // legacy: settings.neo_iframe_landing
  onboardingCompleted?: boolean;
  onboardingCompletedAt?: Date | null;
  dashboardTourSeenAt?: Date | null; // legacy: settings.dashboardTourSeenAt
  dashboardTourSeenVia?: string; // legacy: settings.dashboardTourSeenVia
  market?: string;
  complimentaryCode?: string;
  usageOptions?: string[];
  assignedArea?: string; // legacy: settings.assignedArea
  assignedAreas?: Types.ObjectId[]; // legacy: settings.assignedAreas / assignedAreaIds
  entitledStateNames?: string[];
  serviceAreaCounties?: Map<string, string[]>; // legacy: settings.agentProfile.service_area_counties
  subscriptionPlan?: string;
  brokeragePlan?: string;
  lastRedeemCode?: string;
  lastRedeemSource?: string;
  subscriptionPlanMirror?: SubscriptionPlanMirror;
  zohoBillingCustomerId?: string;
  zohoCrmContactId?: string;
  zohoCrmAccountId?: string;
  zohoCrmLeadId?: string;
  neoCrmLastSyncedAt?: Date | null; // legacy: settings.neoCrmLastSyncedAt
  wasPayingSubscriber?: boolean;
  acceptNewsletter?: boolean;
  marketingConsent?: boolean; // legacy: settings.marketingConsent
  emailNotifications?: boolean;
  buyerType?: string;
  purchaseTimeline?: string;
  budgetRange?: string;
  preferredPropertyType?: string;
  preferredBedrooms?: string;
  preferredLocations?: string[];
  referralSource?: string;
  savedProjects?: Types.ObjectId[]; // legacy: savedProjectIds
  savedListingIds?: string[];

  sso?: UserSso; // legacy: sso.* / flat ssoProvider, ssoLoginId, associationId, officeId, memberMlsId, group
  termsAcceptance?: UserTermsAcceptance; // legacy: termsAccepted, termsAcceptedAt, termsVersion
  contractAcceptance?: UserTermsAcceptance; // legacy: settings.contractAccepted, contractAcceptedAt, contractVersion
  lastLoginAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const UserSocialLinksSchema = new Schema<UserSocialLinks>(
  {
    facebook: { type: String },
    instagram: { type: String },
    linkedin: { type: String },
    twitter: { type: String },
    youtube: { type: String },
  },
  { _id: false },
);

const NeoIframeLandingSettingsSchema = new Schema<NeoIframeLandingSettings>(
  {
    defaultLanguage: { type: String },
    websiteLandingLanguage: { type: String },
    listingLanguage: { type: String },
    defaultAreaLabel: { type: String },
    defaultAreaSlug: { type: String },
    legalCopyrightName: { type: String },
    legalCopyrightYear: { type: String },
    legalTermsLinkLabel: { type: String },
    legalTermsPageHtml: { type: String },
    legalFooterDisclaimer: { type: String },
    bookingUrl: { type: String },
    websiteUrl: { type: String },
    template: { type: String },
    premiumLayoutId: { type: String },
    backgroundImageId: { type: String, default: null },
    hideCommunityAddress: { type: Boolean },
    builderLogoSize: { type: String },
    customDomain: { type: String },
    useShortUrl: { type: Boolean },
    showInventoryOptions: { type: Boolean },
    visitorRegistryAfterClicks: { type: Number },
    visitorRegistryAfterLandingViews: { type: Number },
  },
  { _id: false },
);

const SubscriptionPlanMirrorSchema = new Schema<SubscriptionPlanMirror>(
  {
    planId: { type: String },
    planName: { type: String },
    status: { type: String },
    billingPeriod: { type: String },
    periodEnd: { type: Date, default: null },
    autoRenewal: { type: Boolean },
    zohoSubscriptionId: { type: String },
    zohoCustomerId: { type: String },
    includedStates: { type: [String] },
    pendingIncludedStates: { type: [String] },
    stateAddons: { type: [String] },
    addonExtraStates: { type: Number },
    zohoAddonCodes: { type: [String] },
    zohoBillingOrgId: { type: String },
    zohoBillingOrgMode: { type: String },
    zohoLastBillingSyncAt: { type: Date, default: null },
    cancellationDate: { type: Date, default: null },
    cancellationReason: { type: String },
    cancellationDetail: { type: String },
  },
  { _id: false },
);

const UserSsoSchema = new Schema<UserSso>(
  {
    associationId: { type: String },
    officeId: { type: String },
    couponCode: { type: String },
    areaTitle: { type: String },
    entryFlow: { type: String },
    subscriptionProvisioned: { type: Boolean, default: false, required: true },
  },
  { _id: false },
);

const UserTermsAcceptanceHistorySchema = new Schema<UserTermsAcceptanceHistory>(
  {
    date: { type: Date, required: true },
    ip: { type: String },
    version: { type: String },
    source: { type: String, required: true },
  },
  { _id: false },
);

const UserTermsAcceptanceSchema = new Schema<UserTermsAcceptance>(
  {
    acceptedAt: { type: Date },
    version: { type: String },
    history: { type: [UserTermsAcceptanceHistorySchema], default: undefined },
  },
  { _id: false },
);

export const UserSchema = new Schema<User>(
  {
    email: { type: String, required: true, trim: true, lowercase: true },
    userName: { type: String, trim: true },
    password: { type: String },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    fullName: { type: String, required: true },
    displayName: { type: String },
    role: { type: String, enum: USER_ROLES, required: true },
    status: { type: String, enum: USER_STATUSES, default: 'Active', required: true },
    isAccepted: { type: Boolean, default: false, required: true },
    isEmailVerified: { type: Boolean, default: false, required: true },
    emailVerifiedAt: { type: Date, default: null },
    emailVerifiedVia: { type: String },
    digitalDelete: { type: Boolean, default: false, required: true },
    termsAccepted: { type: Boolean },
    contractAccepted: { type: Boolean },
    ssoProvider: { type: String },
    ssoLoginId: { type: String },
    landingSlug: { type: String },

    phone: { type: String },
    phoneCountryCode: { type: String },
    officeNumber: { type: String },
    officeCountryCode: { type: String },
    officeAddress: { type: String },
    whatsapp: { type: String },
    whatsappCountryCode: { type: String },
    contactEmail: { type: String, trim: true, lowercase: true },
    leadEmail: { type: String, trim: true, lowercase: true },
    address: { type: String },
    city: { type: String },
    state: { type: String },
    country: { type: String },
    zipCode: { type: String },
    companyName: { type: String },
    companyAddress: { type: String },
    companyPhone: { type: String },
    companyEmail: { type: String },
    companyWhatsApp: { type: String },
    website: { type: String },
    description: { type: String },
    biography: { type: String },
    avatarUrl: { type: String },
    logoUrl: { type: String },
    bannerImageUrl: { type: String },
    gallery: { type: [String] },
    preferredLanguage: { type: String },
    systemEmailLanguage: { type: String },
    spokenLanguage: { type: [String] },
    viewerTimezone: { type: String },

    isSuperAdmin: { type: Boolean },
    adminMenuAccess: { type: Map, of: { type: String, enum: ADMIN_ACCESS_LEVELS } },
    adminMenuAccessUpdatedAt: { type: Date },
    adminMenuAccessUpdatedBy: { type: String },
    adminPasswordUpdatedAt: { type: Date },
    adminPasswordUpdatedBy: { type: String },
    adminAccountActiveUpdatedAt: { type: Date },
    adminAccountActiveUpdatedBy: { type: String },
    adminAccountCreatedBy: { type: String },
    referredByAgent: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    referredByReferralCode: { type: String },

    builder: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    owner: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    projectManager: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    template: { type: Schema.Types.ObjectId, ref: 'BuilderTemplate', default: null },
    templateVisibleProjects: [{ type: Schema.Types.ObjectId, ref: 'NewProject' }],
    createdBy: { type: String },
    referentPerson: { type: String },
    referentPhone: { type: String },
    maxProjectManagers: { type: Number },
    maxNhcSeats: { type: Number },
    activateBuilderBanner: { type: Boolean },
    monthlyReminderNextAt: { type: Date, default: null },
    jobTitle: { type: String },
    department: { type: String },
    isManagerBanned: { type: Boolean },
    isUnlockPro: { type: Boolean },
    isViewAll: { type: Boolean },
    isDistrictManager: { type: Boolean },
    isIframeForDM: { type: Boolean },
    isEnableBuySubscription: { type: Boolean },
    isNeoAdminViewAll: { type: Boolean },

    landingUniqueCode: { type: String },
    agentCodeWithNumber: { type: String },
    templateName: { type: String },
    licenseNumber: { type: String },
    stateLicensed: { type: String },
    brokerName: { type: String },
    associationMember: { type: String },
    memberOf: { type: String },
    nrdsId: { type: String },
    mls: { type: String },
    mlsId: { type: String },
    orraMlsId: { type: String },
    ssoHomeState: { type: String },
    group: { type: Number },
    fiscalCode: { type: String },
    designations: { type: [String] },
    certifications: { type: [String] },
    socialLinks: { type: UserSocialLinksSchema },
    embedMainColor: { type: String },
    embedSecondaryColor: { type: String },
    iframeActive: { type: Boolean },
    iframeCode: { type: String },
    landingPageUrl: { type: String },
    landingPageExpired: { type: Boolean },
    source: { type: String },
    showAdvertising: { type: Boolean },
    useOldIframe: { type: Boolean },
    iframeLandingConfig: { type: NeoIframeLandingSettingsSchema },
    onboardingCompleted: { type: Boolean },
    onboardingCompletedAt: { type: Date, default: null },
    dashboardTourSeenAt: { type: Date, default: null },
    dashboardTourSeenVia: { type: String },
    market: { type: String },
    complimentaryCode: { type: String },
    usageOptions: { type: [String] },
    assignedArea: { type: String },
    assignedAreas: [{ type: Schema.Types.ObjectId, ref: 'Area' }],
    entitledStateNames: { type: [String] },
    serviceAreaCounties: { type: Map, of: [String] },
    subscriptionPlan: { type: String },
    brokeragePlan: { type: String },
    lastRedeemCode: { type: String },
    lastRedeemSource: { type: String },
    subscriptionPlanMirror: { type: SubscriptionPlanMirrorSchema },
    zohoBillingCustomerId: { type: String },
    zohoCrmContactId: { type: String },
    zohoCrmAccountId: { type: String },
    zohoCrmLeadId: { type: String },
    neoCrmLastSyncedAt: { type: Date, default: null },
    wasPayingSubscriber: { type: Boolean },
    acceptNewsletter: { type: Boolean },
    marketingConsent: { type: Boolean },
    emailNotifications: { type: Boolean },
    buyerType: { type: String },
    purchaseTimeline: { type: String },
    budgetRange: { type: String },
    preferredPropertyType: { type: String },
    preferredBedrooms: { type: String },
    preferredLocations: { type: [String] },
    referralSource: { type: String },
    savedProjects: [{ type: Schema.Types.ObjectId, ref: 'NewProject' }],
    savedListingIds: { type: [String] },

    sso: { type: UserSsoSchema },
    termsAcceptance: { type: UserTermsAcceptanceSchema },
    contractAcceptance: { type: UserTermsAcceptanceSchema },
    lastLoginAt: { type: Date, default: null },
  },
  { timestamps: true, collection: COLLECTION },
);

UserSchema.index(
  { email: 1 },
  {
    unique: true,
    partialFilterExpression: { digitalDelete: false, email: { $gt: '' } },
    name: 'uniq_active_email',
  },
);
UserSchema.index({ role: 1, digitalDelete: 1, createdAt: -1 }, { name: 'idx_role_created' });
UserSchema.index({ landingUniqueCode: 1 }, { sparse: true, name: 'idx_landing_code' });
UserSchema.index({ landingSlug: 1 }, { sparse: true, name: 'idx_landing_slug' });
UserSchema.index({ builder: 1 }, { sparse: true, name: 'idx_builder' });
UserSchema.index({ ssoProvider: 1, ssoLoginId: 1 }, { sparse: true, name: 'idx_sso_lookup' });

export const UserModel = (models.User as Model<User>) || model<User>('User', UserSchema);
