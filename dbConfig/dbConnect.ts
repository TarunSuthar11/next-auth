import mongoose from "mongoose";


export async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI!);

        const connection = mongoose.connection;

        connection.on('connected', () => {
            console.log("MongoDB Connected 👌🏻")
        })

        connection.on('error', (err) => {
            console.log("MongoDB connection Error", err);
            process.exit(1);
        })

    } catch (error) {
        console.log("Error while Connecting to MongoDB" + error);
        process.exit();
    }
};