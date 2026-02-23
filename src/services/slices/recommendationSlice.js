import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import { apiRecommendation } from "../../axiosCommon";
import { apiUrl } from "../../constants/apiUrl";

const initialStates = {
    loginData: [],
    error: {},
    loading: false,
    relationListData: [],
    receivedRecommendation: [],
    pendingRecommendation: [],
    giveRecommendationData: [],
    submitRecommendationReqData: [],
    saveRecommendationReqData: [],
    relationListData: [],
    topSkillsData: [],
    overallRecommendationSummaryData: [],
    sentimentData: [],
    givenRecommendationData: [],
    cancelRecommendationReqData: null,
    updateRecommendationData: null,
};

/**
 * @param {getReceivedRecommendation}
 */
export const getReceivedRecommendation = () =>
    async (dispatch) => {
        try {
            dispatch(recommendationSetState([{ key: "loading", value: true }]));
            const response = await apiRecommendation.get(apiUrl.GET_RECEIVED_RECOMMENDATION + "?page=1&count=500", null);
            if (response) {
                dispatch(
                    recommendationSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "receivedRecommendation", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(recommendationSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {updateRecommendation}
 */
export const updateRecommendation = (payload) =>
    async (dispatch) => {
        try {
            dispatch(recommendationSetState([{ key: "loading", value: true }]));
            const response = await apiRecommendation.post(apiUrl.UPDATE_SHOW_IN_PROFILE, payload);
            if (response) {
                dispatch(
                    recommendationSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "updateRecommendationData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(recommendationSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {getPendingRecommendation}
 */
export const getPendingRecommendation = () =>
    async (dispatch) => {
        try {
            dispatch(recommendationSetState([{ key: "loading", value: true }]));
            const response = await apiRecommendation.get(apiUrl.GET_PENDING_RECOMMENDATION + "?page=1&count=10", null);
            if (response) {
                dispatch(
                    recommendationSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "pendingRecommendation", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(recommendationSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {cancelRecommendationReq}
 */
export const cancelRecommendationReq = (data) =>
    async (dispatch) => {
        try {
            dispatch(recommendationSetState([{ key: "loading", value: true }]));
            const response = await apiRecommendation.post(apiUrl.UPDATE_RECOMMENDATION_REQUEST, data);
            if (response) {
                dispatch(
                    recommendationSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "cancelRecommendationReqData", value: response?.data },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(recommendationSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {relationListApi}
 */
export const relationListApi = () =>
    async (dispatch) => {
        try {
            dispatch(recommendationSetState([{ key: "loading", value: true }]));
            const response = await apiRecommendation.post(apiUrl.SELECT_RELATION);
            if (response) {
                dispatch(
                    recommendationSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "relationListData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(recommendationSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {saveRecommendationReqApi}
 */
export const saveRecommendationReqApi = (data) =>
    async (dispatch) => {
        try {
            dispatch(recommendationSetState([{ key: "loading", value: true }]));
            const response = await apiRecommendation.post(apiUrl.SAVE_RECOMMENDATION_REQUEST, data);
            if (response) {
                dispatch(
                    recommendationSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "saveRecommendationReqData", value: response?.data },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(recommendationSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {submitRecommendationReqApi}
 */
export const submitRecommendationReqApi = (data) =>
    async (dispatch) => {
        try {
            dispatch(recommendationSetState([{ key: "loading", value: true }]));
            const response = await apiRecommendation.post(apiUrl.SUBMIT_RECOMMENDATION_REQUEST, data);
            if (response) {
                dispatch(
                    recommendationSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "submitRecommendationReqData", value: response?.data },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(recommendationSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {getRecommendationFromOtherUserApi}
 */
export const getRecommendationFromOtherUserApi = (data) =>
    async (dispatch) => {
        try {
            dispatch(recommendationSetState([{ key: "loading", value: true }]));
            const response = await apiRecommendation.get(apiUrl.GET_RECOMMENDATION_FROM_OTHER_USERS + "?page=1&count=500", null);
            if (response) {
                dispatch(
                    recommendationSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "giveRecommendationData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(recommendationSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {getOverallRecommendationSummaryApi}
 */
export const getOverallRecommendationSummaryApi = (data) =>
    async (dispatch) => {
        try {
            dispatch(recommendationSetState([{ key: "loading", value: true }]));
            const response = await apiRecommendation.get(apiUrl.GET_ALL_COUNTS + "?page=1&count=10", null);
            if (response) {
                dispatch(
                    recommendationSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "overallRecommendationSummaryData", value: response?.data },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(recommendationSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {getSentimentApi}
 */
export const getSentimentApi = (data) =>
    async (dispatch) => {
        try {
            dispatch(recommendationSetState([{ key: "loading", value: true }]));
            const response = await apiRecommendation.get(apiUrl.GET_SENTIMENT_PERCENTAGE, null);
            if (response) {
                dispatch(
                    recommendationSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "sentimentData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(recommendationSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

export const getGivenRecommendationApi = (data) =>
    async (dispatch) => {
        try {
            dispatch(recommendationSetState([{ key: "loading", value: true }]));
            const response = await apiRecommendation.get(apiUrl.GET_GIVEN_RECOMMENDATION + "?page=1&count=10", null);
            if (response) {
                dispatch(
                    recommendationSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "givenRecommendationData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(recommendationSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };



// ** Create Slice
/**
 * @param {recommendationSlice}
 */
const recommendationSlice = createSlice({
    name: "recommendation",
    initialState: initialStates,
    reducers: {
        recommendationSetState: (state, { payload }) => {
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

export const { recommendationSetState } = recommendationSlice.actions;

const { reducer } = recommendationSlice;

export default reducer;
