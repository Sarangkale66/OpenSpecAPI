import mongoose from "mongoose";
import env from "./env.js";

async function connectMongo() {
  try {
    await mongoose.connect(env.MONGO_URL);
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection failed:", err);
    process.exit(1);
  }
}

export default connectMongo;