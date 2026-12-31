import { getAuth } from "@clerk/express";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
    try {
        const { userId } = getAuth(req);

        console.log("Clerk User ID:", userId);

        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "Not authenticated"
            });
        }

        const user = await User.findById(userId);
        console.log("MongoDB User:", user);
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User not found in MongoDB"
            });
        }

        req.user = user;
        next();

    } catch (error) {
        console.log("Auth error:", error.message);
        res.status(401).json({
            success: false,
            message: error.message
        });
    }
};