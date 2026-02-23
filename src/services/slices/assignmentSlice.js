import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import { apiEKSScale, assignment, project } from "../../axiosCommon";
import { apiUrl } from "../../constants/apiUrl";

const initialStates = {
  assignment_loading: true,
  error: {},
  assignment_overview: null,
  recommended_assignments: null,
  assignment_details: null,
  my_assignments: null,
  pastAssignmentInstance: null,
  assignment_duration: 0,
  getEKSScaleStatusData: null,
};

/**
 * @param {getAssignmentOverview}
 */
export const getAssignmentOverview = () => async (dispatch) => {
  try {
    dispatch(assignmentSetState([{ key: "assignment_loading", value: true }]));
    const response = await assignment.get(apiUrl.GET_ASSIGNMENT_OVERVIEW);
    dispatch(
      assignmentSetState([
        { key: "assignment_overview", value: response.data.response },
        { key: "assignment_loading", value: false },
      ])
    );
    return response;
  } catch (error) {
    dispatch(assignmentSetState([{ key: "assignment_loading", value: false }]));
  }
};

/**
 * @param {getRecommendedAssignments}
 */
export const getRecommendedAssignments = () => async (dispatch) => {
  try {
    dispatch(assignmentSetState([{ key: "assignment_loading", value: true }]));
    const response = await assignment.get(apiUrl.GET_RECOMMENDED_ASSIGNMENTS);
    dispatch(
      assignmentSetState([
        { key: "recommended_assignments", value: response.data.response },
        { key: "assignment_loading", value: false },
      ])
    );
    return response;
  } catch (error) {
    dispatch(assignmentSetState([{ key: "assignment_loading", value: false }]));
  }
};

/**
 * @param {getAssignmentDetails}
 */
export const getAssignmentDetails = (payload) => async (dispatch) => {
  try {
    dispatch(assignmentSetState([{ key: "assignment_loading", value: true }]));
    const response = await assignment.get(
      apiUrl.GET_ASSIGNMENT_DETAIL + `?id=${payload}`
    );

    dispatch(
      assignmentSetState([
        { key: "assignment_details", value: response.data.response },
        { key: "assignment_loading", value: false },
      ])
    );
    return response;
  } catch (error) {
    dispatch(assignmentSetState([{ key: "assignment_loading", value: false }]));
  }
};

/**
 * @param {saveAssignmentToServer}
 */
export const saveAssignmentToServer = (payload) => async (dispatch) => {
  try {
    dispatch(assignmentSetState([{ key: "assignment_loading", value: true }]));
    const response = await assignment.post(apiUrl.SUBMIT_ASSIGNMENT, payload);

    return response;
  } catch (error) {
    dispatch(assignmentSetState([{ key: "assignment_loading", value: false }]));
  }
};

/**
 * @param {submitAssignment}
 */
export const submitAssignment = (payload) => async (dispatch) => {
  try {
    dispatch(assignmentSetState([{ key: "assignment_loading", value: true }]));
    const response = await assignment.post(apiUrl.SUBMIT_ASSIGNMENT, payload);

    return response;
  } catch (error) {
    dispatch(assignmentSetState([{ key: "assignment_loading", value: false }]));
  }
};

/**
 * @param {setAssignmentDuration}
 */
export const setAssignmentDuration = (payload) => async (dispatch) => {
  dispatch(
    assignmentSetState([{ key: "assignment_duration", value: payload }])
  );
};

/**
 * @param {getPastAssignments}
 */
export const getPastAssignments = (payload) => async (dispatch) => {
  try {
    dispatch(assignmentSetState([{ key: "assignment_loading", value: true }]));
    const response = await assignment.get(apiUrl.GET_PAST_ASSIGNMENTS);

    dispatch(
      assignmentSetState([
        { key: "my_assignments", value: response.data.response },
        { key: "assignment_loading", value: false },
      ])
    );
    return response;
  } catch (error) {
    dispatch(assignmentSetState([{ key: "assignment_loading", value: false }]));
  }
};

/**
 * @param {getAssignmentDetail}
 */
export const getAssignmentDetail = (payload) => async (dispatch) => {
  try {
    dispatch(assignmentSetState([{ key: "assignment_loading", value: true }]));
    const response = await assignment.get(
      apiUrl.GET_ASSIGNMENT_DETAIL + `?id=${payload}`
    );

    dispatch(
      assignmentSetState([
        { key: "assignment_details", value: response.data.response },
        { key: "assignment_loading", value: false },
      ])
    );
    return response;
  } catch (error) {
    dispatch(assignmentSetState([{ key: "assignment_loading", value: false }]));
  }
};

/**
 * @param {postEKSScaleAPI}
 */
export const postEKSScaleAPI = () => async (dispatch) => {
  try {
    dispatch(assignmentSetState([{ key: "assignment_loading", value: true }]));
    const response = await apiEKSScale.post(`/scale`, { "condition": "scale_up" });

    dispatch(
      assignmentSetState([
        { key: "assignment_loading", value: false },
      ])
    );
    return response;
  } catch (error) {
    dispatch(assignmentSetState([{ key: "assignment_loading", value: false }]));
  }
};

/**
 * @param {getEKSScaleStatusAPI}
 */
export const getEKSScaleStatusAPI = () => async (dispatch) => {
  try {
    dispatch(assignmentSetState([{ key: "assignment_loading", value: true }]));
    const response = await apiEKSScale.post(`/scale`, { "condition": "is_scaled" });

    dispatch(
      assignmentSetState([
        { key: "getEKSScaleStatusData", value: response.data },
        { key: "assignment_loading", value: false },
      ])
    );
    return response;
  } catch (error) {
    dispatch(assignmentSetState([{ key: "assignment_loading", value: false }]));
  }
};

/**
 * @param {cleanAssignmentStates}
 */
export const cleanAssignmentStates = (payload) => async (dispatch) => {
  dispatch(
    assignmentSetState([
      { key: "pastAssignmentInstance", value: null }
    ])
  );
};

/**
 * @param {getAssignmentInstance}
 */
export const getAssignmentInstance = (payload) => async (dispatch) => {
  try {
    dispatch(assignmentSetState([{ key: "assignment_loading", value: true }]));
    const response = await project.get(
      apiUrl.GET_ASSIGNMENT_DETAIL + `?instance_id=${payload}`
    );
    dispatch(
      assignmentSetState([
        { key: "pastAssignmentInstance", value: response.data.response },
        { key: "assignment_loading", value: false },
      ])
    );
    return response;
  } catch (error) {
    dispatch(assignmentSetState([{ key: "assignment_loading", value: false }]));
  }
};


/**
 * @param {assignAssignment}
 */
export const assignAssignment = (payload) => async (dispatch) => {
  try {
    dispatch(assignmentSetState([{ key: "loading", value: true }]));
    const response = await project.post("/assign-assignment", payload);
    dispatch(assignmentSetState([{ key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(assignmentSetState([{ key: "loading", value: false }]));
  }
};

// ** Create Slice
/**
 * @param {assignmentSlice}
 */
const assignmentSlice = createSlice({
  name: "assignment",
  initialState: initialStates,
  reducers: {
    assignmentSetState: (state, { payload }) => {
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

export const { assignmentSetState } = assignmentSlice.actions;

const { reducer } = assignmentSlice;

export default reducer;
