import mongoose from "mongoose";

const dbconnect = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (err) {
    console.error("Database connection failed:", err.message);
    if (process.env.NODE_ENV !== "test") process.exit(1);
    else throw err;
  }
};

export default dbconnect;
