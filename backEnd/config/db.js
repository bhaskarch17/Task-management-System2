import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/taskapp");
    console.log("MongoDB connected ✅");
  } catch (err) {
    console.log("DB error:", err);
  }
};

export default connectDB;