import mongoose from "mongoose";

export const ConnectDb = async () => {
  try {
    const connection = await mongoose
      .connect(process.env.DATABASE)
      .then(() => console.log("connected database"));
  } catch (error) {
    console.log(error.message);
    process.exit(1);
  }
};
