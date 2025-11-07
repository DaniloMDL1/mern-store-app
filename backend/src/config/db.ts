import mongoose from "mongoose"

const connectMongoDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI as string)

        console.log(`MongoDB connected: ${conn.connection.host}`)
        
    } catch(error: any) {
        console.log(`MongoDB error: ${error}`)
        process.exit(1)
    }
}

export default connectMongoDB