/** *****************************************************************************
 * User Model
 ******************************************************************************/

import { Schema, model, Types } from 'mongoose';

// --------------------------------------------------
// Subdocument Interfaces
// --------------------------------------------------
export interface IPicture {
  small?: string;
  original?: string;
}

export interface IUserImage {
  original: string;
  large: string;
  isDefault: boolean;
}

export interface IAboutMe {
  title?: string;
  specialities?: string;
  description?: string;
}

export interface ISocket {
  socketId: string;
  key: string;
  language: string;
}

// --------------------------------------------------
// Main User Interface
// --------------------------------------------------
export interface IUser {
  userName: string;
  firstName: string;
  lastName: string;
  fullName: string;
  gender: string;
  email: string;
  password: string;
  passwordOld?: string;
  mobile: string;
  mobilePrefix: string;
  dob: Date | null;
  address: string;
  lat: number;
  lng: number;
  zipCode: string;
  city: string;
  currency: 'INR' | 'EUR';
  picture?: IPicture | null;
  logo?: IPicture | null;
  images: IUserImage[];
  description: string;
  aboutMe?: IAboutMe | null;
  vatNumber: string;
  fiscalCode: string;
  isEmailVerified: boolean;
  emailVerifyToken: string;
  builderTemplate?: Types.ObjectId | null;
  owner: string;
  subOwner: string;
  userType: number; // 1=>Normal User, 2=>Admin user, 3=>Agent
  adminType: number | null; // 1=>Admin 2=>Builder, 3=>Agent, 4=>Project Manager, 5=>Lennar Agent
  group: number; // 0=>No group, 1=>OneStop RE, 2=>MLS Miami Realtors, 3=>MLS ORRA, ...
  pushNotification: number; // 0, 1
  loginIp: string;
  registerIp: string;
  loginDeviceId: string;
  loginDeviceToken: string;
  loginDeviceType: 'web' | 'android' | 'iphone';
  registerDeviceId: string;
  registerDeviceToken: string;
  registerDeviceType: 'web' | 'android' | 'iphone';
  activePicture: 'N' | 'F' | 'G';
  phoneCountryCode: string;
  officeCountryCode: string;
  whatsappCountryCode: string;
  phoneCountryName: string;
  officeCountryName: string;
  phoneNumber: string;
  whatsappNumber: string;
  officeNumber: string;
  companyName: string;
  preferredLanguage: string;
  lennarIframeLanguage: string;
  country: string;
  state: string;
  brokerName: string;
  licenseNumber: string;
  associationMember: string;
  acceptTerms: boolean;
  fbId: string;
  googleId: string;
  googlePicture: string;
  fbPicture: string;
  socialType: 'N' | 'F' | 'G';
  website: string;
  companyEmail: string;
  referentPerson: string;
  referentMobile: string;
  companyWhatsapp: string;
  memberOf: string;
  nrdsId: string;
  sub: string;
  loginId: string;
  iss: string;
  officeId: string;
  DMGID: string;
  aud: string;
  mls: string;
  associationId: string;
  showBuilderBanner: boolean;
  builderNewsletter: boolean;
  signupMode: number; // 1, 2
  manager: number;
  isManagerBanned: boolean;
  isUnlockPro: boolean;
  digitalDelete: boolean;
  isAccepted: boolean;
  isChangedPassword: boolean;
  acceptNewsletter: boolean;
  isViewAll: boolean;
  isDistrictManager: boolean;
  isIframeForDM: boolean;
  isEnableBuySubscription: boolean;
  isAllowAdminLogin: boolean;
  sockets: ISocket[];
  installationPageUrl: string;
  orraMemberMlsId: string;
  orraMemberNationalAssociationId: string;
  orraMlsId: string;
  orraOfficeId: string;
  orraAssociationId: string;
  orraBrokerName: string;
  orraCompanyName: string;
  orraMemberLoginId: string;
  orraPicture: string;
  orraSub: string;
  orraIss: string;
  orraAud: string;
  orraIat: string;
  orraExp: string;
  orraMemberOf: string;
  fblink: string;
  iglink: string;
  linkedinlink: string;
  twitterlink: string;
  youtubelink: string;
  spokenLanguage: string[];
  biography: string;
  certifications: string[];
  designations: string[];
  projectFollow: string[];
  contactEmail: string;
  landingUniqueCode: string;
  maimiFirstTimeLogin: boolean;
  orraFirstTimeLogin: boolean;
  hasLoggedInAsMiami: boolean;
  hasLoggedInAsO: boolean;
  hasLoggedInAsU: boolean;
  isRALSC: boolean;
  bannerImage: string;
  createdAt?: Date;
  updatedAt?: Date;
}

// --------------------------------------------------
// Subdocument Schemas
// --------------------------------------------------
const PictureSchema = new Schema<IPicture>({
  small: { type: String, default: '' },
  original: { type: String, default: '' }
}, { _id: false });

const ImageSchema = new Schema<IUserImage>({
  original: { type: String, default: '' },
  large: { type: String, default: '' },
  isDefault: { type: Boolean, default: false }
}, { _id: false });

const AboutMeSchema = new Schema<IAboutMe>({
  title: { type: String, default: '' },
  specialities: { type: String, default: '' },
  description: { type: String, default: '' }
}, { _id: false });

const SocketSchema = new Schema<ISocket>({
  socketId: { type: String, default: '' },
  key: { type: String, default: '' },
  language: { type: String, default: 'en' }
}, { _id: false });

// --------------------------------------------------
// Main User Schema
// --------------------------------------------------
const UserSchema = new Schema<IUser>({
  userName: { type: String, required: true, trim: true },
  firstName: { type: String, default: '', trim: true },
  lastName: { type: String, default: '', trim: true },
  fullName: { type: String, default: '', trim: true },
  gender: { type: String, default: '', trim: true },
  email: { type: String, default: '', trim: true },
  password: { type: String, required: true, trim: true },
  passwordOld: { type: String, trim: true },
  mobile: { type: String, default: '', trim: true },
  mobilePrefix: { type: String, default: '', trim: true },
  dob: { type: Date, default: null },
  address: { type: String, default: '', trim: true },
  lat: { type: Number, default: 0 },
  lng: { type: Number, default: 0 },
  zipCode: { type: String, default: '', trim: true },
  city: { type: String, default: '', trim: true },
  currency: { type: String, enum: ['INR', 'EUR'], default: 'EUR' },
  picture: { type: PictureSchema },
  logo: { type: PictureSchema },
  images: { type: [ImageSchema], default: [] },
  description: { type: String, default: '' },
  aboutMe: { type: AboutMeSchema },
  vatNumber: { type: String, default: '', trim: true },
  fiscalCode: { type: String, default: '', trim: true },
  isEmailVerified: { type: Boolean, default: false },
  emailVerifyToken: { type: String, default: '', trim: true },
  builderTemplate: { type: Schema.Types.ObjectId, ref: 'BuilderTemplate', default: null },
  owner: { type: String, default: '' },
  subOwner: { type: String, default: '' },
  userType: { type: Number, default: 1, enum: [1, 2, 3] }, // 1=>Normal User, 2=>Admin user, 3=>Agent
  adminType: { type: Number, default: null, enum: [1, 2, 3, 4, 5, null] }, // 1=>Admin 2=>Builder, 3=>Agent, 4=>Project Manager, 5=>Lennar Agent
  group: { type: Number, default: 0, enum: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14] }, // 0 => No group, 1=>OneStop RE, 2=>MLS Miami Realtors, 3=>MLS ORRA, 4=>BHHS, 5 = Keyes, 6 = IPRE, 7 = Platprops, 8 = Tampa Orra Stellar, 9 = Orlando Orra Stellar, 10 = 'EWM-BHHS', 11 = RALSC STELLAR, 12 = Canvas , 13 = Weichert, 14 = SmithAssociates
  pushNotification: { type: Number, default: 0, enum: [0, 1] },
  loginIp: { type: String, default: '' },
  registerIp: { type: String, default: '' },
  loginDeviceId: { type: String, default: '', trim: true },
  loginDeviceToken: { type: String, default: '', trim: true },
  loginDeviceType: { type: String, default: 'web', enum: ['web', 'android', 'iphone'] },
  registerDeviceId: { type: String, default: '', trim: true },
  registerDeviceToken: { type: String, default: '', trim: true },
  registerDeviceType: { type: String, default: 'web', enum: ['web', 'android', 'iphone'] },
  activePicture: { type: String, default: 'N', enum: ['N', 'F', 'G'] },
  phoneCountryCode: { type: String, default: '' },
  officeCountryCode: { type: String, default: '' },
  whatsappCountryCode: { type: String, default: '' },
  phoneCountryName: { type: String, default: '' },
  officeCountryName: { type: String, default: '' },
  phoneNumber: { type: String, default: '', trim: true },
  whatsappNumber: { type: String, default: '', trim: true },
  officeNumber: { type: String, default: '', trim: true },
  companyName: { type: String, default: '', trim: true },
  preferredLanguage: { type: String, default: 'en' },
  lennarIframeLanguage: { type: String, default: 'en' },
  country: { type: String, default: '', trim: true },
  state: { type: String, default: '', trim: true },
  brokerName: { type: String, default: '', trim: true },
  licenseNumber: { type: String, default: '', trim: true },
  associationMember: { type: String, default: '', trim: true },
  acceptTerms: { type: Boolean, default: false },
  fbId: { type: String, default: '', trim: true },
  googleId: { type: String, default: '', trim: true },
  googlePicture: { type: String, default: '', trim: true },
  fbPicture: { type: String, default: '', trim: true },
  socialType: { type: String, default: 'N', enum: ['N', 'F', 'G'] },
  website: { type: String, default: '' },
  companyEmail: { type: String, default: '', trim: true },
  referentPerson: { type: String, default: '' },
  referentMobile: { type: String, default: '', trim: true },
  companyWhatsapp: { type: String, default: '' },
  memberOf: { type: String, default: '' },
  nrdsId: { type: String, default: '' },
  sub: { type: String, default: '' },
  loginId: { type: String, default: '' },
  iss: { type: String, default: '' },
  officeId: { type: String, default: '' },
  DMGID: { type: String, default: '' },
  aud: { type: String, default: '' },
  mls: { type: String, default: '' },
  associationId: { type: String, default: '' },
  showBuilderBanner: { type: Boolean, default: true },
  builderNewsletter: { type: Boolean, default: false },
  signupMode: { type: Number, default: 1, enum: [1, 2] },
  manager: { type: Number, default: 0 },
  isManagerBanned: { type: Boolean, default: false },
  isUnlockPro: { type: Boolean, default: false },
  digitalDelete: { type: Boolean, default: false },
  isAccepted: { type: Boolean, default: false },
  isChangedPassword: { type: Boolean, default: false },
  acceptNewsletter: { type: Boolean, default: false },
  isViewAll: { type: Boolean, default: false },
  isDistrictManager: { type: Boolean, default: false },
  isIframeForDM: { type: Boolean, default: false },
  isEnableBuySubscription: { type: Boolean, default: false },
  isAllowAdminLogin: { type: Boolean, default: false },
  sockets: { type: [SocketSchema], default: [] },
  installationPageUrl: { type: String, default: '' },
  orraMemberMlsId: { type: String, default: '' },
  orraMemberNationalAssociationId: { type: String, default: '' },
  orraMlsId: { type: String, default: '' },
  orraOfficeId: { type: String, default: '' },
  orraAssociationId: { type: String, default: '' },
  orraBrokerName: { type: String, default: '' },
  orraCompanyName: { type: String, default: '' },
  orraMemberLoginId: { type: String, default: '' },
  orraPicture: { type: String, default: '' },
  orraSub: { type: String, default: '' },
  orraIss: { type: String, default: '' },
  orraAud: { type: String, default: '' },
  orraIat: { type: String, default: '' },
  orraExp: { type: String, default: '' },
  orraMemberOf: { type: String, default: '' },
  fblink: { type: String, default: '' },
  iglink: { type: String, default: '' },
  linkedinlink: { type: String, default: '' },
  twitterlink: { type: String, default: '' },
  youtubelink: { type: String, default: '' },
  spokenLanguage: { type: [String], default: [] },
  biography: { type: String, default: '' },
  certifications: { type: [String], default: [] },
  designations: { type: [String], default: [] },
  projectFollow: { type: [String], default: [] },
  contactEmail: { type: String, default: '', trim: true },
  landingUniqueCode: { type: String, default: '' },
  maimiFirstTimeLogin: { type: Boolean, default: false },
  orraFirstTimeLogin: { type: Boolean, default: false },
  hasLoggedInAsMiami: { type: Boolean, default: false },
  hasLoggedInAsO: { type: Boolean, default: false },
  hasLoggedInAsU: { type: Boolean, default: false },
  isRALSC: { type: Boolean, default: false },
  bannerImage: { type: String, default: '' }
}, {
  timestamps: true,
  versionKey: false
});

// --------------------------------------------------
// Database Indexes
// --------------------------------------------------
UserSchema.index({ email: 1 });
UserSchema.index({ userName: 1 });
UserSchema.index({ userType: 1, adminType: 1 });
UserSchema.index({ landingUniqueCode: 1 });
UserSchema.index({ builderTemplate: 1 });

export default model<IUser>('User', UserSchema);
