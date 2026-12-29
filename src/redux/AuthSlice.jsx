import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import AuthService from "../services/AuthServices";
import handleApiError from "../helpers/helperApiError";

// LOGIN
export const login = createAsyncThunk(
  "auth/login",
  async (payload, { rejectWithValue }) => {
    try {
      const { data } = await AuthService.post("/auth/login", payload);
      return data;
    } catch (error) {
      return rejectWithValue(handleApiError(error));
    }
  },
);

// LOGOUT
export const logout = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await AuthService.post("/auth/logout");
      return data;
    } catch (error) {
      return rejectWithValue(handleApiError(error));
    }
  },
);

export const register = createAsyncThunk(
  "auth/register",
  async (payload, { rejectWithValue }) => {
    try {
      // console.log(payload);
      const { data } = await AuthService.post("/auth/register", payload);
      return data;
    } catch (error) {
      return rejectWithValue(handleApiError(error));
    }
  },
);

export const getLoggedInUser = createAsyncThunk(
  "auth/getLoggedInUser",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await AuthService.get("/auth/me");
      return data;
    } catch (error) {
      return rejectWithValue(handleApiError(error));
    }
  },
);

const AuthSlice = createSlice({
  name: "authAdmin",

  initialState: {
    user: [],
    roles: [],
    loading: false,
    error: null,
  },

  reducers: {
    clearAuth: (state) => {
      state.user = null;
      state.loading = false;
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    const handlePending = (state) => {
      state.loading = true;
      state.error = null;
    };

    const handleRejected = (state, action) => {
      state.loading = false;
      state.error = action.payload;

      // Clear local authentication even if logout API fails
      if (action.type === logout.rejected.type) {
        state.authUser = null;
      }
    };

    builder
      // LOGIN
      .addCase(login.pending, handlePending)
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.user = action.payload?.user || null;
      })
      .addCase(login.rejected, handleRejected)

      // GET LOGGED IN USER
      .addCase(getLoggedInUser.pending, handlePending)
      .addCase(getLoggedInUser.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.user = action.payload?.data?.user || null;
      })
      .addCase(getLoggedInUser.rejected, handleRejected)

      // LOGOUT
      .addCase(logout.pending, handlePending)
      .addCase(logout.fulfilled, (state) => {
        state.loading = false;
        state.error = null;
        state.user = null;
      })
      .addCase(logout.rejected, handleRejected)

      // REGISTER
      .addCase(register.pending, handlePending)
      .addCase(register.fulfilled, (state) => {
        state.loading = false;
        state.error = null;
      })
      .addCase(register.rejected, handleRejected);
  },
});

export const { clearAuth } = AuthSlice.actions;

export default AuthSlice.reducer;
