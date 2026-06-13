import mongoose from "mongoose";

export async function connectDatabase() {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    console.log("MongoDB disabled: MONGO_URI is not set. Demo data will run in memory.");
    return false;
  }

  try {
    await mongoose.connect(uri);
    console.log("MongoDB connected");
    return true;
  } catch (error) {
    console.log("MongoDB connection failed. Demo data will run in memory.");
    console.log(error.message);
    return false;
  }
}
