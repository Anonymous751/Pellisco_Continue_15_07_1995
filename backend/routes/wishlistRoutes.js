import express from "express";
import {
  getWishlist,
  toggleWishlist,
  clearWishlist,
} from "../controllers/wishlistController.js";
import { verifyUserAuth } from "../middlewares/userAuth.js";

const router = express.Router();

// ✅ PROTECT ALL WISHLIST ROUTES
router.get("/", verifyUserAuth, getWishlist);

router.post("/toggle", verifyUserAuth, toggleWishlist);

router.delete("/clear", verifyUserAuth, clearWishlist);

export default router;
