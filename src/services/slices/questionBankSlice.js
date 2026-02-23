import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import { api } from "../../axiosCommon";
// import { toast } from "react-toastify";

const initialStates = {
  loading: false,
  error: {},
  postQuestionBankData: "",
  putQuestionBankData: "",
  deleteQuestionBankData: "",
  getQuestionBankData: "",
  singleQuestionBankData: "",
};


/**
 * @param {postQuestionBankAPI}
 */
export const postQuestionBankAPI = (payload) => async (dispatch) => {

  try {
    dispatch(questionBankSetState([{ key: "loading", value: true }]));
    const response = await api.post(`/question_bank`, payload);
    if (response) {
      dispatch(
        questionBankSetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          { key: "postQuestionBankData", value: response },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(questionBankSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
 * @param {putQuestionBankAPI}
 */
export const putQuestionBankAPI = (payload) => async (dispatch) => {
  try {
    dispatch(questionBankSetState([{ key: "loading", value: true }]));
    const response = await api.put(`/question_bank`, payload);
    if (response) {
      dispatch(
        questionBankSetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          { key: "putQuestionBankData", value: response },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(questionBankSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
 * @param {deleteQuestionBankAPI}
 */
export const deleteQuestionBankAPI = ({ id }) => async (dispatch) => {
  try {
    dispatch(questionBankSetState([{ key: "loading", value: true }]));
    const response = await api.delete(`/question_bank` + `?id=${id}`,
      null
    );
    if (response) {
      dispatch(
        questionBankSetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          { key: "deleteQuestionBankData", value: response },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(questionBankSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
 * @param {getQuestionBankAPI}
 */
export const getQuestionBankAPI = () => async (dispatch) => {
  try {
    dispatch(questionBankSetState([{ key: "loading", value: true }]));
    const response = await api.get(`/question_bank` + `?page=1&count=150`,
      null
    );
    if (response) {
      dispatch(
        questionBankSetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          { key: "getQuestionBankData", value: response?.data?.response },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(questionBankSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};


/**
 * @param {getSingleQuestionBankAPI}
 */
export const getSingleQuestionBankAPI = ({ id }) =>
  async (dispatch) => {
    try {
      dispatch(questionBankSetState([{ key: "loading", value: true }]));
      const response = await api.get(`/question_bank` + `?id=${id}`,
        null
      );
      if (response) {

        dispatch(
          questionBankSetState([
            { key: "loading", value: false },
            { key: "error", value: {} },
            { key: "singleQuestionBankData", value: response?.data?.response?.[0] },
          ])
        );
      }
      return response;
    } catch (error) {
      dispatch(questionBankSetState([{ key: "loading", value: false }]));
      return error?.response?.data;
    }
  };


/**
 * @param {setSingleQuestionBankData}
 */
export const setSingleQuestionBankData = () =>
  async (dispatch) => {
    dispatch(
      questionBankSetState([{ key: "singleQuestionBankData", value: '' }])
    );
  };


// ** Create Slice
/**
 * @param {questionBankSlice}
 */
const questionBankSlice = createSlice({
  name: "questionBank",
  initialState: initialStates,
  reducers: {
    questionBankSetState: (state, { payload }) => {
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

export const { questionBankSetState } = questionBankSlice.actions;

const { reducer } = questionBankSlice;

export default reducer;
