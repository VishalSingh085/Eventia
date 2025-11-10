
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const connectDB = async () => {
  try {
    const mongoUri =
      process.env.NODE_ENV === "test"
        ? process.env.MONGO_URI_TEST || "mongodb://127.0.0.1:27017/eventia_test"
        : process.env.MONGO_URI;

    await mongoose.connect(mongoUri);
    console.log(`✅ MongoDB connected successfully to: ${mongoUri}`);
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

export default connectDB;
