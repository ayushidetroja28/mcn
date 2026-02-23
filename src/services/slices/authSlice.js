import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import { api, apiAuth, apiChatBot, apiFeedback, apiJD, apiNotification, apiPreSign, apiRandomQuote, apiRegister, apiSession, apiTextGenerate, apiWPMsg, mcnProfileapi } from "../../axiosCommon";

const initialStates = {
    loginData: [],
    error: {},
    loading: false,
    candidateRankCardData: [],
    domainData: {},
    subDomainData: null,
    softSkillData: {},
    majorData: {},
    degreeData: {},
    courseData: {},
    universityData: {},
    collegeData: {},
    counteyListData: [],
    resendData: {},
    updateAttributeData: {},
    candidateProfileData: null,
    verifyPhoneData: {},
    resetPasswordData: {},
    textGenerateData: {},
    deleteProfileData: {},
    notificationListData: [],
    notificationPaginationData: {},
    updateNotificationListData: {},
    termsConditionData: null,
    addTermsConditionData: null,
    googleSignInData: null,
    updateUserActivationTimeData: null,
    sendWPMsgData: null,
    updateWPMsgStatusData: null,
    reportedEnquiryData: null,
    getChatBotData: null,
};

/**
* @param {chatBotAPI}
*/
export const chatBotAPI = (payload) =>
    async (dispatch) => {
        try {
            dispatch(authSetState([{ key: "loading", value: true }]));
            const response = await apiChatBot.post(`/chat`, payload);
            if (response) {
                dispatch(
                    authSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "chatBotData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(authSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {getChatBotAPI}
*/
export const getChatBotAPI = (payload) =>
    async (dispatch) => {
        try {
            dispatch(authSetState([{ key: "loading", value: true }]));
            const response = await apiChatBot.post(`/chat`, payload);
            if (response) {
                dispatch(
                    authSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "getChatBotData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(authSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {randomQuoteAPI}
*/
export const randomQuoteAPI = () =>
    async (dispatch) => {
        try {
            dispatch(authSetState([{ key: "loading", value: true }]));
            const response = await apiRandomQuote.get(`/`, null);
            if (response) {
                dispatch(
                    authSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "randomQuoteData", value: response?.data?.message },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(authSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {reportedEnquiryAPI}
*/
export const reportedEnquiryAPI = (payload) =>
    async (dispatch) => {
        try {
            dispatch(authSetState([{ key: "loading", value: true }]));
            const response = await api.post(`/reported_enquiry`, payload);
            if (response) {
                dispatch(
                    authSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "reportedEnquiryData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(authSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {sendWPMsgAPI}
*/
export const sendWPMsgAPI = (payload) =>
    async (dispatch) => {
        try {
            const response = await apiWPMsg.post(`/send_messages`, payload);
            if (response) {
                dispatch(
                    authSetState([
                        { key: "error", value: {} },
                        { key: "sendWPMsgData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(authSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {updateWPMsgStatusAPI}
*/
export const updateWPMsgStatusAPI = (payload) =>
    async (dispatch) => {
        try {
            const response = await api.put(`/update_whatsapp_status`, {
                'user_id': Number(localStorage.getItem("user_id")),
            });
            if (response) {
                dispatch(
                    authSetState([
                        { key: "error", value: {} },
                        { key: "updateWPMsgStatusData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(authSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {notificationListAPI}
*/
export const notificationListAPI = ({ page, count }) =>
    async (dispatch) => {
        try {
            // dispatch(authSetState([{ key: "loading", value: true }]));
            const response = await apiNotification.get(`/notifications/?page=${page}&count=${count}`, null);
            if (response) {
                dispatch(
                    authSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "notificationListData", value: response?.data?.response },
                        { key: "notificationPaginationData", value: response?.data?.pagination },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(authSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {setNotificationListData}
*/
export const setNotificationListData = () =>
    async (dispatch) => {
        dispatch(
            authSetState([
                { key: "notificationListData", value: [] },
            ])
        );
    };

/**
* @param {updateNotificationListAPI}
*/
export const updateNotificationListAPI = (data) =>
    async (dispatch) => {
        try {
            dispatch(authSetState([{ key: "loading", value: true }]));
            const response = await apiNotification.put("/notifications/" + data);
            if (response) {
                dispatch(
                    authSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "updateNotificationListData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(authSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {textGenerateAPI}
*/
export const textGenerateAPI = (data) =>
    async (dispatch) => {
        try {
            dispatch(authSetState([{ key: "loading", value: true }]));
            const response = await apiTextGenerate.post("/document/extract", data);
            if (response) {
                dispatch(
                    authSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "textGenerateData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(authSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {resendAPI}
*/
export const resendAPI = (data) =>
    async (dispatch) => {
        try {
            dispatch(authSetState([{ key: "loading", value: true }]));
            const response = await apiRegister.post("/resend", data);
            if (response) {
                dispatch(
                    authSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "resendData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(authSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {updateUserActivationTimeAPI}
*/
export const updateUserActivationTimeAPI = (data) =>
    async (dispatch) => {
        data.email = localStorage.getItem("email");
        data.user_name = localStorage.getItem("user_name");
        try {
            dispatch(authSetState([{ key: "loading", value: true }]));
            const response = await apiAuth.post("/update_user_activation_time", data);
            if (response) {
                dispatch(
                    authSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "updateUserActivationTimeData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(authSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {updateAttributeAPI}
*/
export const updateAttributeAPI = (data) =>
    async (dispatch) => {
        try {
            dispatch(authSetState([{ key: "loading", value: true }]));
            const response = await apiRegister.patch("/add_or_update_user_attribute", data);
            if (response) {
                dispatch(
                    authSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "updateAttributeData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            console.log("----error-------", error);
            dispatch(authSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {resetPasswordAPI}
*/
export const resetPasswordAPI = (data) =>
    async (dispatch) => {
        try {
            dispatch(authSetState([{ key: "loading", value: true }]));
            const response = await apiRegister.post("/reset", data);
            if (response) {
                dispatch(
                    authSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "resetPasswordData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(authSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {verifyPhoneAPI}
*/
export const verifyPhoneAPI = (data) =>
    async (dispatch) => {
        try {
            dispatch(authSetState([{ key: "loading", value: true }]));
            const response = await apiRegister.post("/verify", data);
            if (response) {
                dispatch(
                    authSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "verifyPhoneData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(authSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {verifyEmailAPI}
*/
export const verifyEmailAPI = (data) =>
    async (dispatch) => {
        try {
            dispatch(authSetState([{ key: "loading", value: true }]));
            const response = await apiAuth.post("/user-registration", data);
            if (response) {
                dispatch(
                    authSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "verifyEmailData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(authSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {googleSignInAPI}
*/
export const googleSignInAPI = (data) =>
    async (dispatch) => {
        try {
            dispatch(authSetState([{ key: "loading", value: true }]));
            const response = await apiAuth.post("/process_google_authentication", data);
            if (response) {
                dispatch(
                    authSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "googleSignInData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(authSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {domainAPI}
*/
export const domainAPI = (data) =>
    async (dispatch) => {
        try {
            dispatch(authSetState([{ key: "loading", value: true }]));
            const response = await api.get("/domain?page=1&search=&count=50", null);
            if (response) {
                dispatch(
                    authSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "domainData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(authSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {subDomainAPI}
*/
export const subDomainAPI = (data) =>
    async (dispatch) => {
        try {
            dispatch(authSetState([{ key: "loading", value: true }]));
            const response = await api.get("/subdomain?page=1&search=&count=50&parent=" + data, null);
            if (response) {
                dispatch(
                    authSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "subDomainData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(authSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {setSubDomainData}
*/
export const setSubDomainData = () =>
    async (dispatch) => {
        dispatch(authSetState([{ key: "subDomainData", value: null }]));
    };

/**
* @param {softSkillAPI}
*/
export const softSkillAPI = (data) =>
    async (dispatch) => {
        try {
            dispatch(authSetState([{ key: "loading", value: true }]));
            const response = await api.get("/softskills?page=1&count=100", null);
            if (response) {
                dispatch(
                    authSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "softSkillData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(authSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {saveResumeDataAPI}
*/
export const saveResumeDataAPI = (data) =>
    async (dispatch) => {
        try {
            dispatch(authSetState([{ key: "loading", value: true }]));
            const response = await apiSession.post("/resume_evaluation", data);
            if (response) {
                dispatch(
                    authSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(authSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {getCandidateRankCardAPI}
*/
export const getCandidateRankCardAPI = (data) =>
    async (dispatch) => {
        try {
            dispatch(authSetState([{ key: "loading", value: true }]));
            const response = await mcnProfileapi.get(`/get_candidate_rank_card${localStorage.getItem("tenant_id") ? `?tenant_id=${localStorage.getItem("tenant_id")}` : ''}`, null);
            if (response) {
                dispatch(
                    authSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "candidateRankCardData", value: response?.data },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(authSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {getCandidateProfileAPI}
*/
export const getCandidateProfileAPI = (data) =>
    async (dispatch) => {
        try {
            dispatch(authSetState([{ key: "loading", value: true }]));
            const response = await apiFeedback.post("/get_candidate_profile", data);
            if (response) {
                dispatch(
                    authSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "candidateProfileData", value: response?.data?.response?.[0] },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(authSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {getResumeResponseAPI}
*/
export const getResumeResponseAPI = (data) =>
    async (dispatch) => {
        try {
            const response = await apiPreSign.post("/presigned-url", data);
            return response;
        } catch (error) {
            dispatch(authSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {getJDFromURLAPI}
*/
export const getJDFromURLAPI = (data) =>
    async (dispatch) => {
        try {
            dispatch(authSetState([{ key: "loading", value: true }]));
            const response = await apiJD.post("/utlities", {
                "http_method": "POST",
                "action": "scrape",
                "body": {
                    "url": data
                }
            });
            if (response) {
                dispatch(authSetState([{ key: "loading", value: false }]));
            }
            return response;
        } catch (error) {
            dispatch(authSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {getTermsConditionAPI}
*/
export const getTermsConditionAPI = () =>
    async (dispatch) => {
        try {
            dispatch(authSetState([{ key: "loading", value: true }]));
            const response = await apiRegister.get("/terms-and-conditions", null);
            if (response) {
                dispatch(
                    authSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "termsConditionData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(authSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {addTermsConditionAPI}
*/
export const addTermsConditionAPI = (data) =>
    async (dispatch) => {
        try {
            dispatch(authSetState([{ key: "loading", value: true }]));
            const response = await apiRegister.post("/terms-and-conditions", data);
            if (response) {
                dispatch(
                    authSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "addTermsConditionData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(authSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {deleteProfileAPI}
*/
export const deleteProfileAPI = (data) =>
    async (dispatch) => {
        try {
            dispatch(authSetState([{ key: "loading", value: true }]));
            const response = await api.delete("/delete-records" + data, null);
            if (response) {
                dispatch(
                    authSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "deleteProfileData", value: response?.data },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(authSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {majorAPI}
*/
export const majorAPI = (data) =>
    async (dispatch) => {
        try {
            dispatch(authSetState([{ key: "loading", value: true }]));
            const response = await api.get("/major?page=1&count=5", null);
            if (response) {
                dispatch(
                    authSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "majorData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(authSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {degreeAPI}
*/
export const degreeAPI = ({ name }) =>
    async (dispatch) => {
        try {
            dispatch(authSetState([{ key: "loading", value: true }]));
            const response = await api.get(`/degree?major_name=${name ? name : ""}`, null);
            if (response) {
                dispatch(
                    authSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "degreeData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(authSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {courseAPI}
*/
export const courseAPI = ({ name }) =>
    async (dispatch) => {
        try {
            dispatch(authSetState([{ key: "loading", value: true }]));
            const response = await api.get(`/course?degree_name=${name ? name : ""}`, null);
            if (response) {
                dispatch(
                    authSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "courseData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(authSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {universityAPI}
*/
export const universityAPI = ({ name }) =>
    async (dispatch) => {
        try {
            dispatch(authSetState([{ key: "loading", value: true }]));
            const response = await api.get(`/university?page=1&search=&count=500&country=${name ? name : ""}`, null);
            if (response) {
                dispatch(
                    authSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "universityData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(authSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {collegeAPI}
*/
export const collegeAPI = ({ name }) =>
    async (dispatch) => {
        try {
            dispatch(authSetState([{ key: "loading", value: true }]));
            const response = await api.get(`/college?page=1&search=&count=500&university_name=${name ? name : ""}`, null);
            if (response) {
                dispatch(
                    authSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "collegeData", value: response?.data?.response },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(authSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {counteyListAPI}
*/
export const counteyListAPI = (data) =>
    async (dispatch) => {
        try {
            dispatch(authSetState([{ key: "loading", value: true }]));
            const response = await api.get("https://restcountries.com/v3.1/all", null);
            if (response) {
                dispatch(
                    authSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "counteyListData", value: response?.data },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(authSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };


// ** Create Slice
/**
 * @param {authSlice}
 */
const authSlice = createSlice({
    name: "auth",
    initialState: initialStates,
    reducers: {
        authSetState: (state, { payload }) => {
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

export const { authSetState } = authSlice.actions;

const { reducer } = authSlice;

export default reducer;
