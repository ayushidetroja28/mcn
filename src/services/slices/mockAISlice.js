import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import { apiGeneralFeedback, apiMockInterview } from "../../axiosCommon";

const initialStates = {
  error: {},
  loading: false,
  getSkillFromResumeData: null,
  startMockInterviewData: null,
  submitMockInterviewData: null,
};

/**
* @param {getSkillFromResumeAPI}
*/
export const getSkillFromResumeAPI = (payload) => async (dispatch) => {
  try {
    dispatch(mockAISetState([{ key: "loading", value: true }]));
    const response = await apiMockInterview.post("/interview/start", payload);
    if (response) {
      dispatch(mockAISetState([
        { key: "loading", value: false },
        { key: "error", value: {} },
        { key: "getSkillFromResumeData", value: response?.data },
      ]));
    }
    return response;
  } catch (error) {
    dispatch(mockAISetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
* @param {startMockInterviewAPI}
*/
export const startMockInterviewAPI = (payload) => async (dispatch) => {
  try {
    dispatch(mockAISetState([{ key: "loading", value: true }]));
    const response = await apiMockInterview.post("/interview/start", payload);
    if (response) {
      dispatch(mockAISetState([
        { key: "loading", value: false },
        { key: "error", value: {} },
        { key: "startMockInterviewData", value: response?.data },
      ]));
    }
    return response;
  } catch (error) {
    dispatch(mockAISetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
* @param {submitMockInterviewAPI}
*/
export const submitMockInterviewAPI = (payload) => async (dispatch) => {
  try {
    dispatch(mockAISetState([{ key: "loading", value: true }]));
    const response = await apiMockInterview.post("/interview/answer", payload);
    if (response) {
      dispatch(mockAISetState([
        { key: "loading", value: false },
        { key: "error", value: {} },
        { key: "submitMockInterviewData", value: response?.data },
      ]));
    }
    return response;
  } catch (error) {
    dispatch(mockAISetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
* @param {submitGeneralFeedbackAPI}
*/
export const submitGeneralFeedbackAPI = (payload) => async (dispatch) => {
  try {
    dispatch(mockAISetState([{ key: "loading", value: true }]));
    const response = await apiGeneralFeedback.post("/feedbacks", payload);
    if (response) {
      dispatch(mockAISetState([
        { key: "loading", value: false },
        { key: "error", value: {} },
        { key: "submitGeneralFeedbackData", value: response?.data },
      ]));
    }
    return response;
  } catch (error) {
    dispatch(mockAISetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};


// ** Create Slice
/**
 * @param {mockAISlice}
 */
const mockAISlice = createSlice({
  name: "mockAI",
  initialState: initialStates,
  reducers: {
    mockAISetState: (state, { payload }) => {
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

export const { mockAISetState } = mockAISlice.actions;

const { reducer } = mockAISlice;

export default reducer;
