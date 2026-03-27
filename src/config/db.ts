import { MongoClient, Db } from 'mongodb';
import config from '.';

let db: Db;
let client: MongoClient;

const connectDB = async () => {
  if (db) return;

  try {
    if (!client) {
      client = new MongoClient(config.connection_string as string);
    }

    await client.connect();
    db = client.db(config.database_name as string);
    console.log('📡 MongoDB Connected');
  } catch (error) {
    console.error('❌ Connection Error:', error);
  }
};

// Export ager motoi thakbe, kintu amra ektu check add korbo
export const getDB = () => {
  if (!db) {
    console.warn('⚠️ Database call before connection! This causes the error.');
  }
  return db;
};

export default connectDB;
