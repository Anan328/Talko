import mongoose from "mongoose";

const Connection = async () => {
  try {
    mongoose.connect(process.env.URL);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.log("Error connecting to MongoDB", error);
  }
};

export default Connection;
