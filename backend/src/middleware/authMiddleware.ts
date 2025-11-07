import { getAuth } from "@clerk/express"
import { NextFunction, Request, Response } from "express"
import User from "../models/userModel"

declare global {
    namespace Express {
        interface Request {
            userId: string
        }
    }
}

const protectAdmin = async (req: Request, res: Response, next: NextFunction) => {
    const { userId: clerkUserId } = getAuth(req)
    
    if(!clerkUserId) {
        return res.status(401).json("Not authenticated")
    }

    const user = await User.findOne({ clerkUserId })
    if(!user) {
        return res.status(404).json("User not found")
    }

    if(!user.isAdmin) {
        return res.status(403).json("Not authorized")
    }

    req.userId = user._id.toString()

    next()
}

export { protectAdmin }