import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import { apiFeedback } from "../../axiosCommon";
import { apiUrl } from "../../constants/apiUrl";

const initialStates = {
    loginData: [],
    error: {},
    loading: false,
    relationListData: [],
    receivedFeedback: [],
    receivedFeedsOnSkillName: [],
    pendingFeedback: [],
    giveFeedbackData: [],
    submitFeedbackReqData: [],
    saveFeedbackReqData: [],
    relationListData: [],
    topSkillsData: [],
    overallFeedbackSummaryData: [],
    getAllFeedsGivenByCandidateData: [],
    cancelFeedbackReqData: null,
    getFeedbackSummaryData: null,
};

/**
 * @param {getReceivedFeedback}
 */
export const getReceivedFeedback = () =>
    async (dispatch) => {
        try {
            dispatch(feedbackSetState([{ key: "loading", value: true }]));
            const response = await apiFeedback.get(apiUrl.GET_RECEIVED_FEEDS + "?page=1&count=500", null);
            if (response) {
                dispatch(
                    feedbackSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "receivedFeedback", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(feedbackSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {getReceivedFeedsOnSkillName}
 */
export const getReceivedFeedsOnSkillName = (payload) =>
    async (dispatch) => {
        try {
            dispatch(feedbackSetState([{ key: "loading", value: true }]));
            const response = await apiFeedback.post(apiUrl.GET_RECEIVED_FEEDS_ON_SKILL_NAME + "?page=1&count=500", payload);
            if (response) {
                dispatch(
                    feedbackSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "receivedFeedsOnSkillName", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(feedbackSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {getPendingFeedback}
 */
export const getPendingFeedback = () =>
    async (dispatch) => {
        try {
            dispatch(feedbackSetState([{ key: "loading", value: true }]));
            const response = await apiFeedback.get(apiUrl.GET_PENDING_FEEDBACK + "?page=1&count=10", null);
            if (response) {
                dispatch(
                    feedbackSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "pendingFeedback", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(feedbackSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {cancelFeedbackReq}
 */
export const cancelFeedbackReq = (data) =>
    async (dispatch) => {
        try {
            dispatch(feedbackSetState([{ key: "loading", value: true }]));
            const response = await apiFeedback.post(apiUrl.CANCEL_FEEDBACK_REQUEST, data);
            if (response) {
                dispatch(
                    feedbackSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "cancelFeedbackReqData", value: response?.data },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(feedbackSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {relationListApi}
 */
export const relationListApi = () =>
    async (dispatch) => {
        try {
            dispatch(feedbackSetState([{ key: "loading", value: true }]));
            const response = await apiFeedback.post(apiUrl.SELECT_RELATION_WITH_FEEDBACK_GIVER);
            if (response) {
                dispatch(
                    feedbackSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "relationListData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(feedbackSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {saveFeedbackReqApi}
 */
export const saveFeedbackReqApi = (data) =>
    async (dispatch) => {
        try {
            dispatch(feedbackSetState([{ key: "loading", value: true }]));
            const response = await apiFeedback.post(apiUrl.SAVE_FEEDBACK_REQUEST, data);
            if (response) {
                dispatch(
                    feedbackSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "saveFeedbackReqData", value: response?.data },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(feedbackSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {submitFeedbackReqApi}
 */
export const submitFeedbackReqApi = (data) =>
    async (dispatch) => {
        try {
            dispatch(feedbackSetState([{ key: "loading", value: true }]));
            const response = await apiFeedback.post(apiUrl.SUBMIT_FEEDBACK_REQUEST, data);
            if (response) {
                dispatch(
                    feedbackSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "submitFeedbackReqData", value: response?.data },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(feedbackSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {getFeedbackFromOtherUserApi}
 */
export const getFeedbackFromOtherUserApi = (data) =>
    async (dispatch) => {
        try {
            dispatch(feedbackSetState([{ key: "loading", value: true }]));
            const response = await apiFeedback.get(apiUrl.GET_FEEDBACK_FROM_OTHER_USER + "?page=1&count=500", null);
            if (response) {
                dispatch(
                    feedbackSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "giveFeedbackData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(feedbackSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {getOverallFeedbackSummaryApi}
 */
export const getOverallFeedbackSummaryApi = (data) =>
    async (dispatch) => {
        try {
            dispatch(feedbackSetState([{ key: "loading", value: true }]));
            const response = await apiFeedback.get(apiUrl.GET_OVERALL_FEEDBACK_SUMMARY + "?page=1&count=500", null);
            if (response) {
                dispatch(
                    feedbackSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "overallFeedbackSummaryData", value: response?.data?.["overall average"] },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(feedbackSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {getTopSkillsApi}
 */
export const getTopSkillsApi = (data) =>
    async (dispatch) => {
        try {
            dispatch(feedbackSetState([{ key: "loading", value: true }]));
            const response = await apiFeedback.get(apiUrl.GET_TOP_SKILLS + "?page=1&count=500", null);
            if (response) {
                dispatch(
                    feedbackSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "topSkillsData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(feedbackSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {getFeedbackSummaryApi}
 */
export const getFeedbackSummaryApi = (data) =>
    async (dispatch) => {
        try {
            dispatch(feedbackSetState([{ key: "loading", value: true }]));
            const response = await apiFeedback.get(apiUrl.GET_FEEDBACK_SUMMARY + "?page=1&count=500", null);
            if (response) {
                dispatch(
                    feedbackSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "getFeedbackSummaryData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(feedbackSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

export const getAllFeedsGivenByCandidateApi = (data) =>
    async (dispatch) => {
        try {
            dispatch(feedbackSetState([{ key: "loading", value: true }]));
            const response = await apiFeedback.get(apiUrl.GET_ALL_FEEDS_GIVEN_BY_CANDIDATE + "?page=1&count=500", null);
            if (response) {
                dispatch(
                    feedbackSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "getAllFeedsGivenByCandidateData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(feedbackSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };



// ** Create Slice
/**
 * @param {feedbackSlice}
 */
const feedbackSlice = createSlice({
    name: "feedback",
    initialState: initialStates,
    reducers: {
        feedbackSetState: (state, { payload }) => {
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

export const { feedbackSetState } = feedbackSlice.actions;

const { reducer } = feedbackSlice;

export default reducer;
