
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import VendorService from "../../services/VendorService";
import handleApiError from "../../helpers/helperApiError";

// GET VENDOR PURCHASE LOTS
export const getVendorPurchase = createAsyncThunk(
  "vendor/getVendorPurchase",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await VendorService.get("purchase-lots");
      return data;
    } catch (error) {
      return rejectWithValue(handleApiError(error));
    }
  }
);

const VendorPurchaseSlice = createSlice({
  name: "vendorPurchase",

  initialState: {
    purchaseLots: [],
    summary: null,
    loading: false,
    error: null,
  },

  reducers: {
    clearVendorPurchase: (state) => {
      state.purchaseLots = [];
      state.summary = null;
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(getVendorPurchase.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(getVendorPurchase.fulfilled, (state, action) => {
        state.loading = false;
        state.purchaseLots = action.payload?.lots || [];
        state.summary = action.payload?.summary || null;
        state.error = null;
      })

      .addCase(getVendorPurchase.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch purchase lots";
      });
  },
});

export const { clearVendorPurchase } = VendorPurchaseSlice.actions;

export default VendorPurchaseSlice.reducer;
