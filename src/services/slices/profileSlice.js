import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import { api, apiExtract, apiUserProfile, uploadFilesURL } from "../../axiosCommon";
import { apiUrl } from "../../constants/apiUrl";


const initialStates = {
    loginData: [],
    error: {},
    loading: false,
    personalInfoData: [],
    receivedFeedback: [],
    getAllSkillData: null,
    zipCodeInfoData: [],
    imageUploadData: {},
    extractInfoData: {},
    getUserPaymentData: null,
};

/**
 * @param {getAllSkillAPI}
 */
export const getAllSkillAPI = () =>
    async (dispatch) => {
        try {
            dispatch(profileSetState([{ key: "loading", value: false }]));
            const response = await api.get("/skills_list?page=1&count=1000", null);
            if (response) {
                dispatch(
                    profileSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "getAllSkillData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(profileSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {extractInfoAPI}
 */
export const extractInfoAPI = (payload) =>
    async (dispatch) => {
        try {
            dispatch(profileSetState([{ key: "loading", value: false }]));
            const response = await apiExtract.post("/extract", payload);
            if (response) {
                dispatch(
                    profileSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "extractInfoData", value: response?.data },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(profileSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {postPersonalInfoAPI}
 */
export const postPersonalInfoAPI = (payload) =>
    async (dispatch) => {
        try {
            dispatch(profileSetState([{ key: "loading", value: true }]));
            const response = await apiUserProfile.post(apiUrl.USER_PROFILE, payload);
            if (response) {
                dispatch(
                    profileSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "personalInfoData", value: response?.data },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(profileSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {getUserPaymentAPI}
 */
export const getUserPaymentAPI = () =>
    async (dispatch) => {
        try {
            dispatch(profileSetState([{ key: "loading", value: true }]));
            const response = await api.get("/get_user_payment?tenant_id=" + localStorage.getItem("tenant_id"), null);
            if (response) {
                dispatch(
                    profileSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "getUserPaymentData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(profileSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {zipCodeInfoAPI}
 */
export const zipCodeInfoAPI = (payload) =>
    async (dispatch) => {
        try {
            dispatch(profileSetState([{ key: "loading", value: true }]));
            const response = await apiUserProfile.get(`https://api.postalpincode.in/pincode/${payload}`, { headers: { "Authorization": `` } });
            if (response) {
                dispatch(
                    profileSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "zipCodeInfoData", value: response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(profileSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {imageUploadApi}
*/
export const imageUploadApi = (payload) =>
    async (dispatch) => {
        try {
            dispatch(profileSetState([{ key: "loading", value: true }]));
            const response = await uploadFilesURL.post("/upload-files", payload);
            if (response) {
                dispatch(profileSetState([
                    { key: "loading", value: false },
                    { key: "error", value: {} },
                    { key: "imageUploadData", value: response?.data },
                ]));
            }
            return response;
        } catch (error) {
            dispatch(profileSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {imageUploadCertificateApi}
*/
export const imageUploadCertificateApi = (payload) =>
    async (dispatch) => {
        try {
            dispatch(profileSetState([{ key: "loading", value: false }]));
            const response = await uploadFilesURL.post("/upload-files", payload);
            if (response) {
                dispatch(profileSetState([
                    { key: "loading", value: false },
                    { key: "error", value: {} },
                    { key: "imageUploadData", value: response?.data },
                ]));
            }
            return response;
        } catch (error) {
            dispatch(profileSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {getSignedURLApi}
*/
export const getSignedURLApi = (payload) =>
    async (dispatch) => {
        try {
            dispatch(profileSetState([{ key: "loading", value: true }]));
            const response = await uploadFilesURL.post("/get_signed_url", payload);
            if (response) {
                dispatch(profileSetState([
                    { key: "loading", value: false },
                    { key: "error", value: {} },
                    // { key: "imageUploadData", value: response?.data },
                ]));
            }
            return response;
        } catch (error) {
            dispatch(profileSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };


// ** Create Slice
/**
 * @param {profileSlice}
 */
const profileSlice = createSlice({
    name: "profile",
    initialState: initialStates,
    reducers: {
        profileSetState: (state, { payload }) => {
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

export const { profileSetState } = profileSlice.actions;

const { reducer } = profileSlice;

export default reducer;
