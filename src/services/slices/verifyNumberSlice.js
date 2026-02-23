import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { status } from "../../constants";
import api from "../api/httpService";
import { apiAuthBaseUrl } from "../api/config";

// Thunks
export const postverifyNumber = createAsyncThunk(
  "verifyNumber",
  async (payload, headers) => {
    const response = await api.post(
      apiAuthBaseUrl + "/user-registration",
      payload,
      headers
    );
    return response.data;
  }
);

const verifyNumberSlice = createSlice({
  name: "verifyNumber",
  initialState: {
    data: {},
    status: status.IDLE,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(postverifyNumber.pending, (state) => {
        state.status = status.LOADING;
      })
      .addCase(postverifyNumber.fulfilled, (state, action) => {
        state.data = action.payload;
        state.status = status.SUCCESS;
      })
      .addCase(postverifyNumber.rejected, (state) => {
        state.status = status.ERROR;
      });
  },
});

export default verifyNumberSlice.reducer;
