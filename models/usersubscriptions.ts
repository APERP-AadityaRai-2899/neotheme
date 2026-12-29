import { z } from 'zod';
import { ObjectIdSchema, type ModelIndexDef } from './common';

export const COLLECTION = 'usersubscriptions' as const;

export const UserSubscriptionSchema = z.object({
  _id: ObjectIdSchema,
  user: ObjectIdSchema,
  tier: z.string().optional(),
  agentType: z.string().optional(),
  zohoSubscriptionId: z.string().optional(),
  subscription: z.union([ObjectIdSchema, z.string()]).nullable().optional(),
  transaction: z.union([ObjectIdSchema, z.string()]).nullable().optional(),
  status: z.unknown(),
  subscriptionStatus: z.unknown(),
  price: z.number(),
  finalPrice: z.number(),
  currency: z.string(),
  currencySymbol: z.string(),
  months: z.number(),
  remainingDays: z.number().optional(),
  startDate: z.date().optional(),
  endDate: z.date().optional(),
  expiryDate: z.date().optional(),
  nextPaymentDate: z.date().optional(),
  nextPaymentAmount: z.number().optional(),
  lastRenewalDate: z.date().optional(),
  lastRenewalMode: z.string().optional(),
  isCancelSubscriptionByUser: z.boolean(),
  isCancelSubscriptionByServer: z.boolean(),
  cancelSubscriptionByUserDate: z.date().optional(),
  area: ObjectIdSchema.nullable().optional(),
  areaTitle: z.string().optional(),
  domain: z.string().optional(),
  lang: z.string().optional(),
  mainColor: z.string().optional(),
  secondaryColor: z.string().optional(),
  showAdvertising: z.boolean(),
  iFrameCode: z.string().optional(),
  landingPage: z.string().optional(),
  landingUniqueCode: z.string().optional(),
  useOldIframe: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type UserSubscriptionDoc = z.infer<typeof UserSubscriptionSchema>;

export const USERSUBSCRIPTIONS_INDEXES: ModelIndexDef[] = [
  { collection: COLLECTION, spec: { user: 1, status: 1, endDate: -1 }, options: { name: 'idx_usersub_user' } },
  { collection: COLLECTION, spec: { zohoSubscriptionId: 1 }, options: { sparse: true, name: 'idx_usersub_zoho' } },
  { collection: COLLECTION, spec: { subscription: 1 }, options: { sparse: true, name: 'idx_usersub_subid' } },
];
