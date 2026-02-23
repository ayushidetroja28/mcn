import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { status } from "../../constants";
import api from "../api/httpService";
import { apiAuthBaseUrl } from "../api/config";

// Thunks
export const postsignUp = createAsyncThunk("signup", async (payload) => {
  const response = await api.post(
    apiAuthBaseUrl + "/user-registration",
    payload
  );
  return response.data;
});

const signUpSlice = createSlice({
  name: "signup",
  initialState: {
    data: {},
    status: status.IDLE,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(postsignUp.pending, (state) => {
        state.status = status.LOADING;
      })
      .addCase(postsignUp.fulfilled, (state, action) => {
        state.data = action.payload;
        state.status = status.SUCESS;
      })
      .addCase(postsignUp.rejected, (state) => {
        state.status = status.ERROR;
      });
  },
});

export default signUpSlice.reducer;
