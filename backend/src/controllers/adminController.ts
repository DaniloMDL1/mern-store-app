import { Request, Response } from "express"
import { v2 as cloudinary } from "cloudinary"
import Product from "../models/productModel"
import Order from "../models/orderModel"

const getAdminProducts = async (req: Request, res: Response) => {
    const products = await Product.find().sort({ createdAt: -1 }).lean()

    res.status(200).json(products)
}

const getAdminOrders = async (req: Request, res: Response) => {
    const orders = await Order.find().populate("user").lean()

    res.status(200).json(orders)
}

const createProduct = async (req: Request, res: Response) => {
    const { title, price, stock, category } = req.body

    const adminUserId = req.userId

    if(!title || !price || !stock || !category) {
        res.status(400).json("All fields are required")
    }

    let imageUrl: string | undefined

    if(req.file) {
        const image = req.file as Express.Multer.File
        const base64Image = Buffer.from(image.buffer).toString("base64")
        const dataUri = `data:${image.mimetype};base64,${base64Image}`

        const uploadedResponse = await cloudinary.uploader.upload(dataUri)

        imageUrl = uploadedResponse.secure_url
    }

    const newProduct = await Product.create({
        userId: adminUserId,
        title,
        price,
        stock,
        category,
        image: imageUrl
    })

    res.status(201).json(newProduct)
}

export { getAdminProducts, getAdminOrders, createProduct }