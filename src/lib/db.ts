import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI || '';

let isConnected = false;

const AppStateSchema = new mongoose.Schema(
  {
    _id: { type: String, required: true },
    payload: { type: mongoose.Schema.Types.Mixed, required: true },
    updatedAt: { type: Date, default: Date.now },
  },
  { collection: 'newsfront_state' }
);

const AppStateModel =
  mongoose.models.AppState || mongoose.model('AppState', AppStateSchema);

export async function connectToDatabase(): Promise<boolean> {
  if (isConnected && mongoose.connection.readyState === 1) return true;
  if (!MONGODB_URI) {
    // Graceful fallback to embedded file store when MONGODB_URI is unset
    return false;
  }

  try {
    await mongoose.connect(MONGODB_URI, {
      bufferCommands: false,
      serverSelectionTimeoutMS: 5000,
    });
    isConnected = true;
    console.log('[Database] Connected to MongoDB');
    return true;
  } catch (error) {
    console.warn('[Database] MongoDB connection error, falling back to local store:', error);
    return false;
  }
}

export async function loadStateFromMongo<T>(): Promise<T | null> {
  const connected = await connectToDatabase();
  if (!connected) return null;

  try {
    const doc = await AppStateModel.findById('primary').lean<{ payload?: T }>();
    return doc?.payload ?? null;
  } catch (error) {
    console.warn('[Database] Failed to read state from MongoDB:', error);
    return null;
  }
}

export async function saveStateToMongo<T>(payload: T): Promise<void> {
  const connected = await connectToDatabase();
  if (!connected) return;

  try {
    await AppStateModel.findByIdAndUpdate(
      'primary',
      { payload, updatedAt: new Date() },
      { upsert: true }
    );
  } catch (error) {
    console.warn('[Database] Failed to persist state to MongoDB:', error);
  }
}
