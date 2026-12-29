import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import VendorService from "../../services/VendorService";
import handleApiError from "../../helpers/helperApiError";

// GET VENDOR SUMMARY
export const getVendorSummary = createAsyncThunk(
  "vendor/getVendorSummary",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await VendorService.get("vendor-summary/summary");

      return data;
    } catch (error) {
      return rejectWithValue(handleApiError(error));
    }
  },
);

// GET VENDOR RANKING
export const getVendorRanking = createAsyncThunk(
  "vendor/getVendorRanking",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await VendorService.get("vendor-summary/rankings");

      return data;
    } catch (error) {
      return rejectWithValue(handleApiError(error));
    }
  },
);

// GET VENDOR PAYOUTS
export const getVendorPayouts = createAsyncThunk(
  "vendor/getVendorPayouts",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await VendorService.get("vendor-payouts");
      return data;
    } catch (error) {
      return rejectWithValue(handleApiError(error));
    }
  },
);

const VendorSlice = createSlice({
  name: "vendor",

  initialState: {
    summary: null,
    ranking: null,
    payables: [],
    paymentRegister: [],
    loading: false,
    rankingLoading: false,
    payoutLoading: false,
    error: null,
    rankingError: null,
    payoutError: null,
  },

  reducers: {
    clearVendorSummary: (state) => {
      state.summary = null;
      state.error = null;
    },
    clearVendorRanking: (state) => {
      state.ranking = null;
      state.rankingError = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(getVendorSummary.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(getVendorSummary.fulfilled, (state, action) => {
        state.loading = false;
        state.summary = action.payload;
        state.error = null;
      })

      .addCase(getVendorSummary.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // RANKING
      .addCase(getVendorRanking.pending, (state) => {
        state.rankingLoading = true;
        state.rankingError = null;
      })
      .addCase(getVendorRanking.fulfilled, (state, action) => {
        state.rankingLoading = false;
        state.ranking = action.payload;
        state.rankingError = null;
      })
      .addCase(getVendorRanking.rejected, (state, action) => {
        state.rankingLoading = false;
        state.rankingError = action.payload;
      })

      // VENDOR PAYOUTS
      .addCase(getVendorPayouts.pending, (state) => {
        state.payoutLoading = true;
        state.payoutError = null;
      })

      .addCase(getVendorPayouts.fulfilled, (state, action) => {
        state.payoutLoading = false;
        state.payables = action.payload?.payables || [];
        state.paymentRegister = action.payload?.register || [];
        state.payoutError = null;
      })

      .addCase(getVendorPayouts.rejected, (state, action) => {
        state.payoutLoading = false;
        state.payoutError = action.payload;
      });

  },
});

export const { clearVendorSummary, clearVendorRanking } = VendorSlice.actions;

export default VendorSlice.reducer;
