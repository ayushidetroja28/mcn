import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import { api, apiAuth, apiFeedback, apiNotification, apiRegister, apiResumeBuilder, apiSession, apiTextGenerate, mcnProfileapi } from "../../axiosCommon";

const initialStates = {
    error: {},
    loading: false,
    professionalSummaryData: null,
    projectSynopsisData: null,
    jobDescriptionData: ""
};

/**
* @param {setJobDescriptionData}
*/
export const setJobDescriptionData = (data) =>
    async (dispatch) => {
        dispatch(resumeBuilderSetState([{ key: "jobDescriptionData", value: data }]));
    };

/**
* @param {professionalSummaryAPI}
*/
export const professionalSummaryAPI = (data) =>
    async (dispatch) => {
        try {
            dispatch(resumeBuilderSetState([{ key: "loading", value: true }]));
            const response = await apiResumeBuilder.post("/professional_summary", data);
            if (response) {
                dispatch(
                    resumeBuilderSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "professionalSummaryData", value: response?.data },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(resumeBuilderSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {projectSynopsisAPI}
*/
export const projectSynopsisAPI = (data) =>
    async (dispatch) => {
        try {
            dispatch(resumeBuilderSetState([{ key: "loading", value: true }]));
            const response = await apiResumeBuilder.post("/project_synopsis", data);
            if (response) {
                dispatch(
                    resumeBuilderSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "projectSynopsisData", value: response?.data },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(resumeBuilderSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };


// ** Create Slice
/**
 * @param {resumeBuilderSlice}
 */
const resumeBuilderSlice = createSlice({
    name: "resumeBuilder",
    initialState: initialStates,
    reducers: {
        resumeBuilderSetState: (state, { payload }) => {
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

export const { resumeBuilderSetState } = resumeBuilderSlice.actions;

const { reducer } = resumeBuilderSlice;

export default reducer;
