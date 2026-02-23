import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import {
  api,
  apiAuth,
  codeServer,
  project,
  projectIDE,
  uploadFilesURL,
} from "../../axiosCommon";
import { apiUrl } from "../../constants/apiUrl";
import axios from "axios";
import { setTokenInHeader } from "../../utils/utils";

const initialStates = {
  loading: true,
  error: {},
  overview: null,
  overviewPerformance: null,
  recommended_projects: null,
  projectData: {},
  projectDetails: null,
  pastProjects: null,
  pastProjectInstance: null,
  IDEUrl: "",
  stopURL: "",
  softSkills: null,
  degrees: null,
  job_title: "",
  company: "",
  salary_type: "",
  min_salary: "",
  max_salary: "",
  location: "",
  job_description: "",
  expiry_date: "",
  domain: "",
  skill: "",
  job_role: "",
  employment_type: "",
  industry: "",
  softskills: "",
  min_experience: "",
  max_experience: "",
  min_relevant_experience: null,
  max_relevant_experience: null,
  degree: "",
  notice_period: "",
  buy_out: "",
  codeserverId: null,
  projectInstanceId: null,
  projectDuration: null,
  projectSaved: false,
  codeServerData: "",
  diagramData: null,
  documentData: null,
  viewProjectPointer: false,
  uploadtab: "images",
};

/**
 * @param {cleanProjectStates}
 */
export const cleanProjectStates = (payload) => async (dispatch) => {
  dispatch(
    projectSetState([
      { key: "pastProjectInstance", value: null },
      { key: "projectSaved", value: false },
      { key: "codeServerData", value: "" },
      { key: "diagramData", value: null },
      { key: "viewProjectPointer", value: false },
      { key: "uploadtab", value: "images" },
    ])
  );
};

/**
 * @param {saveProject}
 */
export const saveProject = (payload) => async (dispatch) => {
  dispatch(projectSetState([{ key: "projectData", value: payload }]));
};

/**
 * @param {setUploadTab}
 */
export const setUploadTab = (payload) => async (dispatch) => {
  dispatch(projectSetState([{ key: "uploadtab", value: payload }]));
};

/**
 * @param {setViewProjectPointer}
 */
export const setViewProjectPointer = (payload) => async (dispatch) => {
  dispatch(projectSetState([{ key: "viewProjectPointer", value: payload }]));
};

/**
 * @param {saveCodeServerData}
 */
export const saveCodeServerData = (payload) => async (dispatch) => {
  dispatch(projectSetState([{ key: "codeServerData", value: payload }]));
};

/**
 * @param {saveDiagramData}
 */
export const saveDiagramData = (payload) => async (dispatch) => {
  dispatch(projectSetState([{ key: "diagramData", value: payload }]));
};

/**
 * @param {saveDocumentData}
 */
export const saveDocumentData = (payload) => async (dispatch) => {
  dispatch(projectSetState([{ key: "documentData", value: payload }]));
};

/**
 * @param {projectSavePointer}
 */
export const projectSavePointer = (payload) => async (dispatch) => {
  dispatch(projectSetState([{ key: "projectSaved", value: payload }]));
};

/**
 * @param {setProjectInstanceId}
 */
export const setProjectInstanceId = (payload) => async (dispatch) => {
  dispatch(projectSetState([{ key: "projectInstanceId", value: payload }]));
};

/**
 * @param {setProjectDuration}
 */
export const setProjectDuration = (payload) => async (dispatch) => {
  dispatch(projectSetState([{ key: "projectDuration", value: payload }]));
};

/**
 * @param {getIDEUrlForIFrame}
 */
export const getIDEUrlForIFrame = (payload) => async (dispatch) => {

  try {
    dispatch(projectSetState([{ key: "loading", value: true }]));
    const response = await projectIDE.get("/get-eks-url");
    const reqURL = await axios.get(
      response.data.response.url + `?username=${payload}`
    );
    dispatch(
      projectSetState([
        { key: "IDEUrl", value: reqURL.data.response.server_url },
        {
          key: "stopURL",
          value:
            response.data.response.url +
            `/delete?username=${payload}`,
        },
        { key: "loading", value: false },
      ])
    );
    return response;
  } catch (error) {
    dispatch(projectSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {stopOnlineCoder}
 */
export const stopOnlineCoder = (payload) => async (dispatch) => {

  try {
    dispatch(projectSetState([{ key: "loading", value: true }]));
    const response = await axios.delete(payload);
    dispatch(projectSetState([{ key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(projectSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {getProjectOverview}
 */
export const getProjectOverview = () => async (dispatch) => {
  try {
    dispatch(projectSetState([{ key: "loading", value: true }]));
    const response = await project.get(apiUrl.GET_PROJECT_OVERVIEW);
    dispatch(
      projectSetState([
        { key: "overview", value: response.data.response },
        { key: "loading", value: false },
      ])
    );
    return response;
  } catch (error) {
    dispatch(projectSetState([{ key: "loading", value: false }]));
  }
};


/**
 * @param {getProjectAssignmentOverviewCEP}
 */
export const getProjectAssignmentOverviewCEP = ({ url, cep_plan_id }) => async (dispatch) => {
  try {
    dispatch(projectSetState([{ key: "loading", value: true }]));
    const response = await project.get(url + `?cep_plan_id=${cep_plan_id}`);
    dispatch(
      projectSetState([
        { key: "overviewPerformance", value: response.data.response },
        { key: "loading", value: false },
      ])
    );
    return response;
  } catch (error) {
    dispatch(projectSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {getRecommendedProjects}
 */
export const getRecommendedProjects = () => async (dispatch) => {
  try {
    dispatch(projectSetState([{ key: "loading", value: true }]));
    const response = await project.get(apiUrl.GET_RECOMMENDED_PROJECTS);
    dispatch(
      projectSetState([
        { key: "recommended_projects", value: response.data.statusCode === 200 ? response.data.response : [] },
        { key: "loading", value: false },
      ])
    );
    return response;
  } catch (error) {
    dispatch(projectSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {getProjectDetails}
 */
export const getProjectDetails = (payload) => async (dispatch) => {
  try {
    dispatch(projectSetState([{ key: "loading", value: true }]));
    const response = await project.get(
      apiUrl.GET_PROJECT_DETAIL + `?id=${payload}`
    );

    dispatch(
      projectSetState([
        { key: "projectDetails", value: response.data.response },
        { key: "loading", value: false },
      ])
    );
    return response;
  } catch (error) {
    dispatch(projectSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {getProjectInstance}
 */
export const getProjectInstance = (payload) => async (dispatch) => {
  try {
    dispatch(projectSetState([{ key: "loading", value: true }]));
    const response = await project.get(
      apiUrl.GET_PROJECT_DETAIL + `?instance_id=${payload}`
    );

    dispatch(
      projectSetState([
        { key: "pastProjectInstance", value: response.data.response },
        { key: "loading", value: false },
      ])
    );
    return response;
  } catch (error) {
    dispatch(projectSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {getFileUploadURL}
 */
export const getFileUploadURL = (payload) => async (dispatch) => {
  try {
    dispatch(projectSetState([{ key: "loading", value: true }]));
    const response = await uploadFilesURL.post("/upload-files", payload);
    dispatch(projectSetState([{ key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(projectSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {assignProject}
 */
export const assignProject = (payload) => async (dispatch) => {
  try {
    dispatch(projectSetState([{ key: "loading", value: true }]));
    const response = await project.post("/assign-project", payload);
    dispatch(projectSetState([{ key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(projectSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {createCodeServer}
 */
export const createCodeServer = (payload) => async (dispatch) => {
  try {
    dispatch(projectSetState([{ key: "loading", value: true }]));
    const response = await codeServer.post("/new", payload);
    dispatch(
      projectSetState([
        { key: "loading", value: false },
        { key: "codeserverId", value: response?.data?.id },
      ])
    );
    return response;
  } catch (error) {
    dispatch(projectSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {deleteCodeServer}
 */
export const deleteCodeServer = (payload) => async (dispatch) => {
  const user_name = localStorage.getItem("user_name");
  const refresh_token = localStorage.getItem("refresh_token");
  const user_type = localStorage.getItem("user_type");
  try {
    dispatch(projectSetState([{ key: "loading", value: true }]));
    const refreshed_token = await apiAuth.post(apiUrl.AUTH_API, {
      username: user_name,
      action: "refreshtoken",
      refresh_token: refresh_token,
    });
    if (refreshed_token) {
      localStorage.setItem("token", refreshed_token.data.response.access_token);
      setTokenInHeader(refreshed_token.data.response.access_token);
      const headers = {
        headers: {
          Authorization: `Bearer ${refreshed_token.data.response.access_token}`,
        },
      };
      const response = await codeServer.delete(
        `/delete/${payload.codeserverId}/${payload.id}`,
        headers
      );
      dispatch(projectSetState([{ key: "loading", value: false }]));
      return response;
    }
  } catch (error) {
    dispatch(projectSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {submitProject}
 */
export const submitProject = (payload) => async (dispatch) => {
  try {
    dispatch(projectSetState([{ key: "loading", value: true }]));
    const response = await project.post(apiUrl.SUBMIT_PROJECT, payload);
    return response;
  } catch (error) {
    dispatch(projectSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {saveProjectToServer}
 */
export const saveProjectToServer = (payload) => async (dispatch) => {
  try {
    dispatch(projectSetState([{ key: "loading", value: true }]));
    const response = await project.post(apiUrl.SUBMIT_PROJECT, payload);
    return response;
  } catch (error) {
    dispatch(projectSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {getPastProjects}
 */
export const getPastProjects = (payload) => async (dispatch) => {
  try {
    dispatch(projectSetState([{ key: "loading", value: true }]));
    const response = await project.get(apiUrl.GET_PAST_PROJECTS);

    dispatch(
      projectSetState([
        { key: "pastProjects", value: response.data.response },
        { key: "loading", value: false },
      ])
    );
    return response;
  } catch (error) {
    dispatch(projectSetState([{ key: "loading", value: false }]));
  }
};

// ** Create Slice
/**
 * @param {projectSlice}
 */
const projectSlice = createSlice({
  name: "project",
  initialState: initialStates,
  reducers: {
    projectSetState: (state, { payload }) => {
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

export const { projectSetState } = projectSlice.actions;

const { reducer } = projectSlice;

export default reducer;
