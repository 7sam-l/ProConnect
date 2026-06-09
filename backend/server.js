import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import postRoutes from "./routes/post.routes.js";
import userRoutes from "./routes/user.routes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(postRoutes);
app.use(userRoutes);
app.use(express.static("uploads"));

const start = async () => {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    console.error("Error: MONGO_URI environment variable is not defined in .env file.");
    process.exit(1);
  }

  const connectDB = await mongoose.connect(mongoUri);

  const port = process.env.PORT || 9090;
  app.listen(port, () => {
    console.log(`server is listening on port ${port}`);
  });
};

start();
