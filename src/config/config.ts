const projectName = process.env.PROJECT_NAME;
const port = process.env.PORT;
const baseUrl = process.env.API_BASE_URL;
const adminUrl = process.env.ADMIN_BASE_URL;
const webBaseUrl = process.env.WEB_BASE_URL;
const googleApiKey = process.env.GOOGLE_MAPS_API_KEY;

const Config = {
  env: process.env.ENV,
  baseUrl: baseUrl,
  adminUrl: adminUrl,
  googleApiKey: googleApiKey,
  webBaseUrl: webBaseUrl,
  server: {
    host: process.env.HOST,
    port: port
  },
  product: {
    name: projectName
  },
  timeZone: process.env.TIMEZONE,
  key: {
    IV: process.env.IV_KEY,
    privateKey: process.env.PRIVATE_KEY,
    tokenExpiry: 1 * 30 * 1000 * 60 * 24 // 24 hours
  },
  mongodb: {
    url: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/neo_app'
  },
  MailSetting: {
    thanks: 'Thanks,',
    companyTeam: 'The TOC team',
    footer: `Copyright © ${new Date().getFullYear()} TOC. All rights reserved.`,
    supportEmail: process.env.MAIL_SETTING_SUPPORT_MAIL || 'info@italialuxury.it',
    logoUrl: process.env.LOGO_URL
  },
  Sendgrid: {
    apiKey: process.env.SENDGRID_API_KEY,
    from: process.env.SENDGRID_FROM,
    fromapp: process.env.SENDGRID_FROM_APP
  },
  SMTP: {
    user: process.env.SMTP_USER,
    password: process.env.SMTP_PASS
  },
  deaultSuperAdmin: {
    email: process.env.SUPER_ADMIN_EMAIL,
    password: process.env.SUPER_ADMIN_PASSWORD
  },
  s3: {
    AWS_ACCESS_KEY: process.env.AWS_ACCESS_KEY,
    AWS_SECRET_ACCESS_KEY: process.env.AWS_SECRET_ACCESS_KEY,
    prodBucketName: process.env.S3_BUCKET_NAME,
    prodResizedBucketName: process.env.S3_RESIZED_BUCKET_NAME,
    docsBucketName: process.env.AWS_DOCS_BUCKET_NAME,
    dbBackupName: process.env.AWS_DB_BACKUP_NAME,
    region: process.env.AWS_REGION,
    dbAccessPerm: process.env.AWS_DB_ACCESS_PERM
  },
  superAdmin: {
    userName: process.env.SUPER_ADMIN_USER_NAME,
    password: process.env.SUPER_ADMIN_PASSWORD,
    email: process.env.SUPER_ADMIN_EMAIL,
    firstName: process.env.SUPER_ADMIN_FIRST_NAME,
    lastName: process.env.SUPER_ADMIN_LAST_NAME
  },
  firebaseInfo: {
    firebaseDBURL: process.env.FIRE_BASE_DB_URL,
    serviceAccount: process.env.SERVICE_ACCOUNT
  }
};

export default Config;