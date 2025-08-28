// db/connectDB.js
import mongoose from "mongoose";

let isConnected = false;

export async function connectDB(uri = process.env.MONGODB_URI) {
  if (!uri) throw new Error("MONGODB_URI is missing. Set it in your .env");

  if (isConnected) {
    return mongoose.connection; // already connected
  }

  // recommended options
  const options = {
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 10000,
    socketTimeoutMS: 45000,
    autoIndex: true,
  };

  // simple retry with backoff
  const maxRetries = 5;
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      await mongoose.connect(uri, options);
      isConnected = true;
      console.log("✅ MongoDB connected:", mongoose.connection.name);
      // graceful shutdown
      process.on("SIGINT", async () => {
        await mongoose.connection.close();
        console.log("🔌 MongoDB connection closed. Exiting.");
        process.exit(0);
      });
      return mongoose.connection;
    } catch (err) {
      console.error(`❌ MongoDB connect failed (attempt ${attempt}/${maxRetries}):`, err.message);
      if (attempt === maxRetries) throw err;
      // exponential backoff
      await new Promise((r) => setTimeout(r, 500 * 2 ** (attempt - 1)));
    }
  }
}
