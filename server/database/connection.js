import mongoose from 'mongoose';
import env from 'dotenv'
env.config();

export const connectToDatabase = async () => {
    try {
        const mongodburi = process.env.MONGO_URI;
        await mongoose.connect(mongodburi);
    } catch (error) {
        throw error;
    }
}
