import { Request, Response } from "express"
import Product from "../models/productModel"

const getProducts = async (req: Request, res: Response) => {
    const search = (req.query.search as string) || ""
    const selectedCategories = (req.query.selectedCategories as string) || ""
    const sortBy = (req.query.sortBy as string) || "newest"
    const page = Number(req.query.page) || 1
    const limit = Number(req.query.limit) || 10

    let query: any = {}

    if(search) {
        const searchRegex = new RegExp(search, "i")

        query.title = searchRegex
    }

    if(selectedCategories) {
        const selectedCategoriesArr = selectedCategories.split(",")

        query.category = { $in: selectedCategoriesArr }
    }

    let sort: any = {}
    switch(sortBy) {
        case "newest":
            sort = { createdAt: -1 }
            break
        case "price_asc":
            sort = { price: 1 }
            break
        case "price_desc":
            sort = { price: -1 }
            break
    }

    const totalProducts = await Product.countDocuments(query)
    const products = await Product.find(query).skip((page - 1) * limit).limit(limit).sort(sort).lean()

    res.status(200).json({
        products,
        pagination: {
            totalProducts,
            totalPages: Math.ceil(totalProducts / limit),
            page
        }
    })
}

export { getProducts }