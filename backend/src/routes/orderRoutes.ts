import express from "express"
import { createCheckoutSession, getUserOrders } from "../controllers/orderController"

const router = express.Router()

router.get("/user", getUserOrders)
router.post("/create-checkout-session", createCheckoutSession)

export default router