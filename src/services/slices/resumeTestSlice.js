import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import { apiGroq, apiUserProfile, uploadFilesURL } from "../../axiosCommon";
import { apiUrl } from "../../constants/apiUrl";


const initialStates = {
    loginData: [],
    error: {},
    loading: false,
    postGroqEvolutionData: null,
};

/**
 * @param {postGroqEvolutionAPI}
 */
export const postGroqEvolutionAPI = (payload) =>
    async (dispatch) => {
        try {
            dispatch(resumeTestSetState([{ key: "loading", value: true }]));
            const response = await apiGroq.post(apiUrl.POST_GROQ_EVOLUTION, payload);
            if (response) {
                dispatch(
                    resumeTestSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "postGroqEvolutionData", value: response?.data },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(resumeTestSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };



// ** Create Slice
/**
 * @param {resumeTestSlice}
 */
const resumeTestSlice = createSlice({
    name: "resumeTest",
    initialState: initialStates,
    reducers: {
        resumeTestSetState: (state, { payload }) => {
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

export const { resumeTestSetState } = resumeTestSlice.actions;

const { reducer } = resumeTestSlice;

export default reducer;
