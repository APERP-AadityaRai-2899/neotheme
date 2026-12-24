/** *****************************************************************************
 * UserXml Model
 * (Manages XML feed access accounts and group credentials for external integrations)
 ******************************************************************************/

import { Schema, model, Types } from 'mongoose';

export interface IUserXml {
  user?: Types.ObjectId | null;
  group: number;
  date?: Date | null;
  email: string;
  userName: string;
  password?: string;
  xmlLink: string;
  digitalDelete: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const UserXmlSchema = new Schema<IUserXml>({
  user: { type: Schema.Types.ObjectId, ref: 'User', default: null },
  group: { type: Number, default: 0, enum: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14] }, // 0 => No group, 1=>OneStop RE, 2=>MLS Miami Realtors, 3=>MLS ORRA, 4=>BHHS, 5 = Keyes, 6 = IPRE, 7 = Platprops, 8 = Tampa Orra Stellar, 9 = Orlando Orra Stellar, 10 = 'EWM-BHHS, 12 = Canvas', 13 = 'Weichert', 14 = SmithAssociates
  date: { type: Date, default: null },
  email: { type: String, default: '', trim: true, lowercase: true },
  userName: { type: String, default: '', trim: true },
  password: { type: String, default: '', trim: true },
  xmlLink: { type: String, default: '', trim: true },
  digitalDelete: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
UserXmlSchema.index({ user: 1, group: 1 });
UserXmlSchema.index({ email: 1 });
UserXmlSchema.index({ digitalDelete: 1, createdAt: -1 });

export default model<IUserXml>('UserXml', UserXmlSchema);
