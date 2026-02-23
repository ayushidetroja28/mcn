import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { status } from "../../constants";
import api from "../api/httpService";
import { apiAuthBaseUrl } from "../api/config";



export const postverifyOtp = createAsyncThunk("verifyOtp", async (payload) => {
  const response = await api.post(
    apiAuthBaseUrl + "/user-registration",
    payload
  );

  return response.data;
});

const verifyOtpSlice = createSlice({
  name: "verifyOtp",
  initialState: {
    data: {},
    status: status.IDLE,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(postverifyOtp.pending, (state, action) => {
        state.status = status.LOADING;
      })
      .addCase(postverifyOtp.fulfilled, (state, action) => {
        console.log("action", action);
        state.status = status.SUCCESS;
        state.data = action.payload;
      })
      .addCase(postverifyOtp.rejected, (state) => {
        state.status = status.ERROR;
      });
  },
});

export default verifyOtpSlice.reducer;
