import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";

import contactRoutes from "./routes/contactRoutes.js";
import feedbackRoutes from "./routes/feedbackRoutes.js";

// Load environment varriables from .env file
dotenv.config();

// Express instance
const app = express();
const PORT = process.env.PORT || 3000;

// Cors
app.use(
  cors({
    origin: "*",
  }),
);

// Middleware
app.use(express.json());

// Config File for MongoDB connection
// mongoose
//   .connect(process.env.MONGODB_URI)
//   .then(() => {
//     console.log("mongoDB connected");
//   })
//   .catch((err) => {
//     console.log(err);
//   });

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection error", error.message);
    process.exit(1); // stop server if DB fails
  }
}
connectDB();
// Routes

app.use("/api/contact", contactRoutes);
app.use("/api/feedback", feedbackRoutes);

app.get("/", (req, res) => {
  res.send("HELLO");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
