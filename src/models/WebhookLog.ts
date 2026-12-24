/** *****************************************************************************
 * WebhookLog Model
 * (Stores inbound payment gateway webhooks from Authorize.net and third-party processors)
 ******************************************************************************/

import { Schema, model } from 'mongoose';

export interface IWebhookLog {
  eventType: string;
  webhookStatus: string;
  from: 'Authorize.net' | string;
  Type: 'User' | 'Builder' | string;
  webhookEventId: string;
  webhookEventType: string;
  transaction: string;
  externalTxnId: string;
  externalTransactionId: string;
  price: number;
  summary: string;
  data?: any;
  createdAt?: Date;
  updatedAt?: Date;
}

const WebhookLogSchema = new Schema<IWebhookLog>({
  eventType: { type: String, default: '', trim: true },
  webhookStatus: { type: String, default: '', trim: true },
  from: { type: String, default: 'Authorize.net', trim: true },
  Type: { type: String, default: 'User', trim: true },
  webhookEventId: { type: String, default: '', trim: true },
  webhookEventType: { type: String, default: '', trim: true },
  transaction: { type: String, default: '', trim: true },
  externalTxnId: { type: String, default: '', trim: true },
  externalTransactionId: { type: String, default: '', trim: true },
  price: { type: Number, default: 0 },
  summary: { type: String, default: '', trim: true },
  data: { type: Schema.Types.Mixed, default: null }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
WebhookLogSchema.index({ webhookEventId: 1 });
WebhookLogSchema.index({ externalTxnId: 1 });
WebhookLogSchema.index({ createdAt: -1 });

export default model<IWebhookLog>('WebhookLog', WebhookLogSchema);
