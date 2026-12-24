/** *****************************************************************************
 * UserFavorite Model
 * (Stores user bookmarked / favorited projects and developments)
 ******************************************************************************/

import { Schema, model, Types } from 'mongoose';

// --------------------------------------------------
// Main UserFavorite Interface (Plain Interface)
// --------------------------------------------------
export interface IUserFavorite {
  user: Types.ObjectId;
  project: Types.ObjectId;
  digitalDelete: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

// --------------------------------------------------
// Main UserFavorite Schema
// --------------------------------------------------
const UserFavoriteSchema = new Schema<IUserFavorite>({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  project: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
  digitalDelete: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
UserFavoriteSchema.index({ user: 1, project: 1, digitalDelete: 1 });
UserFavoriteSchema.index({ project: 1, digitalDelete: 1 });

export default model<IUserFavorite>('UserFavorite', UserFavoriteSchema);
