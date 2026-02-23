import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { status } from "../../constants";
import api from "../api/httpService";
import { apiAuthBaseUrl } from "../api/config";

// Thunks
export const postSignIn = createAsyncThunk("signin", async (payload) => {
  const response = await api.post(
    apiAuthBaseUrl + "/user-registration",
    payload
  );

  return response.data;
});

const signInSlice = createSlice({
  name: "signin",
  initialState: {
    data: {},
    status: status.IDLE,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(postSignIn.pending, (state, action) => {
        state.status = status.LOADING;
      })
      .addCase(postSignIn.fulfilled, (state, action) => {
        state.status = status.SUCCESS;
        state.data = action.payload;
      })
      .addCase(postSignIn.rejected, (state) => {
        state.status = status.ERROR;
      });
  },
});

export default signInSlice.reducer;
