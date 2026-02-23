import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import { api, apiCertification, apiConnection } from "../../axiosCommon";
import { apiUrl } from "../../constants/apiUrl";

const initialStates = {
    error: {},
    loading: false,
    getCertificateData: null,
    getCertificateDetailsData: null,
    enrollCertificateData: null,
    getEnrolledCertificateData: null,
    getCertificateActivityData: null,
};

/**
 * @param {getCertificateActivityAPI}
 */
export const getCertificateActivityAPI = ({ id }) =>
    async (dispatch) => {
        try {
            dispatch(certificationSetState([{ key: "loading", value: true }]));
            const response = await apiCertification.get(`/get_certification_activities?certificate_id=${id}`, null);
            if (response) {
                dispatch(
                    certificationSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "getCertificateActivityData", value: response?.data?.statusCode === 200 ? response?.data?.response : null },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(certificationSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {getEnrolledCertificateAPI}
 */
export const getEnrolledCertificateAPI = (payload) =>
    async (dispatch) => {
        try {
            dispatch(certificationSetState([{ key: "loading", value: true }]));
            const response = await apiCertification.get(`/get_user_certifications`, null);
            if (response) {
                dispatch(
                    certificationSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "getEnrolledCertificateData", value: response?.data?.statusCode === 200 ? response?.data?.response : null },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(certificationSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {getCertificateAPI}
 */
export const getCertificateAPI = (payload) =>
    async (dispatch) => {
        try {
            dispatch(certificationSetState([{ key: "loading", value: true }]));
            const response = await apiCertification.get(`/get_certification_data`, null);
            if (response) {
                dispatch(
                    certificationSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "getCertificateData", value: response?.data?.statusCode === 200 ? response?.data?.response : null },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(certificationSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {getCertificateDetailsAPI}
 */
export const getCertificateDetailsAPI = ({ id }) =>
    async (dispatch) => {
        try {
            dispatch(certificationSetState([{ key: "loading", value: true }]));
            const response = await apiCertification.get(`/get_certification_by_id?certificate_id=${id}`, null);
            if (response) {
                dispatch(
                    certificationSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "getCertificateDetailsData", value: response?.data?.statusCode === 200 ? response?.data?.response : null },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(certificationSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {enrollCertificateAPI}
 */
export const enrollCertificateAPI = ({ id }) =>
    async (dispatch) => {
        try {
            dispatch(certificationSetState([{ key: "loading", value: true }]));
            const response = await apiCertification.post(`/certification_operation`, {
                "certification_id": id
            }
            );
            if (response) {
                dispatch(
                    certificationSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "enrollCertificateData", value: response?.data },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(certificationSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };


// ** Create Slice
/**
 * @param {certificationSlice}
 */
const certificationSlice = createSlice({
    name: "certification",
    initialState: initialStates,
    reducers: {
        certificationSetState: (state, { payload }) => {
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

export const { certificationSetState } = certificationSlice.actions;

const { reducer } = certificationSlice;

export default reducer;
