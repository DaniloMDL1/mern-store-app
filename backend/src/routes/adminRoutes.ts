import express from "express"
import { createProduct, getAdminOrders, getAdminProducts } from "../controllers/adminController"
import { protectAdmin } from "../middleware/authMiddleware"
import multer from "multer"

const storage = multer.memoryStorage()
const upload = multer({
    storage,
    limits: {
        fileSize: 10 * 1024 * 1024
    }
})

const router = express.Router()

router.get("/products", protectAdmin, getAdminProducts)
router.get("/orders", protectAdmin, getAdminOrders)
router.post("/products", protectAdmin, upload.single("imageFile"), createProduct)

export default router