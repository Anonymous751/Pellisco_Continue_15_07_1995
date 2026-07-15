import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Trash2, ArrowRight, Heart } from "lucide-react";
import { toggleWishlist } from "../features/wishlist/wishlistSlice";

const WishlistPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { wishlistItems, loading } = useSelector(
    (state) => state.wishlist
  );

  /* =========================
     EMPTY STATE
  ========================= */
  if (!loading && (!wishlistItems || wishlistItems.length === 0)) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-white">
        <Heart className="text-black/10 mb-5" size={38} />

        <h2 className="font-serif text-5xl italic tracking-tight">
          Wishlist Empty
        </h2>

        <p className="text-xs uppercase tracking-[0.4em] text-black/40 mt-3">
          No saved products yet
        </p>

        <button
          onClick={() => navigate("/shop")}
          className="mt-10 text-[11px] uppercase tracking-[0.35em] border-b border-black/20 hover:border-black transition pb-1"
        >
          Explore Collection
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white px-6 md:px-20 py-24">

      {/* =========================
          HEADER
      ========================= */}
      <div className="text-center mb-20">
        <h1 className="font-serif text-6xl italic leading-none">
          My Wishlist
        </h1>

        <p className="text-[11px] uppercase tracking-[0.35em] text-black/40 mt-5">
          {wishlistItems?.length || 0} curated selections
        </p>
      </div>

      {/* =========================
          X-AXIS CARDS CONTAINER
      ========================= */}
      <div className="max-w-6xl mx-auto space-y-8">

        {wishlistItems
          ?.filter((i) => i?.product)
          .map((item, index) => (
            <div
              key={item._id}
              className="group flex flex-col md:flex-row items-stretch gap-8 p-5 border border-black/10 rounded-2xl bg-white
              hover:shadow-xl transition-all duration-500"
            >

              {/* IMAGE */}
              <div
                onClick={() =>
                  navigate(`/product/${item.product._id}`)
                }
                className="w-full md:w-44 h-44 flex-shrink-0 overflow-hidden rounded-xl cursor-pointer"
              >
                <img
                  src={
                    item.product?.images?.[0]?.url || "/placeholder.jpg"
                  }
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                />
              </div>

              {/* DETAILS */}
              <div className="flex-1 flex flex-col justify-center">

                <span className="text-[10px] uppercase tracking-[0.35em] text-black/30">
                  0{index + 1}
                </span>

                <h3 className="font-serif text-3xl italic mt-2 mb-3">
                  {item.product?.name}
                </h3>

                <p className="text-sm text-black/50 leading-relaxed max-w-xl">
                  A curated piece chosen for your personal aesthetic collection.
                </p>

                <p className="mt-4 font-medium text-black">
                  ₹{item.product?.price?.sale || 0}
                </p>
              </div>

              {/* ACTIONS */}
              <div className="flex md:flex-col flex-row items-center justify-center gap-5">

                <button
                  onClick={() =>
                    dispatch(toggleWishlist(item.product._id))
                  }
                  className="text-red-500 hover:scale-110 active:scale-95 transition"
                >
                  <Trash2 size={18} />
                </button>

                <button
                  onClick={() =>
                    navigate(`/product/${item.product._id}`)
                  }
                  className="text-[10px] uppercase tracking-[0.3em] border-b border-black/20 hover:border-black transition pb-1"
                >
                  View <ArrowRight size={12} className="inline ml-1" />
                </button>
              </div>

            </div>
          ))}
      </div>
    </div>
  );
};

export default WishlistPage;
