import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import { apiFeedback, survey } from "../../axiosCommon";
import { apiUrl } from "../../constants/apiUrl";

const initialStates = {
  loading: true,
  error: {},
  my_surveys: [],
  requested_surveys: [],
  survey_name: "",
  survey_description: "",
  survey_form: [],
  response_form: [],
  response_survey_name: "",
  response_survey_description: "",
  survey_creator_id: "",
  row_id: "" /* survey_id */,
  response_survey_id: "",
  survey_summary: [],
  surveyTemplateData: [],
  surveyTemplateInfoData: null,
  surveyTemplatePaginationData: {},
  completed: "",
  pending: "",
  profile: null,
};

/**
 * @param {getUserProfile}
 */
export const getUserProfile = () => async (dispatch) => {
  try {
    dispatch(surveySetState([{ key: "loading", value: true }]));
    const profileResponse = await apiFeedback.post("/get_candidate_profile", {
      candidate_ids: [Number(localStorage.getItem("user_id"))],
    });
    // console.log(profileResponse)
    if (profileResponse) {
      dispatch(
        surveySetState([
          {
            key: "profile",
            value: {
              company: profileResponse.data.response[0].current_company_name,
              designation: profileResponse.data.response[0].current_designation,
              first_name: profileResponse.data.response[0].first_name,
              last_name: profileResponse.data.response[0].last_name,
              skills: JSON.parse(
                profileResponse.data.response[0].skill_experience
              ),
              profile_photo: profileResponse.data.response[0].profile_photo,
              relevant_experience: profileResponse.data.response[0].relevant_experience
            },
          },
        ])
      );
    }
    dispatch(surveySetState([{ key: "loading", value: false }]));
  } catch {
    dispatch(surveySetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {sortSureys}
 */
export const sortSureys = (payload) => async (dispatch) => {
  dispatch(surveySetState([{ key: "my_surveys", value: payload }]));
};

/**
 * @param {getSurveys}
 */
export const getSurveys = () => async (dispatch) => {
  try {
    dispatch(surveySetState([{ key: "loading", value: true }]));
    const response = await survey.get(apiUrl.GET_MY_SURVEYS);
    if (response) {
      dispatch(
        surveySetState([
          { key: "my_surveys", value: response.data.response },
          { key: "survey_name", value: "" },
          { key: "response_survey_name", value: "" },
          { key: "response_survey_description", value: "" },
          { key: "survey_description", value: "" },
          { key: "survey_form", value: [] },
          { key: "response_survey_form", value: [] },
          { key: "survey_creator_id", value: "" },
          { key: "row_id", value: "" },
        ])
      );
    }
    dispatch(surveySetState([{ key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(surveySetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {createSurvey}
 */
export const createSurvey = (payload) => async (dispatch) => {
  try {
    dispatch(surveySetState([{ key: "loading", value: true }]));
    const response = await survey.post(apiUrl.CREATE_SURVEY, payload);
    if (response) {
      dispatch(
        surveySetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          { key: "survey_name", value: payload?.survey_name },
          { key: "survey_description", value: payload?.survey_description },
          { key: "row_id", value: response.data.id },
        ])
      );
    }
    dispatch(surveySetState([{ key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(surveySetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {getSurveyTemplateList}
 */
export const getSurveyTemplateList = ({ page, count }) => async (dispatch) => {
  try {
    dispatch(surveySetState([{ key: "loading", value: true }]));
    const response = await survey.get(apiUrl.TEMPLATE_LIST + `?page=${page}&count=${count}`, null);
    if (response) {
      dispatch(
        surveySetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          { key: "surveyTemplateData", value: response?.data?.response },
          { key: "surveyTemplatePaginationData", value: response?.data?.pagination },
          // { key: "survey_description", value: payload?.survey_description },
          // { key: "row_id", value: response.data.id },
        ])
      );
    }
    dispatch(surveySetState([{ key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(surveySetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {getSurveyTemplateInfo}
 */
export const getSurveyTemplateInfo = ({ id }) => async (dispatch) => {
  try {
    dispatch(surveySetState([{ key: "loading", value: true }]));
    const response = await survey.get(apiUrl.TEMPLATE_LIST + "/" + id, null);
    if (response) {
      dispatch(
        surveySetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          { key: "surveyTemplateInfoData", value: response?.data?.response?.[0] },
          // { key: "row_id", value: response.data.id },
        ])
      );
    }
    dispatch(surveySetState([{ key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(surveySetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {createForm}
 */
export const createForm = (payload) => async (dispatch) => {
  dispatch(
    surveySetState([{ key: "survey_form", value: payload.survey_form }])
  );
  return true
};

/**
 * @param {setSurveyIdAndName}
 */
export const setSurveyIdAndName = (payload) => async (dispatch) => {
  dispatch(
    surveySetState([
      { key: "row_id", value: payload.row_id },
      { key: "survey_name", value: payload.survey_name },
      { key: "survey_description", value: payload.survey_description },
    ])
  );
};

/**
 * @param {postSurveyForm}
 */
export const postSurveyForm = (payload) => async (dispatch) => {
  try {
    dispatch(surveySetState([{ key: "loading", value: true }]));
    const response = await survey.post(apiUrl.SAVE_SURVEY_FORM, payload);
    dispatch(surveySetState([{ key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(surveySetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {shareSurvey}
 */
export const shareSurvey = (payload) => async (dispatch) => {
  try {
    dispatch(surveySetState([{ key: "loading", value: true }]));
    const response = await survey.post(apiUrl.SHARE_SURVEY, payload);
    dispatch(surveySetState([{ key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(surveySetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {getAllRequestedSurveys}
 */
export const getAllRequestedSurveys = () => async (dispatch) => {
  try {
    dispatch(surveySetState([{ key: "loading", value: true }]));
    const response = await survey.get(apiUrl.GET_ALL_REQUESTED_SURVEYS);
    if (response) {
      dispatch(
        surveySetState([
          { key: "requested_surveys", value: response.data.response },
        ])
      );
    }
    dispatch(surveySetState([{ key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(surveySetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {getSurveyForm}
 */
export const getSurveyForm = (payload) => async (dispatch) => {
  try {
    const response = await survey.get(apiUrl.GET_SURVEY_FORM + `/${payload.survey_id}`, payload);
    let parsedResponse = response?.data?.response?.survey_form;
    dispatch(
      surveySetState([
        { key: "loading", value: false },
        { key: "response_form", value: parsedResponse },
        { key: "response_survey_name", value: response?.data?.response?.survey_name },
        { key: "response_survey_description", value: response?.data?.response?.survey_description },
      ])
    );
    return response;
  } catch (error) {
    dispatch(surveySetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {submitSurveyResponse}
 */
export const submitSurveyResponse = (payload) => async (dispatch) => {
  try {
    dispatch(surveySetState([{ key: "loading", value: true }]));
    const response = await survey.post(apiUrl.SUBMIT_SURVEY_RESPONSE, payload);
    dispatch(surveySetState([{ key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(surveySetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {getMySurveyDetails}
 */
export const getMySurveyDetails = (payload) => async (dispatch) => {
  try {
    dispatch(surveySetState([{ key: "loading", value: true }]));
    const response = await survey.post(apiUrl.GET_MY_SURVEY_DETAILS, payload);
    dispatch(
      surveySetState([
        {
          key: "survey_form",
          value: JSON.parse(response.data.response[0].survey_form_response),
        },
        {
          key: "survey_name",
          value: response.data.response[0].survey_name,
        },
      ])
    );
    dispatch(surveySetState([{ key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(surveySetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {getSurveySummary}
 */
export const getSurveySummary = (payload) => async (dispatch) => {
  try {
    dispatch(surveySetState([{ key: "loading", value: true }]));
    const response = await survey.post(apiUrl.GET_SURVEY_SUMMARY_NEW, payload);
    console.log(response);
    if (response) {
      let tmp = {
        username: "",
        survey_form: [],
      };
      let tmp_arr = [];
      response.data.records.forEach((data) => {
        let tmp_obj = { ...tmp };
        tmp_obj.first_name = data.first_name;
        tmp_obj.last_name = data.last_name;
        tmp_obj.profile_photo = data.profile_photo || "";
        tmp_obj.user_name = data.user_name || "";
        tmp_obj.survey_form = JSON.parse(data.survey_form_response);
        tmp_arr.push(tmp_obj);
      });
      dispatch(
        surveySetState([
          {
            key: "survey_summary",
            value: tmp_arr,
          },
          {
            key: "survey_name",
            value: response.data.records[0].survey_name,
          },
          {
            key: "completed",
            value: response.data.completed,
          },
          {
            key: "pending",
            value: response.data.pending,
          },
        ])
      );
    }
    dispatch(surveySetState([{ key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(surveySetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {setResponseId}
 */
export const setResponseId = (payload) => async (dispatch) => {
  dispatch(surveySetState([{ key: "response_survey_id", value: payload }]));
};

/**
 * @param {setRowId}
 */
export const setRowId = (payload) => async (dispatch) => {
  dispatch(surveySetState([{ key: "row_id", value: payload }]));
};

/**
 * @param {editSurveyForm}
 */
export const editSurveyForm = (payload) => async (dispatch) => {
  dispatch(surveySetState([{ key: "response_form", value: payload }]));
};

// ** Create Slice
/**
 * @param {surveySlice}
 */
const surveySlice = createSlice({
  name: "survey",
  initialState: initialStates,
  reducers: {
    surveySetState: (state, { payload }) => {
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

export const { surveySetState } = surveySlice.actions;

const { reducer } = surveySlice;

export default reducer;
