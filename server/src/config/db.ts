import mongoose from "mongoose";

const connectDb = async (mongoUri: string) => {
  await mongoose.connect(mongoUri);
};

export { connectDb };
