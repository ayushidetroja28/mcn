import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import { apiFeedback, tokenAPI } from "../../axiosCommon";
import { apiUrl } from "../../constants/apiUrl";

const initialStates = {
    error: {},
    loading: false,
    rewardUserForTaskCompletionData: null,
    makeTokenTransactionData: null,
    getTransactionHistoryData: null,
    getTokenTransactionsData: null,
};

/**
 * @param {rewardUserForTaskCompletionApi}
 */
export const rewardUserForTaskCompletionApi = (data) =>
    async (dispatch) => {
        try {
            dispatch(tokenSetState([{ key: "loading", value: true }]));
            const response = await tokenAPI.post(`/reward_user_for_task_completion`, data);
            if (response) {
                dispatch(
                    tokenSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "rewardUserForTaskCompletionData", value: response?.data },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(tokenSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {getTokenForTaskApi}
 */
export const getTokenForTaskApi = (data) =>
    async (dispatch) => {
        try {
            dispatch(tokenSetState([{ key: "loading", value: true }]));
            const response = await tokenAPI.post(`/get_tokens_required_for_tasks`, data);
            if (response) {
                dispatch(
                    tokenSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "getTokenForTaskData", value: response?.data },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(tokenSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {getTokenTransactionsApi}
 */
export const getTokenTransactionsApi = (data) =>
    async (dispatch) => {
        try {
            dispatch(tokenSetState([{ key: "loading", value: true }]));
            const response = await tokenAPI.get(`/get_user_token_transactions`, null);
            if (response) {
                dispatch(
                    tokenSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "getTokenTransactionsData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(tokenSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {getTransactionHistoryApi}
 */
export const getTransactionHistoryApi = (data) =>
    async (dispatch) => {
        try {
            dispatch(tokenSetState([{ key: "loading", value: true }]));
            const response = await tokenAPI.get(`/transaction_history`, null);
            if (response) {
                dispatch(
                    tokenSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "getTransactionHistoryData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(tokenSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };


// ** Create Slice
/**
 * @param {tokenSlice}
 */
const tokenSlice = createSlice({
    name: "token",
    initialState: initialStates,
    reducers: {
        tokenSetState: (state, { payload }) => {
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

export const { tokenSetState } = tokenSlice.actions;

const { reducer } = tokenSlice;

export default reducer;
