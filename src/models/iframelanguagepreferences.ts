import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'iframelanguagepreferences' as const;

export interface IframeLanguagePreference {
  _id: Types.ObjectId;
  agent: Types.ObjectId;
  auto_detect: boolean;
  language: string;
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const IframeLanguagePreferenceSchema = new Schema<IframeLanguagePreference>(
  {
    agent: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    auto_detect: { type: Boolean, default: false, required: true },
    language: { type: String, default: 'en', required: true },
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

IframeLanguagePreferenceSchema.index({ agent: 1 }, { unique: true, name: 'uniq_iflp_agent' });
IframeLanguagePreferenceSchema.index({ digitalDelete: 1 }, { name: 'idx_iflp_deleted' });

export const IframeLanguagePreferenceModel =
  (models.IframeLanguagePreference as Model<IframeLanguagePreference>) ||
  model<IframeLanguagePreference>('IframeLanguagePreference', IframeLanguagePreferenceSchema);
