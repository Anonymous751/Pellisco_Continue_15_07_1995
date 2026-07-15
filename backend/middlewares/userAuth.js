import handleAsyncError from "../middlewares/handleAsyncError.js";
import HandleError from "../utils/handleError.js";
import jwt from "jsonwebtoken";
import User from "../models/userModel.js";

/**
 * =========================
 * AUTH MIDDLEWARE
 * =========================
 * Verifies JWT from cookies and attaches user to req
 */
export const verifyUserAuth = async (req, res, next) => {
  try {
    console.log("🔥 AUTH MIDDLEWARE HIT");

    const token =
      req.cookies.token || req.headers.authorization?.split(" ")[1];

    if (!token) {
      return next(new HandleError("No token found", 401));
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

    console.log("DECODED TOKEN:", decoded);

    const user = await User.findById(decoded.id);

    if (!user) {
      return next(new HandleError("User not found", 404));
    }

    req.user = user;

    console.log("USER ATTACHED:", req.user._id);

    next();
  } catch (err) {
    return next(new HandleError("Access Denied: user is not authorized", 403));
  }
};

/**
 * =========================
 * ROLE BASED ACCESS
 * =========================
 * Only use for ADMIN routes (NOT wishlist, cart, etc.)
 */
export const roleBasedAccess = (...roles) => {
  return (req, res, next) => {
    console.log("ROLE CHECK HIT:", req.originalUrl);

    if (!req.user || !roles.includes(req.user.role)) {
      return next(
        new HandleError(
          `Access Denied: ${req.user?.role || "Guest"} is not authorized.`,
          403
        )
      );
    }

    next();
  };
};
