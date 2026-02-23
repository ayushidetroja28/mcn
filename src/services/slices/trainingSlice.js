import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import { api, feedbackByExperts, submitTrainingAPI, trainingDiscussionAPI } from "../../axiosCommon";
import { apiUrl } from "../../constants/apiUrl";

const initialStates = {
  error: {},
  loading: false,
  getTrainingListData: [],
  getSingleTrainingData: {},
  getTrainingOperationData: [],
  getSingleTrainingOperationData: [],
  putTrainingOperationData: {},
  postTrainingOperationData: {},
  getFeedbackByTrainingIDData: [],
  submitFeedbackByTrainingIDData: [],
  addTrainingNotesData: [],
  getTrainingNotesData: [],
  updateTrainingNotesData: [],
  deleteTrainingNotesData: [],
  addTrainingCommentData: [],
  addTrainingDiscussionData: [],
  getTrainingDiscussionData: [],
  getSingleTrainingQuestionData: [],
  getRecommendationTrainingData: [],
  getRecommendationTrainingPagination: null,
  tryYourSelf: false,
};

/**
 * @param {getRecommendationTrainingApi}
 */
export const getRecommendationTrainingApi = ({ activity }) => async (dispatch) => {
  try {
    dispatch(trainingSetState([{ key: "loading", value: true }]));
    const response = await submitTrainingAPI.get(`/${activity}/recommendations`, null);
    if (response) {
      dispatch(
        trainingSetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          { key: "getRecommendationTrainingData", value: response?.data?.response?.items },
          { key: "getRecommendationTrainingPagination", value: response?.data?.response?.pagination },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(trainingSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
 * @param {getTrainingListApi}
 */
export const getTrainingListApi = (payload) => async (dispatch) => {
  try {
    dispatch(trainingSetState([{ key: "loading", value: true }]));
    const response = await api.post(
      apiUrl.GET_TRAINING + "?page=1&count=500",
      payload
    );
    if (response) {
      dispatch(
        trainingSetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          { key: "getTrainingListData", value: response?.data?.response },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(trainingSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};
/**
 * @param {getSingleTrainingApi}
 */
export const getSingleTrainingApi =
  ({ id }) =>
    async (dispatch) => {
      try {
        dispatch(trainingSetState([{ key: "loading", value: true }]));
        const response = await api.get(apiUrl.GET_TRAINING + `?id=${id}`, null);
        if (response) {
          dispatch(
            trainingSetState([
              { key: "loading", value: false },
              { key: "error", value: {} },
              {
                key: "getSingleTrainingData",
                value: response?.data?.response?.[0],
              },
            ])
          );
        }
        return response;
      } catch (error) {
        dispatch(trainingSetState([{ key: "loading", value: false }]));
        return error?.response?.data;
      }
    };

/**
 * @param {getFeedbackByTrainingIDApi}
 */
export const getFeedbackByTrainingIDApi =
  ({ id }) =>
    async (dispatch) => {
      try {
        dispatch(trainingSetState([{ key: "loading", value: true }]));
        const response = await feedbackByExperts.get("/get_feedbacks_by_training_id" + `?id=${id}`, null);
        if (response) {
          dispatch(
            trainingSetState([
              { key: "loading", value: false },
              { key: "error", value: {} },
              {
                key: "getFeedbackByTrainingIDData",
                value: response?.data?.response,
              },
            ])
          );
        }
        return response;
      } catch (error) {
        dispatch(trainingSetState([{ key: "loading", value: false }]));
        return error?.response?.data;
      }
    };

/**
 * @param {submitFeedbackByTrainingIDApi}
 */
export const submitFeedbackByTrainingIDApi =
  (data) =>
    async (dispatch) => {
      try {
        dispatch(trainingSetState([{ key: "loading", value: true }]));
        const response = await feedbackByExperts.post("/save_feedback_from_user", data);
        if (response) {
          dispatch(
            trainingSetState([
              { key: "loading", value: false },
              { key: "error", value: {} },
              {
                key: "submitFeedbackByTrainingIDData",
                value: response?.data?.response,
              },
            ])
          );
        }
        return response;
      } catch (error) {
        dispatch(trainingSetState([{ key: "loading", value: false }]));
        return error?.response?.data;
      }
    };

/**
 * @param {submitFeedbackByTrainingSectionApi}
 */
export const submitFeedbackByTrainingSectionApi =
  (data) =>
    async (dispatch) => {
      try {
        dispatch(trainingSetState([{ key: "loading", value: true }]));
        const response = await feedbackByExperts.post("/trainings/feedbacks", data);
        if (response) {
          dispatch(
            trainingSetState([
              { key: "loading", value: false },
              { key: "error", value: {} },
              {
                key: "submitFeedbackByTrainingIDData",
                value: response?.data?.response,
              },
            ])
          );
        }
        return response;
      } catch (error) {
        dispatch(trainingSetState([{ key: "loading", value: false }]));
        return error?.response?.data;
      }
    };

/**
 * @param {postTrainingOperationApi}
 */
export const postTrainingOperationApi = (payload) => async (dispatch) => {
  try {
    dispatch(trainingSetState([{ key: "loading", value: true }]));
    const response = await submitTrainingAPI.post(
      apiUrl.TRAINING_OPERATION,
      payload
    );
    if (response) {
      dispatch(
        trainingSetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          { key: "postTrainingOperationData", value: response?.data?.response },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(trainingSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
 * @param {putTrainingOperationApi}
 */
export const putTrainingOperationApi = (payload) => async (dispatch) => {
  try {
    // dispatch(trainingSetState([{ key: "loading", value: true }]));
    const response = await submitTrainingAPI.put(
      apiUrl.TRAINING_OPERATION,
      payload
    );
    if (response) {
      dispatch(
        trainingSetState([
          { key: "error", value: {} },
          { key: "putTrainingOperationData", value: response?.data?.response },
        ])
      );
    }
    return response;
  } catch (error) {
    // dispatch(trainingSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
 * @param {getSingleTrainingOperationApi}
 */
export const getSingleTrainingOperationApi = (id) => async (dispatch) => {
  try {
    dispatch(trainingSetState([{ key: "loading", value: true }]));
    const response = await submitTrainingAPI.get(
      apiUrl.TRAINING_OPERATION + "?id=" + id || "",
      null
    );
    if (response) {
      dispatch(
        trainingSetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          { key: "getSingleTrainingOperationData", value: response?.data?.response?.[0] },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(trainingSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
 * @param {getTrainingOperationApi}
 */
export const getTrainingOperationApi = (status) => async (dispatch) => {
  try {
    dispatch(trainingSetState([{ key: "loading", value: true }]));
    const response = await submitTrainingAPI.get(
      apiUrl.TRAINING_OPERATION + "?page=1&count=20&status=" + (status || ""),
      null
    );
    if (response) {
      dispatch(
        trainingSetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          { key: "getTrainingOperationData", value: response?.data?.response },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(trainingSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
 * @param {getCEPTrainingInstance}
 */
export const getCEPTrainingInstance = (payload) => async (dispatch) => {
  try {
    // dispatch(trainingSetState([{ key: "loading", value: true }]));
    const response = await submitTrainingAPI.get("/training-operations?id=146");
    // if (response) {
    //   dispatch(
    //     trainingSetState([
    //       { key: "error", value: {} },
    //       { key: "putTrainingOperationData", value: response?.data?.response },
    //     ])
    //   );
    // }
    console.log(response)
    return response;
  } catch (error) {
    // dispatch(trainingSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};


/**
* @param {getTrainingNotesAPI}
*/
export const getTrainingNotesAPI = (data) =>
  async (dispatch) => {
    try {
      dispatch(trainingSetState([{ key: "loading", value: true }]));
      const response = await trainingDiscussionAPI.get(`/get_note_by_id?training_instance_id=${data}`, null);
      if (response) {
        dispatch(
          trainingSetState([
            { key: "loading", value: false },
            { key: "error", value: {} },
            { key: "getTrainingNotesData", value: response?.data?.response },
          ])
        );
      }
      return response;
    } catch (error) {
      dispatch(trainingSetState([{ key: "loading", value: false }]));
      return error?.response?.data;
    }
  };

/**
* @param {addTrainingNotesAPI}
*/
export const addTrainingNotesAPI = (data) =>
  async (dispatch) => {
    try {
      dispatch(trainingSetState([{ key: "loading", value: true }]));
      const response = await trainingDiscussionAPI.post("/save_notes", data);
      if (response) {
        dispatch(
          trainingSetState([
            { key: "loading", value: false },
            { key: "error", value: {} },
            { key: "addTrainingNotesData", value: response?.data?.response },
          ])
        );
      }
      return response;
    } catch (error) {
      dispatch(trainingSetState([{ key: "loading", value: false }]));
      return error?.response?.data;
    }
  };

/**
* @param {updateTrainingNotesAPI}
*/
export const updateTrainingNotesAPI = (data) =>
  async (dispatch) => {
    try {
      dispatch(trainingSetState([{ key: "loading", value: true }]));
      const response = await trainingDiscussionAPI.put("/update_note", data);
      if (response) {
        dispatch(
          trainingSetState([
            { key: "loading", value: false },
            { key: "error", value: {} },
            { key: "updateTrainingNotesData", value: response?.data?.response },
          ])
        );
      }
      return response;
    } catch (error) {
      dispatch(trainingSetState([{ key: "loading", value: false }]));
      return error?.response?.data;
    }
  };

/**
* @param {deleteTrainingNotesAPI}
*/
export const deleteTrainingNotesAPI = (data) =>
  async (dispatch) => {
    try {
      dispatch(trainingSetState([{ key: "loading", value: true }]));
      const response = await trainingDiscussionAPI.delete(`/delete_note?note_id=${data}`, null);
      if (response) {
        dispatch(
          trainingSetState([
            { key: "loading", value: false },
            { key: "error", value: {} },
            { key: "deleteTrainingNotesData", value: response?.data?.response },
          ])
        );
      }
      return response;
    } catch (error) {
      dispatch(trainingSetState([{ key: "loading", value: false }]));
      return error?.response?.data;
    }
  };


/**
* @param {getTrainingDiscussionAPI}
*/
export const getTrainingDiscussionAPI = (data) =>
  async (dispatch) => {
    try {
      dispatch(trainingSetState([{ key: "loading", value: true }]));
      const response = await trainingDiscussionAPI.get(`/get_discussion_question?training_id=${data}`, null);
      if (response) {
        dispatch(
          trainingSetState([
            { key: "loading", value: false },
            { key: "error", value: {} },
            { key: "getTrainingDiscussionData", value: response?.data?.response },
          ])
        );
      }
      return response;
    } catch (error) {
      dispatch(trainingSetState([{ key: "loading", value: false }]));
      return error?.response?.data;
    }
  };

/**
* @param {addTrainingDiscussionAPI}
*/
export const addTrainingDiscussionAPI = (data) =>
  async (dispatch) => {
    try {
      dispatch(trainingSetState([{ key: "loading", value: true }]));
      const response = await trainingDiscussionAPI.post("/create_discussion_question", data);
      if (response) {
        dispatch(
          trainingSetState([
            { key: "loading", value: false },
            { key: "error", value: {} },
            { key: "addTrainingDiscussionData", value: response?.data?.response },
          ])
        );
      }
      return response;
    } catch (error) {
      dispatch(trainingSetState([{ key: "loading", value: false }]));
      return error?.response?.data;
    }
  };

/**
* @param {addTrainingCommentAPI}
*/
export const addTrainingCommentAPI = (data) =>
  async (dispatch) => {
    try {
      dispatch(trainingSetState([{ key: "loading", value: true }]));
      const response = await trainingDiscussionAPI.post("/save_discussion_comment", data);
      if (response) {
        dispatch(
          trainingSetState([
            { key: "loading", value: false },
            { key: "error", value: {} },
            { key: "addTrainingCommentData", value: response?.data?.response },
          ])
        );
      }
      return response;
    } catch (error) {
      dispatch(trainingSetState([{ key: "loading", value: false }]));
      return error?.response?.data;
    }
  };

/**
* @param {getSingleTrainingQuestion}
*/
export const getSingleTrainingQuestion = ({ id }) => async (dispatch) => {
  try {
    dispatch(trainingSetState([{ key: "loading", value: true }]));
    const response = await api.get("/training-questions?id=" + id, null);
    if (response) {
      dispatch(
        trainingSetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          { key: "getSingleTrainingQuestionData", value: response?.data?.response },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(trainingSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
* @param {setTryYourSelfAPI}
*/
export const setTryYourSelfAPI = ({ tryYourSelf }) => async (dispatch) => {
  dispatch(trainingSetState([{ key: "tryYourSelf", value: tryYourSelf }]));

};

/**
* @param {setTrainingDataEmpty}
*/
export const setTrainingDataEmpty = () => async (dispatch) => {
  dispatch(trainingSetState([{ key: "getSingleTrainingOperationData", value: [] }]));
  dispatch(trainingSetState([{ key: "getSingleTrainingData", value: null }]));

};

// ** Create Slice
/**
 * @param {trainingSlice}
 */
const trainingSlice = createSlice({
  name: "training",
  initialState: initialStates,
  reducers: {
    trainingSetState: (state, { payload }) => {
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

export const { trainingSetState } = trainingSlice.actions;

const { reducer } = trainingSlice;

export default reducer;
