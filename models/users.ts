import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'users' as const;

export const UserTypeSchema = z.enum([
  'super_admin',
  'admin',
  'project_manager',
  'builder',
  'nhc',
  'broker',
  'agent',
  'buyer',
]);

export const UserSchema = z.object({
  _id: ObjectIdSchema,
  email: z.string(),
  emailLower: z.string(),
  userName: z.string().optional(),
  passwordHash: z.string().optional(),
  firstName: z.string(),
  lastName: z.string(),
  fullName: z.string(),
  userType: UserTypeSchema,
  status: z.enum(['active', 'pending', 'banned']),
  isAccepted: z.boolean(),
  isEmailVerified: z.boolean(),
  emailVerifiedAt: z.date().nullable().optional(),
  isDeleted: z.boolean(),

  // Contact, Location & Branding
  phone: z.string().optional(),
  phoneCountryCode: z.string().optional(),
  officeNumber: z.string().optional(),
  officeCountryCode: z.string().optional(),
  whatsapp: z.string().optional(),
  whatsappCountryCode: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().optional(),
  zipCode: z.string().optional(),
  companyName: z.string().optional(),
  companyEmail: z.string().optional(),
  companyWhatsApp: z.string().optional(),
  website: z.string().optional(),
  description: z.string().optional(),
  biography: z.string().optional(),
  avatarUrl: z.string().optional(),
  logoUrl: z.string().optional(),
  bannerImageUrl: z.string().optional(),
  gallery: z.array(z.string()).optional(),
  preferredLanguage: z.string().optional(),
  systemEmailLanguage: z.string().optional(),
  spokenLanguage: z.array(z.string()).optional(),

  // Builder / PM / NHC fields (optional flat fields, populated only for those userTypes)
  builderId: ObjectIdSchema.nullable().optional(),
  ownerId: ObjectIdSchema.nullable().optional(),
  templateId: ObjectIdSchema.nullable().optional(),
  createdBy: z.string().optional(),
  referentPerson: z.string().optional(),
  referentPhone: z.string().optional(),
  maxProjectManagers: z.number().optional(),
  activateBuilderBanner: z.boolean().optional(),
  monthlyReminderNextAt: z.date().nullable().optional(),
  jobTitle: z.string().optional(),
  department: z.string().optional(),
  bio: z.string().optional(),
  isManagerBanned: z.boolean().optional(),
  isUnlockPro: z.boolean().optional(),
  isViewAll: z.boolean().optional(),
  isDistrictManager: z.boolean().optional(),
  isIframeForDM: z.boolean().optional(),
  isEnableBuySubscription: z.boolean().optional(),
  isNeoAdminViewAll: z.boolean().optional(),
  isAllowAdminLogin: z.boolean().optional(),

  // Agent / Broker / NHC / Buyer fields (optional flat fields)
  landingUniqueCode: z.string().optional(),
  agentCodeWithNumber: z.string().optional(),
  licenseNumber: z.string().optional(),
  stateLicensed: z.string().optional(),
  brokerName: z.string().optional(),
  associationMember: z.string().optional(),
  memberOf: z.string().optional(),
  nrdsId: z.string().optional(),
  mls: z.string().optional(),
  fiscalCode: z.string().optional(),
  designations: z.array(z.string()).optional(),
  certifications: z.array(z.string()).optional(),
  socialLinks: z
    .object({
      facebook: z.string().optional(),
      instagram: z.string().optional(),
      linkedin: z.string().optional(),
      twitter: z.string().optional(),
      youtube: z.string().optional(),
      website: z.string().optional(),
    })
    .optional(),
  embedMainColor: z.string().optional(),
  embedSecondaryColor: z.string().optional(),
  useOldIframe: z.boolean().optional(),
  iframeLandingConfig: z.record(z.string(), z.unknown()).optional(),
  subscriptionPlan: z.string().optional(),
  subscriptionPlanMirror: z.record(z.string(), z.unknown()).optional(),
  zohoBillingCustomerId: z.string().optional(),
  zohoCrmContactId: z.string().optional(),
  zohoCrmAccountId: z.string().optional(),
  zohoCrmLeadId: z.string().optional(),
  acceptNewsletter: z.boolean().optional(),
  emailNotifications: z.boolean().optional(),
  buyerType: z.string().optional(),
  purchaseTimeline: z.string().optional(),
  budgetRange: z.string().optional(),
  preferredPropertyType: z.string().optional(),
  preferredBedrooms: z.string().optional(),
  preferredLocations: z.array(z.string()).optional(),
  referralSource: z.string().optional(),
  savedProjectIds: z.array(ObjectIdSchema).optional(),
  savedListingIds: z.array(z.string()).optional(),

  sso: z
    .object({
      provider: z.string(),
      loginId: z.string().optional(),
      associationId: z.string().optional(),
      officeId: z.string().optional(),
      memberMlsId: z.string().optional(),
      memberNationalAssociationId: z.string().optional(),
      couponCode: z.string().optional(),
      areaTitle: z.string().optional(),
      entryFlow: z.string().optional(),
      subscriptionProvisioned: z.boolean(),
    })
    .optional(),
  termsAcceptance: z
    .object({
      accepted: z.boolean(),
      acceptedAt: z.date().optional(),
      version: z.string().optional(),
    })
    .optional(),
  lastLoginAt: z.date().nullable().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type UserDoc = z.infer<typeof UserSchema>;

export const USERS_INDEXES: ModelIndexDef[] = [
  {
    collection: COLLECTION,
    spec: { emailLower: 1 },
    options: { unique: true, partialFilterExpression: { isDeleted: false, emailLower: { $gt: '' } }, name: 'uniq_active_emailLower' },
  },
  { collection: COLLECTION, spec: { userType: 1, isDeleted: 1, createdAt: -1 }, options: { name: 'idx_userType_created' } },
  { collection: COLLECTION, spec: { landingUniqueCode: 1 }, options: { sparse: true, name: 'idx_landing_code' } },
  { collection: COLLECTION, spec: { builderId: 1 }, options: { sparse: true, name: 'idx_builder_id' } },
  { collection: COLLECTION, spec: { 'sso.provider': 1, 'sso.loginId': 1 }, options: { sparse: true, name: 'idx_sso_lookup' } },
];
