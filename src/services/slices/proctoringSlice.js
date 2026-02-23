import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import { apiProctor } from "../../axiosCommon";

const initialStates = {
    addProctoringData: null,
    getProctoringData: null,
    getProctoringResultData: null,
    error: {},
    loading: false,
};

/**
* @param {addProctoringAPI}
*/
export const addProctoringAPI = (payload) =>
    async (dispatch) => {
        try {
            const response = await apiProctor.post(`/violations`, payload);
            if (response) {
                dispatch(
                    proctoringSetState([
                        { key: "error", value: {} },
                        { key: "addProctoringData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(proctoringSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {getProctoringAPI}
*/
export const getProctoringAPI = ({ test_session_id }) =>
    async (dispatch) => {
        try {
            const response = await apiProctor.get(`/violations/${test_session_id}`, null);
            if (response) {
                dispatch(
                    proctoringSetState([
                        { key: "error", value: {} },
                        { key: "getProctoringData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(proctoringSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };


// ** Create Slice
/**
 * @param {proctoringSlice}
 */
const proctoringSlice = createSlice({
    name: "proctoring",
    initialState: initialStates,
    reducers: {
        proctoringSetState: (state, { payload }) => {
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

export const { proctoringSetState } = proctoringSlice.actions;

const { reducer } = proctoringSlice;

export default reducer;
