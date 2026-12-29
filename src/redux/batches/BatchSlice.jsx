import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import BatchService from "../../services/BatchService";
import handleApiError from "../../helpers/helperApiError";

// GET RECEIVING SUMMARY
export const getReceivingSummary = createAsyncThunk(
  "batch/getReceivingSummary",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await BatchService.get("batches/receiving-summary");

      return data;
    } catch (error) {
      return rejectWithValue(handleApiError(error));
    }
  },
);
// GET PEELING SUMMARY
export const getPeelingSummary = createAsyncThunk(
  "batch/getPeelingSummary",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await BatchService.get("batches/peeling-summary");

      return data;
    } catch (error) {
      return rejectWithValue(handleApiError(error));
    }
  },
);
// GET PRE-PROCESSING SUMMARY
export const getPrepSummary = createAsyncThunk(
  "batch/getPrepSummary",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await BatchService.get("batches/prep-summary");
      return data;
    } catch (error) {
      return rejectWithValue(handleApiError(error));
    }
  },
);
// GET GRADING SUMMARY
export const getGradingSummary = createAsyncThunk(
  "batch/getGradingSummary",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await BatchService.get("batches/grading-summary");

      return data;
    } catch (error) {
      return rejectWithValue(handleApiError(error));
    }
  },
);
//FREEZING
export const getFreezingSummary = createAsyncThunk(
  "batch/getFreezingSummary",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await BatchService.get("batches/freezing-summary");
      return data;
    } catch (error) {
      return rejectWithValue(handleApiError(error));
    }
  },
);

const initialState = {
  summary: null,
  pendingArea: [],
  slips: [],
  recent: [],
  loading: false,
  error: null,
  peelingSummary: null,
  peelingPendingArea: [],
  peelingSlips: [],
  peelingRecent: [],
  peelingLoading: false,
  peelingError: null,
  prepSummary: null,
  prepPendingArea: [],
  prepSlips: [],
  prepRecent: [],
  prepLoading: false,
  prepError: null,
  gradingSummary: null,
  gradingPendingArea: [],
  orderSlips: [],
  gradingRecent: [],
  gradingLoading: false,
  gradingError: null,
  freezingSummary: null,
  freezingPendingArea: [],
  freezingSlips: [],
  freezingRecent: [],
  freezingLoading: false,
  freezingError: null,
};

const BatchSlice = createSlice({
  name: "batch",
  initialState,
  reducers: {
    clearReceivingSummary: (state) => {
      state.summary = null;
      state.pendingArea = [];
      state.slips = [];
      state.recent = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getReceivingSummary.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getReceivingSummary.fulfilled, (state, action) => {
        state.loading = false;

        state.summary = action.payload?.summary || null;
        state.pendingArea = action.payload?.pendingArea || [];
        state.slips = action.payload?.slips || [];
        state.recent = action.payload?.recent || [];

        state.error = null;
      })
      .addCase(getReceivingSummary.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to load receiving summary";
      })

      //PEELING
      .addCase(getPeelingSummary.pending, (state) => {
        state.peelingLoading = true;
        state.peelingError = null;
      })
      .addCase(getPeelingSummary.fulfilled, (state, action) => {
        state.peelingLoading = false;

        state.peelingSummary = action.payload?.summary || null;
        state.peelingPendingArea = action.payload?.pendingArea || [];
        state.peelingSlips = action.payload?.slips || [];
        state.peelingRecent = action.payload?.recent || [];

        state.peelingError = null;
      })
      .addCase(getPeelingSummary.rejected, (state, action) => {
        state.peelingLoading = false;
        state.peelingError = action.payload || "Failed to load peeling summary";
      })
      //PRE-PROCESSING
      .addCase(getPrepSummary.pending, (state) => {
        state.prepLoading = true;
        state.prepError = null;
      })
      .addCase(getPrepSummary.fulfilled, (state, action) => {
        state.prepLoading = false;
        state.prepSummary = action.payload?.summary || null;
        state.prepPendingArea = action.payload?.pendingArea || [];
        state.prepSlips = action.payload?.slips || [];
        state.prepRecent = action.payload?.recent || [];
        state.prepError = null;
      })
      .addCase(getPrepSummary.rejected, (state, action) => {
        state.prepLoading = false;
        state.prepError =
          action.payload || "Failed to load pre-processing summary";
      })
      // PROCESSING GRADING
      .addCase(getGradingSummary.pending, (state) => {
        state.gradingLoading = true;
        state.gradingError = null;
      })
      .addCase(getGradingSummary.fulfilled, (state, action) => {
        state.gradingLoading = false;

        state.gradingSummary = action.payload?.summary || null;
        state.gradingPendingArea = action.payload?.pendingArea || [];
        state.orderSlips = action.payload?.orderSlips || [];
        state.gradingRecent = action.payload?.recent || [];

        state.gradingError = null;
      })
      .addCase(getGradingSummary.rejected, (state, action) => {
        state.gradingLoading = false;
        state.gradingError = action.payload || "Failed to load grading summary";
      })
      //FREEZING
      .addCase(getFreezingSummary.pending, (state) => {
        state.freezingLoading = true;
        state.freezingError = null;
      })
      .addCase(getFreezingSummary.fulfilled, (state, action) => {
        state.freezingLoading = false;
        state.freezingSummary = action.payload?.summary || null;
        state.freezingPendingArea = action.payload?.pendingArea || [];
        state.freezingSlips = action.payload?.slips || [];
        state.freezingRecent = action.payload?.recent || [];
        state.freezingError = null;
      })
      .addCase(getFreezingSummary.rejected, (state, action) => {
        state.freezingLoading = false;
        state.freezingError =
          action.payload || "Failed to load freezing summary";
      });
  },
});

export const { clearReceivingSummary } = BatchSlice.actions;

export default BatchSlice.reducer;