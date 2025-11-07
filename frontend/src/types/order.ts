import type { UserType } from "./user"

export type OrderStatusType = "pending" | "paid" | "failed"
 
export type OrderType = {
    _id: string,
    user: UserType,
    cartItems: {
        productId: string,
        title: string,
        category: string,
        image?: string,
        quantity: number,
        _id: string
    }[],
    userInformation: {
        email: string,
        username: string
    },
    status: OrderStatusType,
    totalAmount: number,
    createdAt: Date,
    updatedAt: Date
}