import mongoose from "mongoose";

const dbconnect = async () => {
    try{
        const conn = await mongoose.connect(process.env.DATABASE_URL, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        })

        console.log(`MongoDB connected: ${conn.connection.host}`);
    }catch(err){
        console.error("Database connection failed:", err.message);
        process.exit(1);
    }
}

export default dbconnect;