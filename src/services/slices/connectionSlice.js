import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import { api, apiConnection } from "../../axiosCommon";
import { apiUrl } from "../../constants/apiUrl";

const initialStates = {
    error: {},
    loading: false,
    receivedConnection: [],
    pendingConnection: [],
    giveConnectionData: [],
    getAllUserListData: [],
    acceptConnectionReqData: null,
    rejectConnectionReqData: null,
    cancelConnectionReqData: null,
    sendConnectionReqData: null,
    searchConnectionData: null,
    getAllUserListDataPagination: null,
};

/**
 * @param {getAllUserListApi}
 */
export const getAllUserListApi = ({ page, count, search }) =>
    async (dispatch) => {
        try {
            dispatch(connectionSetState([{ key: "loading", value: true }]));
            const response = await apiConnection.get(apiUrl.CONNECTION + `?page=${String(page)}&count=${String(count)}&search=${String(search)}${localStorage.getItem("tenant_id") ? `&tenant_id=${localStorage.getItem("tenant_id")}` : ''}`, null);
            if (response) {
                dispatch(
                    connectionSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "getAllUserListData", value: response?.data?.response },
                        { key: "getAllUserListDataPagination", value: response?.data?.pagination },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(connectionSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {getReceivedConnection}
 */
export const getReceivedConnection = () =>
    async (dispatch) => {
        try {
            dispatch(connectionSetState([{ key: "loading", value: true }]));
            const response = await apiConnection.get("/users?status=Accepted", null);
            console.log("------response?.data----", response?.data);
            if (response) {
                dispatch(
                    connectionSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "receivedConnection", value: response?.data?.message },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(connectionSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {getPendingConnection}
 */
export const getPendingConnection = () =>
    async (dispatch) => {
        try {
            dispatch(connectionSetState([{ key: "loading", value: true }]));
            const response = await apiConnection.get("/users?status=Pending", null);
            if (response) {
                console.log("-----response-----", response);
                dispatch(
                    connectionSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "pendingConnection", value: response?.data?.message },
                    ])
                );
            }
            return response;
        } catch (error) {
            console.log("-----errorerror-----", error);
            dispatch(connectionSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {sendConnectionReq}
 */
export const sendConnectionReq = (data) =>
    async (dispatch) => {
        try {
            dispatch(connectionSetState([{ key: "loading", value: true }]));
            const response = await apiConnection.post(apiUrl.CONNECTION, data);
            if (response) {
                dispatch(
                    connectionSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "sendConnectionReqData", value: response?.data },
                    ])
                );
            }
            return response;
        } catch (error) {
            console.log("------error--------", error);
            dispatch(connectionSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {acceptConnectionReq}
 */
export const acceptConnectionReq = (data) =>
    async (dispatch) => {
        try {
            dispatch(connectionSetState([{ key: "loading", value: true }]));
            const response = await apiConnection.put(apiUrl.CONNECTION, data);
            if (response) {
                dispatch(
                    connectionSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "acceptConnectionReqData", value: response?.data },
                    ])
                );
            }
            return response;
        } catch (error) {
            console.log("------error--------", error);
            dispatch(connectionSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {rejectConnectionReq}
 */
export const rejectConnectionReq = (data) =>
    async (dispatch) => {
        try {
            dispatch(connectionSetState([{ key: "loading", value: true }]));
            const response = await apiConnection.put(apiUrl.CONNECTION, data);
            if (response) {
                dispatch(
                    connectionSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "rejectConnectionReqData", value: response?.data },
                    ])
                );
            }
            return response;
        } catch (error) {
            console.log("------error--------", error);
            dispatch(connectionSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {cancelConnectionReq}
 */
export const cancelConnectionReq = (data) =>
    async (dispatch) => {
        try {
            dispatch(connectionSetState([{ key: "loading", value: true }]));
            const response = await apiConnection.put(apiUrl.CONNECTION, data);
            if (response) {
                dispatch(
                    connectionSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "cancelConnectionReqData", value: response?.data },
                    ])
                );
            }
            return response;
        } catch (error) {
            console.log("------error--------", error);
            dispatch(connectionSetState([{ key: "loading", value: false }]));
            return error?.response?.data?.error_message;
        }
    };

/**
 * @param {getConnectionFromOtherUserApi}
 */
export const getConnectionFromOtherUserApi = (data) =>
    async (dispatch) => {
        try {
            dispatch(connectionSetState([{ key: "loading", value: true }]));
            const response = await apiConnection.get("/users?status=Requested", null);
            if (response) {
                dispatch(
                    connectionSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "giveConnectionData", value: response?.data?.message },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(connectionSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {searchConnectionApi}
 */
export const searchConnectionApi = (data) =>
    async (dispatch) => {
        try {
            dispatch(connectionSetState([{ key: "loading", value: true }]));
            const response = await api.post(apiUrl.GET_SEARCH_CONNECTION, data);
            if (response) {
                dispatch(
                    connectionSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "searchConnectionData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(connectionSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {inviteConnectionApi}
 */
export const inviteConnectionApi = (data) =>
    async (dispatch) => {
        try {
            dispatch(connectionSetState([{ key: "loading", value: true }]));
            const response = await api.post(apiUrl.CONNECTION_INVITE, data);
            if (response) {
                dispatch(
                    connectionSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "searchConnectionData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(connectionSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {inviteApi}
 */
export const inviteApi = (data) =>
    async (dispatch) => {
        try {
            dispatch(connectionSetState([{ key: "loading", value: true }]));
            const response = await api.post('/send-invite', data);
            if (response) {
                dispatch(
                    connectionSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "searchConnectionData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(connectionSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };


// ** Create Slice
/**
 * @param {connectionSlice}
 */
const connectionSlice = createSlice({
    name: "connection",
    initialState: initialStates,
    reducers: {
        connectionSetState: (state, { payload }) => {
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

export const { connectionSetState } = connectionSlice.actions;

const { reducer } = connectionSlice;

export default reducer;
