import mongoose from "mongoose";


export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_STR);
        console.log("GOOD");
    } catch (error) {
        console.log("NOT GOOD");
        process.exit(1);
    }
}