import mongoose from 'mongoose';
// read .env
import dotenv from 'dotenv';
dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ewaste';

// Add a custom type for the cached mongoose connection
type MongooseGlobal = { conn: typeof mongoose | null, promise: Promise<typeof mongoose> | null };

// Use type assertion to extend the global object
declare global {
  // eslint-disable-next-line no-var
  var mongoose: MongooseGlobal | undefined;
}

let cached = global.mongoose as MongooseGlobal | undefined;
if (!cached) {
  cached = { conn: null, promise: null };
  global.mongoose = cached;
}

export async function connectDB() {
  if (!cached) throw new Error('Mongoose cache is not initialized');
  if (cached.conn) return cached.conn;
  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI).then(m => m);
  }
  cached.conn = await cached.promise;
  return cached.conn;
}

const RequestSchema = new mongoose.Schema({
  userId: String,
  userName: String,
  phone: String,
  categories: [String],
  location: { lat: Number, lng: Number },
  address: String,
  status: { type: String, default: 'pending' },
  collectorId: String,
  eta: Date,
  createdAt: { type: Date, default: Date.now }
});

export const Request = mongoose.models.Request || mongoose.model('Request', RequestSchema);