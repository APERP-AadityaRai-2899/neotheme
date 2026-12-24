import User from '../models/User';
import Config from '../config/config';
import { hashPassword } from '../helpers/common';

export const createDefaultSuperAdmin = async(): Promise<void> => {
  const adminEmail = Config.superAdmin.email || 'superadmin@yopmail.com';
  const adminPassword = Config.superAdmin.password || 'Admin@123456';
  const encryptedPassword = await hashPassword(adminPassword);
  const existing = await User.findOne({ $and: [{ userType: 2 }, { adminType: 1 }, { email: Config.superAdmin.email }] }); ;
  if (existing) {
    console.log('Super Admin already exists:', adminEmail);
    return;
  }
  const user = new User({
    email: adminEmail.toLowerCase(),
    userName: (Config.superAdmin.userName || 'superadmin').toLowerCase(),
    firstName: Config.superAdmin.firstName,
    lastName: Config.superAdmin.lastName,
    userType: 2,
    adminType: 1,
    password: encryptedPassword,
    isEmailVerified: true,
    loginDeviceType: 'web',
    registerDeviceType: 'web'
  });
  await user.save();
  console.log('Super Admin created successfully:', adminEmail);
};
