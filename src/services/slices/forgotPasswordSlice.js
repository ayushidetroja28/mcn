import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { status } from "../../constants";
import api from "../api/httpService";
import { apiAuthBaseUrl } from "../api/config";

// Thunks
export const postForgot = createAsyncThunk("forgot", async (payload) => {
  const response = await api.post(
    apiAuthBaseUrl + "/user-registration",
    payload
  );

  return response.data;
});

const forgotPasswordSlice = createSlice({
  name: "forgot",
  initialState: {
    data: {},
    status: status.IDLE,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(postForgot.pending, (state, action) => {
        state.status = status.LOADING;
      })
      .addCase(postForgot.fulfilled, (state, action) => {
        state.status = status.SUCCESS;
        state.data = action.payload;
      })
      .addCase(postForgot.rejected, (state) => {
        state.status = status.ERROR;
      });
  },
});

export default forgotPasswordSlice.reducer;
