import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'webhook_events' as const;

export interface WebhookEvent {
  _id: Types.ObjectId;
  id: string;
  createdAt: Date;
  updatedAt: Date;
}

export const WebhookEventSchema = new Schema<WebhookEvent>(
  {
    id: { type: String, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

WebhookEventSchema.index({ id: 1 }, { name: 'idx_webhook_id' });
WebhookEventSchema.index({ createdAt: -1 }, { name: 'idx_webhook_created' });

export const WebhookEventModel =
  (models.WebhookEvent as Model<WebhookEvent>) ||
  model<WebhookEvent>('WebhookEvent', WebhookEventSchema);
