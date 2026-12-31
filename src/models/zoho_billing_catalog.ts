import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'zoho_billing_catalog' as const;

export interface ZohoBillingCatalogPlanRow {
  planCode: string;
  name: string;
  status: string;
  recurringPrice: number | null;
  intervalUnit: string | null;
}

export interface ZohoBillingCatalogAddonRow {
  addonCode: string;
  name: string;
  status: string;
  price: number | null;
  intervalUnit: string | null;
}

export interface ZohoBillingCatalog {
  _id: Types.ObjectId;
  key: string;
  orgId: string;
  orgName: string;
  billingMode: string;
  plans: ZohoBillingCatalogPlanRow[];
  addons: ZohoBillingCatalogAddonRow[];
  syncedAt: string;
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ZohoBillingCatalogPlanRowSchema = new Schema<ZohoBillingCatalogPlanRow>(
  {
    planCode: { type: String, required: true },
    name: { type: String, default: '' },
    status: { type: String, default: '' },
    recurringPrice: { type: Number, default: null },
    intervalUnit: { type: String, default: null },
  },
  { _id: false },
);

const ZohoBillingCatalogAddonRowSchema = new Schema<ZohoBillingCatalogAddonRow>(
  {
    addonCode: { type: String, required: true },
    name: { type: String, default: '' },
    status: { type: String, default: '' },
    price: { type: Number, default: null },
    intervalUnit: { type: String, default: null },
  },
  { _id: false },
);

export const ZohoBillingCatalogSchema = new Schema<ZohoBillingCatalog>(
  {
    key: { type: String, required: true, default: 'default' },
    orgId: { type: String, default: '' },
    orgName: { type: String, default: '' },
    billingMode: { type: String, default: '' },
    plans: { type: [ZohoBillingCatalogPlanRowSchema], default: [] },
    addons: { type: [ZohoBillingCatalogAddonRowSchema], default: [] },
    syncedAt: { type: String, required: true },
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

ZohoBillingCatalogSchema.index({ key: 1 }, { unique: true, name: 'uniq_zoho_catalog_key' });

export const ZohoBillingCatalogModel =
  (models.ZohoBillingCatalog as Model<ZohoBillingCatalog>) ||
  model<ZohoBillingCatalog>('ZohoBillingCatalog', ZohoBillingCatalogSchema);
