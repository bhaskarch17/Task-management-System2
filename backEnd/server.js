import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/authRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";

dotenv.config();

const app = express();


// ================= MIDDLEWARE =================

// Allow frontend connection
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());


// ================= ROUTES =================

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);


// ================= TEST ROUTE =================

app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});


// ================= DATABASE CONNECTION =================

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected ✅");

  } catch (error) {

    console.log(
      "MongoDB Connection Error ❌",
      error.message
    );

    process.exit(1);
  }
};


// ================= START SERVER =================

const PORT = process.env.PORT || 5000;

const startServer = async () => {

  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT} 🚀`);
  });
};

startServer();