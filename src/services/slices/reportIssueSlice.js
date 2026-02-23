import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import { api } from "../../axiosCommon";

const initialStates = {
  loading: true,
  error: {},
  issueImage: "",
  issueLocation: "",
};

/**
 * @param {setImageAndUrl}
 */
export const setImageAndUrl = (payload) => async (dispatch) => {
  dispatch(
    reportIssueSetState([
      { key: "issueImage", value: payload.image },
      { key: "issueLocation", value: payload.location },
    ])
  );
};

/**
 * @param {createIssue}
 */
export const createIssue = (payload) => async (dispatch) => {
  try {
    dispatch(reportIssueSetState([{ key: "loading", value: true }]));
    const response = await api.post("/report-issue", payload);
    dispatch(reportIssueSetState([{ key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(reportIssueSetState([{ key: "loading", value: false }]));
  }
};

// ** Create Slice
/**
 * @param {reportIssueSlice}
 */
const reportIssueSlice = createSlice({
  name: "reportIssue",
  initialState: initialStates,
  reducers: {
    reportIssueSetState: (state, { payload }) => {
      if (Array.isArray(payload)) {
        for (const obj of payload) {
          _.set(state, obj.key, obj.value);
        }
      } else {
        _.set(state, payload.key, payload.value);
      }
    },
  },
});

export const { reportIssueSetState } = reportIssueSlice.actions;

const { reducer } = reportIssueSlice;

export default reducer;
