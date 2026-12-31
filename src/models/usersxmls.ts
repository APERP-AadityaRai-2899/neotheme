import { Schema, model, models, type Model, type Types } from 'mongoose';

export const COLLECTION = 'usersxmls' as const;

export interface UsersXml {
  _id: Types.ObjectId;
  user?: Types.ObjectId;
  group?: number;
  email: string;
  userName?: string;
  password?: string;
  xmlLink?: string;
  date?: Date;
  digitalDelete: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const UsersXmlSchema = new Schema<UsersXml>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User' },
    group: { type: Number }, // legacy: 4=BHHS, 5=Keyes, 6=IPRE, 10=EWM-BHHS, 12=CanvasRE, 13=WEICHERT
    email: { type: String, required: true, trim: true, lowercase: true },
    userName: { type: String },
    password: { type: String, select: false },
    xmlLink: { type: String },
    date: { type: Date },
    digitalDelete: { type: Boolean, default: false, required: true },
  },
  { timestamps: true, collection: COLLECTION },
);

UsersXmlSchema.index({ createdAt: -1 }, { name: 'idx_uxml_created' });
UsersXmlSchema.index({ user: 1 }, { name: 'idx_uxml_user' });
UsersXmlSchema.index({ email: 1 }, { name: 'idx_uxml_email' });

export const UsersXmlModel = (models.UsersXml as Model<UsersXml>) || model<UsersXml>('UsersXml', UsersXmlSchema);
