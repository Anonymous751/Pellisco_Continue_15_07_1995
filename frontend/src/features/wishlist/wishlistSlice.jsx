import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

/* =========================
   FETCH WISHLIST
========================= */
export const fetchWishlist = createAsyncThunk(
  "wishlist/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axios.get("/api/v1/wishlist");
      return data.products;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message);
    }
  }
);

/* =========================
   TOGGLE WISHLIST
========================= */
export const toggleWishlist = createAsyncThunk(
  "wishlist/toggle",
  async (productId, { rejectWithValue }) => {
    try {
      const { data } = await axios.post("http://localhost:1551/api/v1/wishlist/toggle", {
        productId,
      });
      return data.products;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message);
    }
  }
);

/* =========================
   SLICE
========================= */
const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: {
    wishlistItems: [],
    loading: false,
    error: null,
  },

  reducers: {
    // ⚡ OPTIMISTIC ADD
    addLocal: (state, action) => {
      const exists = state.wishlistItems.some(
        (i) => i.product._id === action.payload._id
      );

      if (!exists) {
        state.wishlistItems.push({
          _id: Date.now(),
          product: action.payload,
        });
      }
    },

    // ⚡ OPTIMISTIC REMOVE
    removeLocal: (state, action) => {
      state.wishlistItems = state.wishlistItems.filter(
        (i) => i.product._id !== action.payload
      );
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(fetchWishlist.fulfilled, (state, action) => {
        state.wishlistItems = action.payload;
      })

      .addCase(toggleWishlist.fulfilled, (state, action) => {
        state.wishlistItems = action.payload;
      });
  },
});

export const { addLocal, removeLocal } = wishlistSlice.actions;
export default wishlistSlice.reducer;
