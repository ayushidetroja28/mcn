import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import { api, apiFeedback, apiUserProfile, mcnProfileapi } from "../../axiosCommon";

const initialStates = {
    error: {},
    loading: false,
    professionalData: {},
    postProfessionalData: {},
    addTimeSlotsData: {},
    getTimeSlotsData: {}
};

/**
* @param {getProfessionalProfileAPI}
*/
export const getProfessionalProfileAPI = (data) =>
    async (dispatch) => {
        try {
            dispatch(professionalSetState([{ key: "loading", value: true }]));
            const response = await apiUserProfile.get("/get_professionals", null);
            if (response) {
                dispatch(
                    professionalSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "professionalData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(professionalSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {getTimeSlotsAPI}
*/
export const getTimeSlotsAPI = (data) =>
    async (dispatch) => {
        try {
            dispatch(professionalSetState([{ key: "loading", value: true }]));
            const response = await apiUserProfile.get("/add_slots", null);
            if (response) {
                dispatch(
                    professionalSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "getTimeSlotsData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(professionalSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {addTimeSlotsAPI}
*/
export const addTimeSlotsAPI = (data) =>
    async (dispatch) => {
        try {
            dispatch(professionalSetState([{ key: "loading", value: true }]));
            const response = await apiUserProfile.post("/add_slots", data);
            if (response) {
                dispatch(
                    professionalSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "addTimeSlotsData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(professionalSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {postProfessionalProfileAPI}
*/
export const postProfessionalProfileAPI = (data) =>
    async (dispatch) => {
        try {
            dispatch(professionalSetState([{ key: "loading", value: true }]));
            const response = await apiUserProfile.post("/create_professionals", data);
            if (response) {
                dispatch(
                    professionalSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "postProfessionalData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(professionalSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };


// ** Create Slice
/**
 * @param {professionalSlice}
 */
const professionalSlice = createSlice({
    name: "professional",
    initialState: initialStates,
    reducers: {
        professionalSetState: (state, { payload }) => {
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

export const { professionalSetState } = professionalSlice.actions;

const { reducer } = professionalSlice;

export default reducer;
