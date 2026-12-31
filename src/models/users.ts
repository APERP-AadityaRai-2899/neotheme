import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'users' as const;

// legacy: derived from adminType (1=Admin, 2=Builder, 3=Agent, 4=ProjectManager, 5=Nhc),
// userType (1=Buyer/Staff, 2=Builder/Admin/PM, 3=Agent/NHC, 5=PM), role_type ('agent'|'client'|'project_manager'),
// and isSuperAdmin ('SuperAdmin')
export const USER_ROLES = [
  'SuperAdmin',
  'Admin',
  'ProjectManager',
  'Builder',
  'Nhc',
  'Broker',
  'Agent',
  'Buyer',
] as const;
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
  website?: string;
}

export interface NeoIframeLandingSettings {
  global?: {
    defaultLanguage?: string;
    mainColor?: string;
    secondaryColor?: string;
    defaultAreaLabel?: string;
    defaultAreaSlug?: string;
    legalCopyrightName?: string;
    legalCopyrightYear?: string;
    legalTermsLinkLabel?: string;
    legalTermsPageHtml?: string;
    legalFooterDisclaimer?: string;
    bookingUrl?: string;
  };
  iframe?: {
    websiteUrl?: string;
    embedDomain?: string;
    useOldIframe?: boolean;
  };
  landing?: {
    slug?: string;
    template?: string;
    premiumLayoutId?: string;
    backgroundImageId?: string | null;
    bannerImageUrl?: string | null;
    hideCommunityAddress?: boolean;
    builderLogoSize?: string;
    customDomain?: string;
    useShortUrl?: boolean;
    showInventoryOptions?: boolean;
    visitorRegistryAfterClicks?: number;
    visitorRegistryAfterLandingViews?: number;
  };
}

export interface SubscriptionPlanMirror {
  planId?: string;
  planName?: string;
  status?: string;
  billingPeriod?: string;
  periodEnd?: Date | null;
  autoRenewal?: boolean;
  zohoSubscriptionId?: string;
  zohoCustomerId?: string;
  includedStates?: string[];
  stateAddons?: string[];
  addonExtraStates?: number;
}

export interface UserSso {
  provider: string;
  loginId?: string;
  associationId?: string;
  officeId?: string;
  memberMlsId?: string;
  memberNationalAssociationId?: string;
  couponCode?: string;
  areaTitle?: string;
  entryFlow?: string;
  subscriptionProvisioned: boolean;
}

export interface UserTermsAcceptance {
  accepted: boolean;
  acceptedAt?: Date;
  version?: string;
}

export interface User {
  _id: Types.ObjectId;
  email: string;
  emailLower: string; // legacy: email.trim().toLowerCase()
  userName?: string; // legacy: username ?? userName
  passwordHash?: string; // legacy: password ?? password_hash
  firstName: string;
  lastName: string;
  fullName: string; // legacy: name ?? `${firstName} ${lastName}`
  displayName?: string;
  role: UserRole; // legacy: userType
  status: UserStatus;
  isAccepted: boolean;
  isEmailVerified: boolean; // legacy: isEmailVerified ?? email_verified
  emailVerifiedAt?: Date | null;
  digitalDelete: boolean;

  // Contact, Location & Branding
  phone?: string; // legacy: mobile ?? phoneNumber
  phoneCountryCode?: string; // legacy: countryCode
  officeNumber?: string; // legacy: officePhone
  officeCountryCode?: string; // legacy: officePhoneCountryCode
  whatsapp?: string; // legacy: whatsapp ?? whatsappNumber
  whatsappCountryCode?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  zipCode?: string;
  companyName?: string;
  companyEmail?: string;
  companyWhatsApp?: string;
  website?: string;
  description?: string;
  biography?: string;
  avatarUrl?: string; // legacy: picture.original ?? picture ?? imageUrl ?? googlePicture
  logoUrl?: string; // legacy: logo.original ?? settings.companyLogoUrl
  bannerImageUrl?: string; // legacy: bannerImage
  gallery?: string[];
  preferredLanguage?: string;
  systemEmailLanguage?: string;
  spokenLanguage?: string[];

  // Admin & Referral
  isSuperAdmin?: boolean;
  adminMenuAccess?: Map<string, AdminAccessLevel>;
  adminMenuAccessUpdatedAt?: Date;
  adminMenuAccessUpdatedBy?: string;
  adminAccountCreatedBy?: string;
  referredByAgent?: Types.ObjectId | null; // legacy: referredByAgentId
  referredByReferralCode?: string;

  // Builder / PM / NHC fields (optional flat fields, populated only for those roles)
  builder?: Types.ObjectId | null; // legacy: builderId
  owner?: Types.ObjectId | null; // legacy: ownerId
  template?: Types.ObjectId | null; // legacy: templateId ?? builderTemplateId
  createdBy?: string;
  referentPerson?: string;
  referentPhone?: string;
  maxProjectManagers?: number;
  maxNhcSeats?: number;
  activateBuilderBanner?: boolean; // legacy: activateClaimBanner
  monthlyReminderNextAt?: Date | null;
  jobTitle?: string;
  department?: string;
  bio?: string;
  isManagerBanned?: boolean;
  isUnlockPro?: boolean;
  isViewAll?: boolean;
  isDistrictManager?: boolean;
  isIframeForDM?: boolean;
  isEnableBuySubscription?: boolean;
  isNeoAdminViewAll?: boolean;
  isAllowAdminLogin?: boolean;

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
  fiscalCode?: string;
  designations?: string[];
  certifications?: string[];
  socialLinks?: UserSocialLinks;
  embedMainColor?: string;
  embedSecondaryColor?: string;
  useOldIframe?: boolean;
  iframeLandingConfig?: NeoIframeLandingSettings; // legacy: settings.neo_iframe_landing
  subscriptionPlan?: string;
  subscriptionPlanMirror?: SubscriptionPlanMirror;
  zohoBillingCustomerId?: string;
  zohoCrmContactId?: string;
  zohoCrmAccountId?: string;
  zohoCrmLeadId?: string;
  wasPayingSubscriber?: boolean;
  acceptNewsletter?: boolean;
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
    website: { type: String },
  },
  { _id: false },
);

const NeoIframeLandingSettingsSchema = new Schema<NeoIframeLandingSettings>(
  {
    global: {
      defaultLanguage: { type: String },
      mainColor: { type: String },
      secondaryColor: { type: String },
      defaultAreaLabel: { type: String },
      defaultAreaSlug: { type: String },
      legalCopyrightName: { type: String },
      legalCopyrightYear: { type: String },
      legalTermsLinkLabel: { type: String },
      legalTermsPageHtml: { type: String },
      legalFooterDisclaimer: { type: String },
      bookingUrl: { type: String },
    },
    iframe: {
      websiteUrl: { type: String },
      embedDomain: { type: String },
      useOldIframe: { type: Boolean },
    },
    landing: {
      slug: { type: String },
      template: { type: String },
      premiumLayoutId: { type: String },
      backgroundImageId: { type: String, default: null },
      bannerImageUrl: { type: String, default: null },
      hideCommunityAddress: { type: Boolean },
      builderLogoSize: { type: String },
      customDomain: { type: String },
      useShortUrl: { type: Boolean },
      showInventoryOptions: { type: Boolean },
      visitorRegistryAfterClicks: { type: Number },
      visitorRegistryAfterLandingViews: { type: Number },
    },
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
    stateAddons: { type: [String] },
    addonExtraStates: { type: Number },
  },
  { _id: false },
);

const UserSsoSchema = new Schema<UserSso>(
  {
    provider: { type: String, required: true },
    loginId: { type: String },
    associationId: { type: String },
    officeId: { type: String },
    memberMlsId: { type: String },
    memberNationalAssociationId: { type: String },
    couponCode: { type: String },
    areaTitle: { type: String },
    entryFlow: { type: String },
    subscriptionProvisioned: { type: Boolean, default: false, required: true },
  },
  { _id: false },
);

const UserTermsAcceptanceSchema = new Schema<UserTermsAcceptance>(
  {
    accepted: { type: Boolean, default: false, required: true },
    acceptedAt: { type: Date },
    version: { type: String },
  },
  { _id: false },
);

export const UserSchema = new Schema<User>(
  {
    email: { type: String, required: true, trim: true },
    emailLower: { type: String, required: true, trim: true, lowercase: true },
    userName: { type: String, trim: true },
    passwordHash: { type: String },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    fullName: { type: String, required: true },
    displayName: { type: String },
    role: { type: String, enum: USER_ROLES, required: true },
    status: { type: String, enum: USER_STATUSES, default: 'Active', required: true },
    isAccepted: { type: Boolean, default: false, required: true },
    isEmailVerified: { type: Boolean, default: false, required: true },
    emailVerifiedAt: { type: Date, default: null },
    digitalDelete: { type: Boolean, default: false, required: true },

    phone: { type: String },
    phoneCountryCode: { type: String },
    officeNumber: { type: String },
    officeCountryCode: { type: String },
    whatsapp: { type: String },
    whatsappCountryCode: { type: String },
    address: { type: String },
    city: { type: String },
    state: { type: String },
    country: { type: String },
    zipCode: { type: String },
    companyName: { type: String },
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

    isSuperAdmin: { type: Boolean },
    adminMenuAccess: { type: Map, of: { type: String, enum: ADMIN_ACCESS_LEVELS } },
    adminMenuAccessUpdatedAt: { type: Date },
    adminMenuAccessUpdatedBy: { type: String },
    adminAccountCreatedBy: { type: String },
    referredByAgent: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    referredByReferralCode: { type: String },

    builder: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    owner: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    template: { type: Schema.Types.ObjectId, ref: 'BuilderTemplate', default: null },
    createdBy: { type: String },
    referentPerson: { type: String },
    referentPhone: { type: String },
    maxProjectManagers: { type: Number },
    maxNhcSeats: { type: Number },
    activateBuilderBanner: { type: Boolean },
    monthlyReminderNextAt: { type: Date, default: null },
    jobTitle: { type: String },
    department: { type: String },
    bio: { type: String },
    isManagerBanned: { type: Boolean },
    isUnlockPro: { type: Boolean },
    isViewAll: { type: Boolean },
    isDistrictManager: { type: Boolean },
    isIframeForDM: { type: Boolean },
    isEnableBuySubscription: { type: Boolean },
    isNeoAdminViewAll: { type: Boolean },
    isAllowAdminLogin: { type: Boolean },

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
    fiscalCode: { type: String },
    designations: { type: [String] },
    certifications: { type: [String] },
    socialLinks: { type: UserSocialLinksSchema },
    embedMainColor: { type: String },
    embedSecondaryColor: { type: String },
    useOldIframe: { type: Boolean },
    iframeLandingConfig: { type: NeoIframeLandingSettingsSchema },
    subscriptionPlan: { type: String },
    subscriptionPlanMirror: { type: SubscriptionPlanMirrorSchema },
    zohoBillingCustomerId: { type: String },
    zohoCrmContactId: { type: String },
    zohoCrmAccountId: { type: String },
    zohoCrmLeadId: { type: String },
    wasPayingSubscriber: { type: Boolean },
    acceptNewsletter: { type: Boolean },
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
    lastLoginAt: { type: Date, default: null },
  },
  { timestamps: true, collection: COLLECTION },
);

UserSchema.index(
  { emailLower: 1 },
  {
    unique: true,
    partialFilterExpression: { digitalDelete: false, emailLower: { $gt: '' } },
    name: 'uniq_active_emailLower',
  },
);
UserSchema.index({ role: 1, digitalDelete: 1, createdAt: -1 }, { name: 'idx_role_created' });
UserSchema.index({ landingUniqueCode: 1 }, { sparse: true, name: 'idx_landing_code' });
UserSchema.index({ builder: 1 }, { sparse: true, name: 'idx_builder' });
UserSchema.index({ 'sso.provider': 1, 'sso.loginId': 1 }, { sparse: true, name: 'idx_sso_lookup' });

export const UserModel = (models.User as Model<User>) || model<User>('User', UserSchema);
