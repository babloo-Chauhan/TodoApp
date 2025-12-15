import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      dbName: "todoapp", 
    });
    console.log("MongoDB Connected");
  } catch (error) {
    console.error("MongoDB connection error:");
    console.error(error.message);
    process.exit(1);
  }
};

export default connectDB;
