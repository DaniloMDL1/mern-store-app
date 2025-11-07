import { getAuth } from "@clerk/express"
import { Request, Response } from "express"
import Stripe from "stripe"
import Product from "../models/productModel"
import User from "../models/userModel"
import Order from "../models/orderModel"

const STRIPE = new Stripe(process.env.STRIPE_API_KEY as string)
const FRONTEND_URL = process.env.FRONTEND_URL as string

type CreateCheckoutSessionRequestType = {
    cartItems: {
        productId: string,
        title: string,
        category: string,
        image?: string,
        quantity: string
    }[],
    userInformation: {
        email: string,
        username: string
    }
}

const createCheckoutSession = async (req: Request, res: Response) => {
    const createCheckoutSessionRequest: CreateCheckoutSessionRequestType = req.body

    const { userId: clerkUserId } = getAuth(req)

    if(!clerkUserId) {
        return res.status(401).json("Not authenticated")
    }

    const user = await User.findOne({ clerkUserId })
    if(!user) {
        return res.status(404).json("User not found")
    }

    const newOrder = new Order({
        user: user?._id,
        cartItems: createCheckoutSessionRequest.cartItems,
        userInformation: createCheckoutSessionRequest.userInformation,
        status: "pending"
    })

    const lineItems = await createLineItems(createCheckoutSessionRequest)

    const session = await STRIPE.checkout.sessions.create({
        line_items: lineItems,
        mode: "payment",
        metadata: {
            orderId: newOrder._id.toString(),
            orderItems: JSON.stringify(createCheckoutSessionRequest.cartItems.map((cartItem) => ({
                productId: cartItem.productId,
                quantity: cartItem.quantity
            })))
        },
        success_url: `${FRONTEND_URL}/my-orders`,
        cancel_url: `${FRONTEND_URL}/cart`
    })

    if(!session.url) {
        return res.status(404).json("Error creating session")
    }

    await newOrder.save()

    res.status(200).json({ url: session.url })
}

const createLineItems = async (createCheckoutSessionRequest: CreateCheckoutSessionRequestType) => {
    const lineItems = await Promise.all(createCheckoutSessionRequest.cartItems.map(async (cartItem) => {
        const product = await Product.findById(cartItem.productId)
        
        if(!product) {
            throw new Error("Product not found")
        }

        const line_item: Stripe.Checkout.SessionCreateParams.LineItem = {
            price_data: {
                currency: "usd",
                unit_amount: product.price,
                product_data: {
                    name: product.title,
                }
            },
            quantity: parseInt(cartItem.quantity)
        }

        return line_item

    }))

    return lineItems
}

const getUserOrders = async (req: Request, res: Response) => {
    const { userId: clerkUserId } = getAuth(req)

    if(!clerkUserId) {
        return res.status(401).json("Not authenticated")
    }

    const user = await User.findOne({ clerkUserId })
    if(!user) {
        return res.status(404).json("User not found")
    }

    const orders = await Order.find({ user: user._id }).sort({ createdAt: -1 }).populate("user")

    res.status(200).json(orders)
}

export { createCheckoutSession, getUserOrders }