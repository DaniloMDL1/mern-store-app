import express from "express"
import { clerkWebhook, stripeWebhook } from "../controllers/webhookController"

const router = express.Router()

router.post("/clerk", express.raw({ type: "application/json" }), clerkWebhook)
router.post("/checkout", express.raw({ type: "application/json" }), stripeWebhook)

export default router