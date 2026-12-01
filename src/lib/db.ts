import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI || '';

let isConnected = false;

export async function connectToDatabase() {
  if (isConnected) return;
  if (!MONGODB_URI) {
    // Graceful fallback to embedded in-memory/file store
    return;
  }

  try {
    const opts = {
      bufferCommands: false,
    };
    await mongoose.connect(MONGODB_URI, opts);
    isConnected = true;
    console.log('[Database] Connected to MongoDB');
  } catch (error) {
    console.warn('[Database] MongoDB connection error, falling back to local store:', error);
  }
}
