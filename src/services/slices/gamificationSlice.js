import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import { api, apiAuth, apiFeedback, apiGamification, apiRegister, mcnProfileapi } from "../../axiosCommon";

const initialStates = {
    error: {},
    loading: false,
    getALLBadgeData: [],
    getLedgerData: {},
};

/**
* @param {getALLBadgeAPI}
*/
export const getALLBadgeAPI = (data) =>
    async (dispatch) => {
        try {
            dispatch(gamificationSetState([{ key: "loading", value: true }]));
            const response = await apiGamification.get("/gamification", null);
            if (response) {
                dispatch(
                    gamificationSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "getALLBadgeData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(gamificationSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {getLedgerAPI}
*/
export const getLedgerAPI = (data) =>
    async (dispatch) => {
        try {
            dispatch(gamificationSetState([{ key: "loading", value: true }]));
            const response = await apiGamification.get("/gamification/ledger", null);
            if (response) {
                dispatch(
                    gamificationSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "getLedgerData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(gamificationSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

// ** Create Slice
/**
 * @param {authSlice}
 */
const authSlice = createSlice({
    name: "gamification",
    initialState: initialStates,
    reducers: {
        gamificationSetState: (state, { payload }) => {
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

export const { gamificationSetState } = authSlice.actions;

const { reducer } = authSlice;

export default reducer;
