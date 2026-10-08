import mongoose from "mongoose";
import dns from "dns";

// Fix Node.js SRV record lookup on Windows and restricted DNS networks for MongoDB Atlas
try {
  dns.setServers(["8.8.8.8", "1.1.1.1", "8.8.4.4"]);
} catch {
  // Ignore in environments where setting DNS servers is not permitted
}

const MONGODB_URI = process.env.MONGODB_URI as string;

if (!MONGODB_URI) {
  throw new Error(
    "MONGODB_URI is not defined. .env.local mein MONGODB_URI add karein.",
  );
}

/* =========================================================
   GLOBAL CACHE

   Next.js dev mode mein hot-reload ki wajah se ye file
   baar baar re-run hoti hai. Agar hum har baar naya
   mongoose.connect() call karein to "Can't call openUri()
   on an active connection" jaisi error aati hai.

   Isliye connection ko global object mein cache karte hain
   taake ek hi connection reuse ho.
========================================================= */

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

// eslint-disable-next-line no-var
declare global {
  // eslint-disable-next-line no-var
  var _mongooseCache: MongooseCache | undefined;
}

const cached: MongooseCache = global._mongooseCache ?? {
  conn: null,
  promise: null,
};

global._mongooseCache = cached;

export async function connectDB() {
  // Agar already connected hai, wahi connection return kar do
  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  // Ensure DNS is configured before connection attempts
  try {
    dns.setServers(["8.8.8.8", "1.1.1.1", "8.8.4.4"]);
  } catch {}

  // Agar connection process already chal rahi hai, usi promise ka wait karo
  if (!cached.promise) {
    cached.promise = mongoose
      .connect(MONGODB_URI, {
        bufferCommands: false,
        serverSelectionTimeoutMS: 10000,
        connectTimeoutMS: 10000,
      })
      .then((mongooseInstance) => {
        console.log("MongoDB connected!");
        return mongooseInstance;
      })
      .catch((error) => {
        // Promise reset karo taake agli request phir try kare
        cached.promise = null;
        console.error("MongoDB connection error:", error);
        throw error;
      });
  }

  cached.conn = await cached.promise;

  return cached.conn;
}