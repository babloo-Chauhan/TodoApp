import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";


dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());



//  Connect DB 
connectDB();


app.use("/auth", authRoutes);
app.use("/tasks", taskRoutes);


app.listen(process.env.PORT || 5000, () =>
  console.log(" Server running on port", process.env.PORT || 5000)
);
