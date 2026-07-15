import Wishlist from "../models/wishlistModel.js";
import mongoose from "mongoose";
import HandleError from "../utils/handleError.js";

/* =====================================================
   GET WISHLIST
===================================================== */
export const getWishlist = async (req, res, next) => {
  try {
    if (!req.user?._id) {
      return next(new HandleError("Unauthorized", 401));
    }

    const wishlist = await Wishlist.findOne({
      user: req.user._id,
    }).populate("products.product");

    res.status(200).json({
      success: true,
      products: wishlist?.products ?? [],
    });
  } catch (err) {
    next(err);
  }
};

/* =====================================================
   TOGGLE WISHLIST
===================================================== */
export const toggleWishlist = async (req, res, next) => {
  try {
    if (!req.user?._id) {
      return next(new HandleError("Unauthorized", 401));
    }

    const { productId } = req.body;

    if (!productId || !mongoose.Types.ObjectId.isValid(productId)) {
      return next(new HandleError("Invalid productId", 400));
    }

    let wishlist = await Wishlist.findOne({ user: req.user._id });

    // CREATE IF NOT EXISTS
    if (!wishlist) {
      wishlist = await Wishlist.create({
        user: req.user._id,
        products: [{ product: productId }],
      });
    } else {
      const exists = wishlist.products.some(
        (p) => p.product.toString() === productId
      );

      if (exists) {
        wishlist.products = wishlist.products.filter(
          (p) => p.product.toString() !== productId
        );
      } else {
        wishlist.products.push({ product: productId });
      }

      await wishlist.save();
    }

    await wishlist.populate("products.product");

    res.status(200).json({
      success: true,
      message: "Wishlist updated",
      products: wishlist.products,
    });
  } catch (err) {
    next(err);
  }
};

/* =====================================================
   CLEAR WISHLIST
===================================================== */
export const clearWishlist = async (req, res, next) => {
  try {
    if (!req.user?._id) {
      return next(new HandleError("Unauthorized", 401));
    }

    await Wishlist.findOneAndUpdate(
      { user: req.user._id },
      { $set: { products: [] } },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Wishlist cleared",
      products: [],
    });
  } catch (err) {
    next(err);
  }
};
