import mongoose from "mongoose";

const wishlistItemSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    addedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false } // 🔥 prevents extra _id per item (cleaner + faster)
);

const wishlistSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true, // 🔥 faster queries
      unique: true, // one wishlist per user
    },

    products: {
      type: [wishlistItemSchema],
      default: [],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

/* =========================
   🔥 INDEXES (PERFORMANCE)
========================= */
wishlistSchema.index({ user: 1 });
wishlistSchema.index({ "products.product": 1 });

/* =========================
   🔥 SAFETY: PREVENT DUPLICATE PRODUCTS
========================= */
wishlistSchema.pre("save", function () {
  const seen = new Set();

  this.products = this.products.filter((item) => {
    const id = item.product.toString();
    if (seen.has(id)) return false;
    seen.add(id);
    return true;
  });
});

export default mongoose.model("Wishlist", wishlistSchema);
