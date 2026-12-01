import mongoose from "mongoose";

const connectDB = async ({ allowLocalFallback } = {}) => {
    const primaryUri = process.env.MONGO || process.env.MONGODB_URI;
    const localUri = "mongodb://127.0.0.1:27017/realestatehub";
    const canFallback =
        typeof allowLocalFallback === "boolean"
            ? allowLocalFallback
            : process.env.NODE_ENV !== "production";

    if (primaryUri) {
        try {
            const conn = await mongoose.connect(primaryUri, {
                serverSelectionTimeoutMS: 5000,
            });
            console.log(`Connected to MongoDB: ${conn.connection.host}`);
            return conn;
        } catch (error) {
            if (!canFallback) {
                console.error(`MongoDB connection failed: ${error.message}`);
                throw error;
            }
            console.warn(
                `Primary MongoDB connection failed (${error.message}). Falling back to local MongoDB...`
            );
        }
    }

    try {
        const localConn = await mongoose.connect(localUri);
        console.log(`Connected to local MongoDB: ${localConn.connection.host}`);
        return localConn;
    } catch (localError) {
        console.error("Local MongoDB connection error:", localError.message);
        throw localError;
    }
};

export default connectDB;
