import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import { feedbackByExperts } from "../../axiosCommon";
import { apiUrl } from "../../constants/apiUrl";

const initialStates = {
  loading: false,
  feedbackDetails: null,
};

/**
 * @param {getFeedback}
 */
export const getFeedback = (payload) => async (dispatch) => {
  try {
    dispatch(feedbackByExpertsState([{ key: "loading", value: true }]));
    const response = await feedbackByExperts.post(
      apiUrl.GET_FEEDBACK_BY_ID,
      payload
    );
    if (response) {
        dispatch(
          feedbackByExpertsState([
            {
              key: "feedbackDetails",
              value: JSON.parse(response.data.response.feedback),
            },
          ])
        );
    }
    dispatch(feedbackByExpertsState([{ key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(feedbackByExpertsState([{ key: "loading", value: false }]));
  }
};

// ** Create Slice
/**
 * @param {feedbackByExpertsSlice}
 */
const feedbackByExpertsSlice = createSlice({
  name: "feedbackByExperts",
  initialState: initialStates,
  reducers: {
    feedbackByExpertsState: (state, { payload }) => {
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

export const { feedbackByExpertsState } = feedbackByExpertsSlice.actions;

const { reducer } = feedbackByExpertsSlice;

export default reducer;
