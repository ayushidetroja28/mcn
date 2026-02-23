import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import { apiManagementToken, apiMeetingOperation } from "../../axiosCommon";

const initialStates = {
    error: {},
    loading: false,
    postMeetingOperationData: null,
    getMeetingOperationData: [],
    roomData: null,
    generateManagementTokenData: null,
    getMeetingOperationIDData: null,
    putMeetingOperationData: null,
    putParticipantOperationData: null,
    startRecordingData: null,
    stopRecordingData: null,
    portParticipantInviteData: null,
};

/**
 * @param {postMeetingOperationAPI}
 */
export const postMeetingOperationAPI = (data) =>
    async (dispatch) => {
        try {
            dispatch(tokenSetState([{ key: "loading", value: true }]));
            const response = await apiMeetingOperation.post(`/meeting_operations`, data);
            if (response) {
                dispatch(
                    tokenSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "postMeetingOperationData", value: response?.data },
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
 * @param {generateManagementTokenAPI}
 */
export const generateManagementTokenAPI = (data) =>
    async (dispatch) => {

        try {
            dispatch(tokenSetState([{ key: "loading", value: true }]));
            const response = await apiManagementToken.get(`/generate_management_token`, null);
            if (response) {
                dispatch(
                    tokenSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "generateManagementTokenData", value: response?.data },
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
 * @param {startRecordingAPI}
 */
export const startRecordingAPI = (payload) =>
    async (dispatch) => {

        try {
            dispatch(tokenSetState([{ key: "loading", value: true }]));
            const response = await apiManagementToken.post(`/start_recording`, payload);
            if (response) {
                dispatch(
                    tokenSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "startRecordingData", value: response?.data },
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
 * @param {stopRecordingAPI}
 */
export const stopRecordingAPI = (payload) =>
    async (dispatch) => {

        try {
            dispatch(tokenSetState([{ key: "loading", value: true }]));
            const response = await apiManagementToken.post(`/stop_recording`, payload);
            if (response) {
                dispatch(
                    tokenSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "stopRecordingData", value: response?.data },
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
 * @param {getMeetingOperationAPI}
 */
export const getMeetingOperationAPI = ({ params }) =>
    async (dispatch) => {
        try {
            dispatch(tokenSetState([{ key: "loading", value: true }]));
            const response = await apiMeetingOperation.get(`/meeting_operations${params}`, null);
            if (response) {

                dispatch(
                    tokenSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "getMeetingOperationData", value: response?.data?.statusCode === 200 ? response?.data?.response : [] },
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
 * @param {putMeetingOperationAPI}
 */
export const putMeetingOperationAPI = (payload) =>
    async (dispatch) => {
        try {
            dispatch(tokenSetState([{ key: "loading", value: true }]));
            const response = await apiMeetingOperation.put(`/meeting_operations`, payload);
            if (response) {
                dispatch(
                    tokenSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "putMeetingOperationData", value: response?.data?.status === 200 ? response?.data?.response : [] },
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
 * @param {putParticipantOperationAPI}
 */
export const putParticipantOperationAPI = (payload) =>
    async (dispatch) => {
        try {
            dispatch(tokenSetState([{ key: "loading", value: true }]));
            const response = await apiMeetingOperation.put(`/participant_operations`, payload);
            if (response) {
                dispatch(
                    tokenSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "putParticipantOperationData", value: response?.data?.status === 200 ? response?.data?.response : [] },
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
 * @param {postParticipantInviteAPI}
 */
export const postParticipantInviteAPI = (payload) =>
    async (dispatch) => {
        try {
            dispatch(tokenSetState([{ key: "loading", value: true }]));
            const response = await apiMeetingOperation.post(`/participant_operations`, payload);
            if (response) {
                dispatch(
                    tokenSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "portParticipantInviteData", value: response?.data?.status === 200 ? response?.data?.response : [] },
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
 * @param {getMeetingOperationIDAPI}
 */
export const getMeetingOperationIDAPI = ({ params }) =>
    async (dispatch) => {
        try {
            dispatch(tokenSetState([{ key: "loading", value: true }]));
            const response = await apiMeetingOperation.get(`/meeting_operations${params}`, null);
            if (response) {
                dispatch(
                    tokenSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "getMeetingOperationIDData", value: response?.data?.statusCode === 200 ? response?.data?.response : [] },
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
 * @param {meetingOpSlice}
 */
const meetingOpSlice = createSlice({
    name: "meetingOperation",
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

export const { tokenSetState } = meetingOpSlice.actions;

const { reducer } = meetingOpSlice;

export default reducer;
