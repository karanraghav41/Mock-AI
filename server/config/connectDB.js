import mongoose from "mongoose";

const connectDB = async () => {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    throw new Error(
      "MongoDB is not configured. Add MONGO_URI to server/.env before starting the app.",
    );
  }

  try {
    await mongoose.connect(uri);
    console.log(`MongoDB connected: ${uri}`);
  } catch (error) {
    console.error("MongoDB connection failed:", error.message || error);
    throw error;
  }
};

export default connectDB;
