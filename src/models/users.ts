import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'users' as const;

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

export const USER_STATUSES = ['Active', 'Pending', 'Banned'] as const;
export type UserStatus = (typeof USER_STATUSES)[number];

export const ADMIN_ACCESS_LEVELS = ['Off', 'Read', 'Write'] as const;
export type AdminAccessLevel = (typeof ADMIN_ACCESS_LEVELS)[number];

export interface AgentSocialLinks {
  facebook?: string;
  instagram?: string;
  linkedin?: string;
  twitter?: string;
  youtube?: string;
  website?: string;
}

export interface AgentProfileStored {
  profile_image?: string | null;
  company_logo?: string | null;
  personal_info?: {
    title?: string;
    first_name?: string;
    last_name?: string;
  };
  language_settings?: {
    preferred_language?: string;
    system_email_language?: string;
    website_landing_language?: string;
    listing_language?: string;
  };
  company_location?: {
    company_name?: string;
    country?: string;
    state?: string;
    city?: string;
    address?: string;
    zip_code?: string;
  };
  professional_info?: {
    member_of_association?: string;
    nrds_id?: string;
    broker_name?: string;
    license_number?: string;
  };
  contact_info?: {
    office_phone_country?: string;
    office_phone_national?: string;
    mobile_phone_country?: string;
    mobile_phone_national?: string;
    whatsapp_country?: string;
    whatsapp_national?: string;
    contact_email?: string;
  };
  designations?: string[];
  certifications?: string[];
  spoken_languages?: string[];
  social_links?: AgentSocialLinks;
  biography?: string;
  service_area_counties?: Map<string, string[]>;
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
    useOldIframe?: boolean;
  };
  landing?: {
    slug?: string;
    template?: string;
    premiumLayoutId?: string;
    backgroundImageId?: string;
    bannerImageUrl?: string;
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

export interface User {
  _id: Types.ObjectId;
  email: string;
  emailLower: string;
  username?: string;
  passwordHash?: string;
  firstName: string;
  lastName: string;
  fullName: string;
  displayName?: string;
  role: UserRole;
  status: UserStatus;
  isAccepted: boolean;
  emailVerified: boolean;
  emailVerifiedAt?: Date | null;
  digitalDelete: boolean;

  phone?: string;
  phoneCountryCode?: string;
  officeNumber?: string;
  officeCountryCode?: string;
  whatsappNumber?: string;
  whatsappCountryCode?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  zipCode?: string;
  preferredLanguage?: string;
  systemEmailLanguage?: string;
  avatarUrl?: string;
  logoUrl?: string;
  bannerImageUrl?: string;

  isSuperAdmin?: boolean;
  adminMenuAccess?: Map<string, AdminAccessLevel>;
  adminMenuAccessUpdatedAt?: Date;
  adminMenuAccessUpdatedBy?: string;
  adminAccountCreatedBy?: string;

  referredByAgent?: Types.ObjectId | null;
  referredByReferralCode?: string;

  builderProfile?: {
    companyName?: string;
    companyEmail?: string;
    companyWhatsapp?: string;
    website?: string;
    companyLogoUrl?: string;
    activateClaimBanner: boolean;
    maxNhcSeats: number;
    template?: Types.ObjectId | null;
  };
  pmPermissions?: {
    createdByUser?: Types.ObjectId | null;
    isManagerBanned: boolean;
    isUnlockPro: boolean;
    isViewAll: boolean;
    isDistrictManager: boolean;
    isIframeForDM: boolean;
    isEnableBuySubscription: boolean;
    isNeoAdminViewAll: boolean;
    isAllowAdminLogin: boolean;
    jobTitle?: string;
    department?: string;
    bio?: string;
  };
  nhcProfile?: {
    builder?: Types.ObjectId | null;
    landingUniqueCode?: string;
    templateName?: string;
    embedMainColor?: string;
    embedSecondaryColor?: string;
  };
  agentProfile?: {
    agentCodeWithNumber?: string;
    landingUniqueCode?: string;
    companyName?: string;
    brokerName?: string;
    licenseNumber?: string;
    stateLicensed?: string;
    nrdsId?: string;
    mls?: string;
    associationMember?: string;
    memberOf?: string;
    designations: string[];
    certifications: string[];
    spokenLanguages: string[];
    biography?: string;
    socialLinks?: AgentSocialLinks;
    agentProfileStored?: AgentProfileStored;
    neoIframeLanding?: NeoIframeLandingSettings;
    subscriptionPlanMirror?: SubscriptionPlanMirror;
    zohoCrmContactId?: string;
    zohoBillingCustomerId?: string;
    wasPayingSubscriber: boolean;
    useOldIframe: boolean;
  };
  buyerProfile?: {
    buyerType?: string;
    purchaseTimeline?: string;
    budgetRange?: string;
    preferredPropertyType?: string;
    preferredBedrooms?: string;
    preferredLocations: string[];
    referralSource?: string;
    acceptNewsletter: boolean;
    emailNotifications: boolean;
    savedProjects: Types.ObjectId[];
    savedListingIds: string[];
  };
  sso?: {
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
  };
  termsAcceptance?: {
    accepted: boolean;
    acceptedAt?: Date;
    version?: string;
  };
  lastLoginAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const AgentSocialLinksSchema = new Schema<AgentSocialLinks>(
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

const AgentProfileStoredSchema = new Schema<AgentProfileStored>(
  {
    profile_image: { type: String, default: null },
    company_logo: { type: String, default: null },
    personal_info: {
      title: { type: String },
      first_name: { type: String },
      last_name: { type: String },
    },
    language_settings: {
      preferred_language: { type: String },
      system_email_language: { type: String },
      website_landing_language: { type: String },
      listing_language: { type: String },
    },
    company_location: {
      company_name: { type: String },
      country: { type: String },
      state: { type: String },
      city: { type: String },
      address: { type: String },
      zip_code: { type: String },
    },
    professional_info: {
      member_of_association: { type: String },
      nrds_id: { type: String },
      broker_name: { type: String },
      license_number: { type: String },
    },
    contact_info: {
      office_phone_country: { type: String },
      office_phone_national: { type: String },
      mobile_phone_country: { type: String },
      mobile_phone_national: { type: String },
      whatsapp_country: { type: String },
      whatsapp_national: { type: String },
      contact_email: { type: String },
    },
    designations: { type: [String] },
    certifications: { type: [String] },
    spoken_languages: { type: [String] },
    social_links: { type: AgentSocialLinksSchema },
    biography: { type: String },
    service_area_counties: { type: Map, of: [String] },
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
      useOldIframe: { type: Boolean },
    },
    landing: {
      slug: { type: String },
      template: { type: String },
      premiumLayoutId: { type: String },
      backgroundImageId: { type: String },
      bannerImageUrl: { type: String },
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

export const UserSchema = new Schema<User>(
  {
    email: { type: String, required: true, trim: true },
    emailLower: { type: String, required: true, trim: true, lowercase: true },
    username: { type: String, trim: true },
    passwordHash: { type: String },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    fullName: { type: String, required: true },
    displayName: { type: String },
    role: { type: String, enum: USER_ROLES, required: true },
    status: { type: String, enum: USER_STATUSES, default: 'Active', required: true },
    isAccepted: { type: Boolean, default: false, required: true },
    emailVerified: { type: Boolean, default: false, required: true },
    emailVerifiedAt: { type: Date, default: null },
    digitalDelete: { type: Boolean, default: false, required: true },

    phone: { type: String },
    phoneCountryCode: { type: String },
    officeNumber: { type: String },
    officeCountryCode: { type: String },
    whatsappNumber: { type: String },
    whatsappCountryCode: { type: String },
    address: { type: String },
    city: { type: String },
    state: { type: String },
    country: { type: String },
    zipCode: { type: String },
    preferredLanguage: { type: String },
    systemEmailLanguage: { type: String },
    avatarUrl: { type: String },
    logoUrl: { type: String },
    bannerImageUrl: { type: String },

    isSuperAdmin: { type: Boolean },
    adminMenuAccess: { type: Map, of: { type: String, enum: ADMIN_ACCESS_LEVELS } },
    adminMenuAccessUpdatedAt: { type: Date },
    adminMenuAccessUpdatedBy: { type: String },
    adminAccountCreatedBy: { type: String },

    referredByAgent: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    referredByReferralCode: { type: String },

    builderProfile: {
      companyName: { type: String },
      companyEmail: { type: String },
      companyWhatsapp: { type: String },
      website: { type: String },
      companyLogoUrl: { type: String },
      activateClaimBanner: { type: Boolean, default: false },
      maxNhcSeats: { type: Number, default: 0 },
      template: { type: Schema.Types.ObjectId, ref: 'BuilderTemplate', default: null },
    },
    pmPermissions: {
      createdByUser: { type: Schema.Types.ObjectId, ref: 'User', default: null },
      isManagerBanned: { type: Boolean, default: false },
      isUnlockPro: { type: Boolean, default: false },
      isViewAll: { type: Boolean, default: false },
      isDistrictManager: { type: Boolean, default: false },
      isIframeForDM: { type: Boolean, default: false },
      isEnableBuySubscription: { type: Boolean, default: false },
      isNeoAdminViewAll: { type: Boolean, default: false },
      isAllowAdminLogin: { type: Boolean, default: false },
      jobTitle: { type: String },
      department: { type: String },
      bio: { type: String },
    },
    nhcProfile: {
      builder: { type: Schema.Types.ObjectId, ref: 'User', default: null },
      landingUniqueCode: { type: String },
      templateName: { type: String },
      embedMainColor: { type: String },
      embedSecondaryColor: { type: String },
    },
    agentProfile: {
      agentCodeWithNumber: { type: String },
      landingUniqueCode: { type: String },
      companyName: { type: String },
      brokerName: { type: String },
      licenseNumber: { type: String },
      stateLicensed: { type: String },
      nrdsId: { type: String },
      mls: { type: String },
      associationMember: { type: String },
      memberOf: { type: String },
      designations: { type: [String], default: [] },
      certifications: { type: [String], default: [] },
      spokenLanguages: { type: [String], default: [] },
      biography: { type: String },
      socialLinks: { type: AgentSocialLinksSchema },
      agentProfileStored: { type: AgentProfileStoredSchema },
      neoIframeLanding: { type: NeoIframeLandingSettingsSchema },
      subscriptionPlanMirror: { type: SubscriptionPlanMirrorSchema },
      zohoCrmContactId: { type: String },
      zohoBillingCustomerId: { type: String },
      wasPayingSubscriber: { type: Boolean, default: false },
      useOldIframe: { type: Boolean, default: false },
    },
    buyerProfile: {
      buyerType: { type: String },
      purchaseTimeline: { type: String },
      budgetRange: { type: String },
      preferredPropertyType: { type: String },
      preferredBedrooms: { type: String },
      preferredLocations: { type: [String], default: [] },
      referralSource: { type: String },
      acceptNewsletter: { type: Boolean, default: false },
      emailNotifications: { type: Boolean, default: false },
      savedProjects: [{ type: Schema.Types.ObjectId, ref: 'NewProject' }],
      savedListingIds: { type: [String], default: [] },
    },
    sso: {
      provider: { type: String },
      loginId: { type: String },
      associationId: { type: String },
      officeId: { type: String },
      memberMlsId: { type: String },
      memberNationalAssociationId: { type: String },
      couponCode: { type: String },
      areaTitle: { type: String },
      entryFlow: { type: String },
      subscriptionProvisioned: { type: Boolean, default: false },
    },
    termsAcceptance: {
      accepted: { type: Boolean, default: false },
      acceptedAt: { type: Date },
      version: { type: String },
    },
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
UserSchema.index({ 'agentProfile.landingUniqueCode': 1 }, { sparse: true, name: 'idx_landing_code' });
UserSchema.index({ 'sso.provider': 1, 'sso.loginId': 1 }, { sparse: true, name: 'idx_sso_lookup' });
UserSchema.index({ 'nhcProfile.builder': 1 }, { sparse: true, name: 'idx_nhc_builder' });

export const UserModel = (models.User as Model<User>) || model<User>('User', UserSchema);
