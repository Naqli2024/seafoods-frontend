import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import CommonService from "../services/CommonService";
import handleApiError from "../helpers/helperApiError";

// GET CEO Dashboard
export const getCEODashboard = createAsyncThunk(
  "ceoDashboard/getCEODashboard",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await CommonService.get("dashboard/ceo");
      return data;
    } catch (error) {
      return rejectWithValue(handleApiError(error));
    }
  }
);

const initialState = {
  alerts: [],
  kpis: null,
  weeklyChart: [],
  activeExportOrders: [],
  activityFeed: [],
  coldStorageStatus: [],
  loading: false,
  error: null,
};

const ceoDashboard = createSlice({
  name: "ceoDashboard",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getCEODashboard.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCEODashboard.fulfilled, (state, action) => {
        state.loading = false;

        state.alerts = action.payload?.alerts || [];
        state.kpis = action.payload?.kpis || null;
        state.weeklyChart = action.payload?.weeklyChart || [];
        state.activeExportOrders =
          action.payload?.activeExportOrders || [];
        state.activityFeed = action.payload?.activityFeed || [];
        state.coldStorageStatus =
          action.payload?.coldStorageStatus || [];

        state.error = null;
      })
      .addCase(getCEODashboard.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload || "Failed to load CEO dashboard";
      });
  },
});

export default ceoDashboard.reducer;