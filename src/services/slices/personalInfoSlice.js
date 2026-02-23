import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { status } from "../../constants";
import { apiUserProfile } from "../../axiosCommon";
import { apiUrl } from "../../constants/apiUrl";

// Thunks
export const postPersonalInfo = createAsyncThunk("personalInfo", async () => {
  try {
    const response = await apiUserProfile.get(apiUrl.USER_PROFILE);
    return response.data;
  } catch (error) {
    const statusCode = error?.response?.status;
    if (statusCode === 401) {
      if (window.location.search) {
        localStorage.setItem("last_path", window.location.pathname + window.location.search);
      } else {
        localStorage.setItem("last_path", window.location.pathname);
      }
      window.location = `/signin`;

    }
  }
});

const personalInfoSlice = createSlice({
  name: "personalInfo",
  initialState: {
    data: {},
    status: status.IDLE,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(postPersonalInfo.pending, (state) => {
        state.status = status.LOADING;
      })
      .addCase(postPersonalInfo.fulfilled, (state, action) => {
        state.status = status.SUCCESS;
        state.data = action.payload;
      })
      .addCase(postPersonalInfo.rejected, (state) => {
        state.status = status.ERROR;
      });
  },
});

export default personalInfoSlice.reducer;
