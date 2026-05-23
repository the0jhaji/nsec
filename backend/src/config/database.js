import { MongoClient } from 'mongodb';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_ATLAS_URI || process.env.MONGODB_URI;

let dbConnection;

export async function connectDB() {
  if (dbConnection) {
    return dbConnection;
  }

  try {
    const client = new MongoClient(MONGODB_URI);
    await client.connect();
    dbConnection = client.db('elsevier_journals');
    console.log('✓ MongoDB connected successfully');
    return dbConnection;
  } catch (error) {
    console.error('✗ MongoDB connection failed:', error);
    throw error;
  }
}

export function getDB() {
  if (!dbConnection) {
    throw new Error('Database not connected');
  }
  return dbConnection;
}
