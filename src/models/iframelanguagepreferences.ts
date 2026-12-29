import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'iframelanguagepreferences' as const;

export interface IframeLanguagePreference {
  _id: Types.ObjectId;
  agent: Types.ObjectId;
  auto_detect: boolean;
  language: string;
  createdAt: Date;
  updatedAt: Date;
}

export const IframeLanguagePreferenceSchema = new Schema<IframeLanguagePreference>(
  {
    agent: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    auto_detect: { type: Boolean, default: false, required: true },
    language: { type: String, default: 'en', required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

IframeLanguagePreferenceSchema.index({ agent: 1 }, { unique: true, name: 'uniq_iflp_agent' });

export const IframeLanguagePreferenceModel =
  (models.IframeLanguagePreference as Model<IframeLanguagePreference>) ||
  model<IframeLanguagePreference>('IframeLanguagePreference', IframeLanguagePreferenceSchema);
