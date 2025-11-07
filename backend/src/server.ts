import "dotenv/config"
import express, { NextFunction, Request, Response } from "express"
import path from "path"
import cookieParser from "cookie-parser"
import { v2 as cloudinary } from "cloudinary"
import connectMongoDB from "./config/db"
import webhookRoutes from "./routes/webhookRoutes"
import productRoutes from "./routes/productRoutes"
import orderRoutes from "./routes/orderRoutes"
import adminRoutes from "./routes/adminRoutes"
import { clerkMiddleware } from "@clerk/express"

const app = express()

// webhooks
app.use(clerkMiddleware())
app.use("/api/webhooks", webhookRoutes)

app.use(express.json({ limit: "10mb" }))
app.use(express.urlencoded({ limit: "10mb", extended: true }))
app.use(cookieParser())

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
})

// routes
app.use("/api/products", productRoutes)
app.use("/api/orders", orderRoutes)
app.use("/api/admin", adminRoutes)

if(process.env.NODE_ENV === "production") {
    app.use(express.static(path.join(__dirname, "../../frontend/dist")))

    app.all("/{*splat}", (req: Request, res: Response) => {
        res.sendFile(path.resolve(__dirname, "../../frontend", "dist", "index.html"))
    })
}

// error middleware
app.use((error: any, req: Request, res: Response, next: NextFunction) => {
    res.status(error.status || 500)

    res.json({
        message: error.message || "Something went wrong",
        status: error.status,
        stack: process.env.NODE_ENV === "development" ? error.stack : null
    })
})

const PORT = process.env.PORT || 6001
connectMongoDB()

app.listen(PORT, () => {
    console.log(`Server is running on port: ${PORT}`)
})