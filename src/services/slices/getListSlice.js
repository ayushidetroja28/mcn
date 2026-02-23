import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { status } from "../../constants";
import { api } from "../../axiosCommon";
import { apiUrl } from "../../constants/apiUrl";

// Thunks
export const getRoles = createAsyncThunk("getList", async ({ id }) => {
  const response = await api.get(apiUrl.GET_ROLES + "&id=" + id);
  return response.data;
});

const getListSlice = createSlice({
  name: "getList",
  initialState: {
    roles: {},
    status: status.IDLE,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getRoles.pending, (state) => {
        state.status = status.LOADING;
      })
      .addCase(getRoles.fulfilled, (state, action) => {
        state.status = status.SUCCESS;
        state.roles = action.payload;
      })
      .addCase(getRoles.rejected, (state) => {
        state.status = status.ERROR;
      });
  },
});

export default getListSlice.reducer;
