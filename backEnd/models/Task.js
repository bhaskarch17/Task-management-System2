import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    status: {
      type: String,
      enum: ["pending", "completed"],
      default: "pending",
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId, // ✅ FIXED (important)
      ref: "User", // 👈 links to User collection
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Task", taskSchema);