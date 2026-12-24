import mongoose from 'mongoose';
import Config from './config';

export const connectDB = async (): Promise<void> => {
  const mongoUri = Config.mongodb.url || 'mongodb://127.0.0.1:27017/neo_app';

  try {
    const conn = await mongoose.connect(mongoUri);
    console.log(`MongoDB Connected Succesfully: ${conn.connection.host}`);
  } catch (error) {
    console.error('MongoDB Connection Error:', error);
    process.exit(1);
  }
};
