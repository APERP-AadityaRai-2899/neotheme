import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'propertyfollowsubscriptions' as const;

export interface PropertyFollowSubscription {
  _id: Types.ObjectId;
  user?: Types.ObjectId | null;
  user_email: string;
  property_id: string;
  notify_price: boolean;
  notify_status: boolean;
  last_snapshot_price: number | null;
  last_snapshot_status: string | null;
  display_label: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export const PropertyFollowSubscriptionSchema = new Schema<PropertyFollowSubscription>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    user_email: { type: String, required: true, trim: true, lowercase: true },
    property_id: { type: String, required: true },
    notify_price: { type: Boolean, default: true, required: true },
    notify_status: { type: Boolean, default: true, required: true },
    last_snapshot_price: { type: Number, default: null },
    last_snapshot_status: { type: String, default: null },
    display_label: { type: String, default: null },
  },
  { timestamps: true, collection: COLLECTION },
);

PropertyFollowSubscriptionSchema.index(
  { user_email: 1, property_id: 1 },
  { unique: true, name: 'uniq_follow_email_prop' },
);
PropertyFollowSubscriptionSchema.index({ property_id: 1 }, { name: 'idx_follow_prop' });

export const PropertyFollowSubscriptionModel =
  (models.PropertyFollowSubscription as Model<PropertyFollowSubscription>) ||
  model<PropertyFollowSubscription>('PropertyFollowSubscription', PropertyFollowSubscriptionSchema);
