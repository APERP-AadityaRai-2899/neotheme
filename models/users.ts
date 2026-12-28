import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'users' as const;

export const UserRoleSchema = z.enum([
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
  username: z.string().optional(),
  passwordHash: z.string().optional(),
  firstName: z.string(),
  lastName: z.string(),
  fullName: z.string(),
  displayName: z.string().optional(),
  role: UserRoleSchema,
  status: z.enum(['active', 'pending', 'banned']),
  isAccepted: z.boolean(),
  emailVerified: z.boolean(),
  emailVerifiedAt: z.date().nullable().optional(),
  isDeleted: z.boolean(),

  phone: z.string().optional(),
  phoneCountryCode: z.string().optional(),
  officeNumber: z.string().optional(),
  officeCountryCode: z.string().optional(),
  whatsappNumber: z.string().optional(),
  whatsappCountryCode: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().optional(),
  zipCode: z.string().optional(),
  preferredLanguage: z.string().optional(),
  systemEmailLanguage: z.string().optional(),
  avatarUrl: z.string().optional(),
  logoUrl: z.string().optional(),
  bannerImageUrl: z.string().optional(),

  builderProfile: z
    .object({
      companyName: z.string().optional(),
      companyEmail: z.string().optional(),
      companyWhatsapp: z.string().optional(),
      website: z.string().optional(),
      companyLogoUrl: z.string().optional(),
      activateClaimBanner: z.boolean(),
      maxNhcSeats: z.number(),
      templateId: ObjectIdSchema.nullable().optional(),
    })
    .optional(),
  pmPermissions: z
    .object({
      createdByUserId: ObjectIdSchema.nullable().optional(),
      isManagerBanned: z.boolean(),
      isUnlockPro: z.boolean(),
      isViewAll: z.boolean(),
      isDistrictManager: z.boolean(),
      isIframeForDM: z.boolean(),
      isEnableBuySubscription: z.boolean(),
      isNeoAdminViewAll: z.boolean(),
      isAllowAdminLogin: z.boolean(),
      jobTitle: z.string().optional(),
      department: z.string().optional(),
      bio: z.string().optional(),
    })
    .optional(),
  nhcProfile: z
    .object({
      builderId: ObjectIdSchema.nullable().optional(),
      landingUniqueCode: z.string().optional(),
      templateName: z.string().optional(),
      embedMainColor: z.string().optional(),
      embedSecondaryColor: z.string().optional(),
    })
    .optional(),
  agentProfile: z
    .object({
      agentCodeWithNumber: z.string().optional(),
      landingUniqueCode: z.string().optional(),
      companyName: z.string().optional(),
      brokerName: z.string().optional(),
      licenseNumber: z.string().optional(),
      stateLicensed: z.string().optional(),
      nrdsId: z.string().optional(),
      mls: z.string().optional(),
      associationMember: z.string().optional(),
      memberOf: z.string().optional(),
      designations: z.array(z.string()),
      certifications: z.array(z.string()),
      spokenLanguages: z.array(z.string()),
      biography: z.string().optional(),
      socialLinks: z.record(z.string(), z.string().optional()).optional(),
      agentProfileStored: z.record(z.string(), z.unknown()).optional(),
      neoIframeLanding: z.record(z.string(), z.unknown()).optional(),
      subscriptionPlanMirror: z.unknown().optional(),
      wasPayingSubscriber: z.boolean(),
      useOldIframe: z.boolean(),
    })
    .optional(),
  buyerProfile: z
    .object({
      buyerType: z.string().optional(),
      purchaseTimeline: z.string().optional(),
      budgetRange: z.string().optional(),
      preferredPropertyType: z.string().optional(),
      preferredBedrooms: z.string().optional(),
      preferredLocations: z.array(z.string()),
      referralSource: z.string().optional(),
      acceptNewsletter: z.boolean(),
      emailNotifications: z.boolean(),
      savedProjectIds: z.array(ObjectIdSchema),
      savedListingIds: z.array(z.string()),
    })
    .optional(),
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
  { collection: COLLECTION, spec: { role: 1, isDeleted: 1, createdAt: -1 }, options: { name: 'idx_role_created' } },
  { collection: COLLECTION, spec: { 'agentProfile.landingUniqueCode': 1 }, options: { sparse: true, name: 'idx_landing_code' } },
  { collection: COLLECTION, spec: { 'sso.provider': 1, 'sso.loginId': 1 }, options: { sparse: true, name: 'idx_sso_lookup' } },
  { collection: COLLECTION, spec: { 'nhcProfile.builderId': 1 }, options: { sparse: true, name: 'idx_nhc_builder' } },
];
