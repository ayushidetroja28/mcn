import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";

export const callStates = {
    CALL_UNAVAILABLE: 'CALL_UNAVAILABLE',
    CALL_AVAILABLE: 'CALL_AVAILABLE',
    CALL_REQUESTED: 'CALL_REQUESTED',
    CALL_IN_PROGRESS: 'CALL_IN_PROGRESS'
};

const initialStates = {
    localStream: null,
    callState: callStates.CALL_UNAVAILABLE,
    localCameraEnabled: true,
    localMicrophoneEnabled: true,
    screenSharingActive: false,
    groupCallActive: false,
    cameraError: null,
    groupCallStreams: [],
    message: {
        received: false,
        content: ''
    }
};

/**
* @param {setLocalStream}
*/
export const setLocalStream = (data) =>
    async (dispatch) => {
        try {
            dispatch(callSetState([{ key: "localStream", value: data }]));
        } catch (error) {
            return error?.response?.data;
        }
    };

/**
* @param {setCameraError}
*/
export const setCameraError = (data) =>
    async (dispatch) => {
        try {
            dispatch(callSetState([{ key: "cameraError", value: data }]));
        } catch (error) {
            return error?.response?.data;
        }
    };

/**
* @param {setCallState}
*/
export const setCallState = (data) =>
    async (dispatch) => {
        try {
            dispatch(callSetState([{ key: "callState", value: data }]));
        } catch (error) {
            return error?.response?.data;
        }
    };

/**
* @param {setLocalMicrophoneEnabled}
*/
export const setLocalMicrophoneEnabled = (data) =>
    async (dispatch) => {
        try {
            dispatch(callSetState([{ key: "localMicrophoneEnabled", value: data }]));
        } catch (error) {
            return error?.response?.data;
        }
    };

/**
* @param {setLocalCameraEnabled}
*/
export const setLocalCameraEnabled = (data) =>
    async (dispatch) => {
        try {
            dispatch(callSetState([{ key: "localCameraEnabled", value: data }]));
        } catch (error) {
            return error?.response?.data;
        }
    };

/**
* @param {setScreenSharingActive}
*/
export const setScreenSharingActive = (data) =>
    async (dispatch) => {
        try {
            dispatch(callSetState([{ key: "screenSharingActive", value: data }]));
        } catch (error) {
            return error?.response?.data;
        }
    };

/**
* @param {setGroupCallActive}
*/
export const setGroupCallActive = (data) =>
    async (dispatch) => {
        try {
            dispatch(callSetState([{ key: "groupCallActive", value: data }]));
        } catch (error) {
            return error?.response?.data;
        }
    };

/**
* @param {setGroupCallIncomingStreams}
*/
export const setGroupCallIncomingStreams = (data) =>
    async (dispatch) => {
        try {
            dispatch(callSetState([{ key: "groupCallStreams", value: data }]));
        } catch (error) {
            return error?.response?.data;
        }
    };

/**
* @param {clearGroupCallData}
*/
export const clearGroupCallData = () =>
    async (dispatch) => {
        try {
            dispatch(callSetState([{ key: "groupCallStreams", value: [] }, { key: "groupCallActive", value: false }, { key: "callState", value: callStates.CALL_UNAVAILABLE }, { key: "localMicrophoneEnabled", value: true }, { key: "localCameraEnabled", value: true }]));
        } catch (error) {
            return error?.response?.data;
        }
    };

/**
* @param {setMessage}
*/
export const setMessage = (messageReceived, messageContent) =>
    async (dispatch) => {
        try {
            dispatch(callSetState([{
                key: "message", value: {
                    received: messageReceived,
                    content: messageContent
                }
            }]));
        } catch (error) {
            return error?.response?.data;
        }
    };


// ** Create Slice
/**
 * @param {callSlice}
 */
const callSlice = createSlice({
    name: "call",
    initialState: initialStates,
    reducers: {
        callSetState: (state, { payload }) => {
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

export const { callSetState } = callSlice.actions;

const { reducer } = callSlice;

export default reducer;
