export type ProductType = {
    _id: string,
    userId: string,
    title: string,
    price: number,
    image?: string,
    stock: number,
    category: string,
    createdAt: Date,
    updatedAt: Date
}

export type FetchProductsRequestType = {
    products: ProductType[],
    pagination: {
        totalProducts: number,
        totalPages: number,
        page: number
    }
}