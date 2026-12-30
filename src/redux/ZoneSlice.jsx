import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import CommonService from "../services/CommonService";
import handleApiError from "../helpers/helperApiError";

// GET ZONE MAP
export const getZoneMap = createAsyncThunk(
  "zone/getZoneMap",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await CommonService.get("zone-map");
      return data;
    } catch (error) {
      return rejectWithValue(handleApiError(error));
    }
  }
);

const initialState = {
  premisesOptions: [],
  hierarchy: [],
  zones: [],
  transferSlips: [],
  loading: false,
  error: null,
};

const zoneSlice = createSlice({
  name: "zone",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getZoneMap.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getZoneMap.fulfilled, (state, action) => {
        state.loading = false;

        state.premisesOptions =
          action.payload?.premisesOptions || [];

        state.hierarchy =
          action.payload?.hierarchy || [];

        state.zones =
          action.payload?.zones || [];

        state.transferSlips =
          action.payload?.transferSlips || [];

        state.error = null;
      })
      .addCase(getZoneMap.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload || "Failed to load plant zone map";
      });
  },
});

export default zoneSlice.reducer;