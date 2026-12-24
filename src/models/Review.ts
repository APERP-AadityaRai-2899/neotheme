/** *****************************************************************************
 * Review Model
 * (Stores user & client reviews and star ratings for agents)
 ******************************************************************************/

import { Schema, model, Types } from 'mongoose';

// --------------------------------------------------
// Main Review Interface (Plain Interface)
// --------------------------------------------------
export interface IReview {
  user: Types.ObjectId;
  agent: Types.ObjectId;
  title?: string;
  review?: string;
  avgRating?: number | null;
  localKnowledge?: number | null;
  processExperties?: number | null;
  responsiveness?: number | null;
  negotiationSkills?: number | null;
  digitalDelete: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

// --------------------------------------------------
// Main Review Schema
// --------------------------------------------------
const ReviewSchema = new Schema<IReview>({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  agent: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, default: '', trim: true },
  review: { type: String, default: '', trim: true },
  avgRating: { type: Number, default: null, min: 1, max: 5 },
  localKnowledge: { type: Number, default: null, enum: [1, 2, 3, 4, 5] },
  processExperties: { type: Number, default: null, enum: [1, 2, 3, 4, 5] },
  responsiveness: { type: Number, default: null, enum: [1, 2, 3, 4, 5] },
  negotiationSkills: { type: Number, default: null, enum: [1, 2, 3, 4, 5] },
  digitalDelete: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
ReviewSchema.index({ agent: 1, avgRating: -1 });
ReviewSchema.index({ user: 1, agent: 1 });
ReviewSchema.index({ digitalDelete: 1, createdAt: -1 });

export default model<IReview>('Review', ReviewSchema);
