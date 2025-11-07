import mongoose from "mongoose"

const orderSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        cartItems: [
            {
                productId: {
                    type: String,
                    required: true
                },
                title: {
                    type: String,
                    required: true
                },
                category: {
                    type: String,
                    required: true
                },
                image: {
                    type: String,
                },
                quantity: {
                    type: Number,
                    required: true
                }
            }
        ],
        userInformation: {
            email: {
                type: String,
                required: true
            },
            username: {
                type: String,
                required: true
            }
        },
        totalAmount: {
            type: Number
        },
        status: {
            type: String,
            enum: ["pending", "paid", "failed"],
            default: "pending"
        }
    },
    {
        timestamps: true
    }
)

const Order = mongoose.model("Order", orderSchema)

export default Order