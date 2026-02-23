import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../../axiosCommon";
import { status } from "../../constants";

export const gettechnicalSkills = createAsyncThunk(
  "technicalSkills",
  async (headers) => {
    const response = await api.get("/skill",
      headers
    );
    return response.data;
  }
);

const technicalSkillsSlice = createSlice({
  name: "technicalSkills",
  initialState: {
    data: {},
    status: status.IDLE,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(gettechnicalSkills.pending, (state) => {
        state.status = status.LOADING;
      })
      .addCase(gettechnicalSkills.fulfilled, (state, action) => {
        state.status = status.SUCCESS;
        state.data = action.payload;
      })
      .addCase(gettechnicalSkills.rejected, (state) => {
        state.status = status.ERROR;
      });
  },
});

export default technicalSkillsSlice.reducer;