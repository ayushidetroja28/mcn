import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { status } from "../../constants";
import api from "../api/httpService";
import { apiAuthBaseUrl } from "../api/config";

export const postaddNumber = createAsyncThunk("addNumber", async (payload,headers) => {
  const response = await api.post(
    apiAuthBaseUrl + "/user-registration",
    payload,headers
  );

  return response.data;
});

const addNumberSlice = createSlice({
  name: "addNumber",
  initialState: {
    data: {},
    status: status.IDLE,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(postaddNumber.pending, (state) => {
        state.status = status.LOADING;
      })
      .addCase(postaddNumber.fulfilled, (state, action) => {
        state.status = status.SUCCESS;
        state.data = action.payload;
      })
      .addCase(postaddNumber.rejected, (state) => {
        state.status = status.ERROR;
      });
  },
});

export default addNumberSlice.reducer;
