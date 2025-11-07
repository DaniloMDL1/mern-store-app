import { Request, Response } from "express"
import { verifyWebhook } from "@clerk/express/webhooks"
import User from "../models/userModel"
import { UserJSON } from "@clerk/express"
import Stripe from "stripe"
import Order from "../models/orderModel"
import Product from "../models/productModel"

const CLERK_WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET as string
const STRIPE_ENDPOINT_SECRET = process.env.STRIPE_ENDPOINT_SECRET as string
const STRIPE = new Stripe(process.env.STRIPE_API_KEY as string)

const clerkWebhook = async (req: Request, res: Response) => {
    try {
        const evt = await verifyWebhook(req, { signingSecret: CLERK_WEBHOOK_SECRET })

        interface MyUserJson extends UserJSON {
            profile_image_url?: string
        }

        if(evt.type === "user.created") {
            const newUser = new User({
                clerkUserId: evt.data?.id,
                username: evt.data.username || evt.data.email_addresses[0].email_address,
                email: evt.data.email_addresses[0].email_address,
                avatarImg: (evt.data as MyUserJson).profile_image_url
            })

            await newUser.save()
        }

        if(evt.type === "user.deleted") {
            await User.findOneAndDelete({ clerkUserId: evt.data.id })
        }

        res.status(200).json("Webhook received")

    } catch(error) {
        console.error(`Error verifying webhook:`, error)
        return res.status(400).json({ message: "Error verifying webhook" })
    }
}

type OrderItemType = {
    productId: string,
    quantity: string
}

const stripeWebhook = async (req: Request, res: Response) => {
    let evt

    const signature = req.headers["stripe-signature"]

    try {
        evt = STRIPE.webhooks.constructEvent(
            req.body,
            signature as string,
            STRIPE_ENDPOINT_SECRET
        )

    } catch(error: any) {
        console.log(error)
        return res.status(400).json("Stripe webhook error")
    }

    if(evt.type === "checkout.session.completed") {
        const session = evt.data.object

        const order = await Order.findById(session.metadata?.orderId)
        if(!order) {
            return res.status(404).json("Order not found")
        }

        order.status = "paid"
        order.totalAmount = session.amount_total || 0

        const orderItems: OrderItemType[] = JSON.parse(session.metadata?.orderItems as string)

        await Promise.all(orderItems.map((orderItem) => Product.findByIdAndUpdate(orderItem.productId, { $inc: { stock: -parseInt(orderItem.quantity)}})))

        await order.save()
    }

    res.status(200).json({ received: true })
}

export { clerkWebhook, stripeWebhook }