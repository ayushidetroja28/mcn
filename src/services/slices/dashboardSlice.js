import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import { apiUserProfile, mcnProfileapi } from "../../axiosCommon";
import { apiUrl } from "../../constants/apiUrl";

const initialStates = {
  username: "",
  type: "",
  activeUsers: [],
  groupCallRooms: [],
  groupCallRoomsOWN: [],
  leaderboard: null,
  personalInfo: null,
};

/**
 * @param {getPersonalInfo}
 */
export const getPersonalInfo = (payload) => async (dispatch) => {
  try {
    dispatch(dashboardSetState([{ key: "loading", value: true }]));
    const response = await apiUserProfile.get(apiUrl.USER_PROFILE);
    dispatch(
      dashboardSetState([
        { key: "loading", value: false },
        {
          key: "personalInfo",
          value: {
            address: response.data.response?.personal_details?.address,
            technicalSkills: response.data.response?.technical_skills,
            awards: response.data.response?.achievements?.awards,
            socialLinks: response.data.response?.external_links,
          },
        },
      ])
    );
    return response;
  } catch (error) {
    dispatch(dashboardSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {saveUsername}
 */
export const saveUsername = (data) => async (dispatch) => {
  try {
    dispatch(dashboardSetState([{ key: "username", value: data }]));
  } catch (error) {
    return error?.response?.data;
  }
};

/**
 * @param {saveType}
 */
export const saveType = (data) => async (dispatch) => {
  try {
    dispatch(dashboardSetState([{ key: "type", value: data }]));
  } catch (error) {
    return error?.response?.data;
  }
};

/**
 * @param {setActiveUsers}
 */
export const setActiveUsers = (data) => async (dispatch) => {
  try {
    dispatch(dashboardSetState([{ key: "activeUsers", value: data }]));
  } catch (error) {
    return error?.response?.data;
  }
};

/**
 * @param {setGroupCalls}
 */
export const setGroupCalls = (data) => async (dispatch) => {
  try {
    dispatch(dashboardSetState([{ key: "groupCallRooms", value: data }]));
  } catch (error) {
    return error?.response?.data;
  }
};
/**
 * @param {setGroupCallsOWN}
 */
export const setGroupCallsOWN = (data) => async (dispatch) => {
  try {
    dispatch(dashboardSetState([{ key: "groupCallRoomsOWN", value: data }]));
  } catch (error) {
    return error?.response?.data;
  }
};
/**
 * @param {getLeaderboard}
 */
export const getLeaderboard = (payload) => async (dispatch) => {
  if (localStorage.getItem("tenant_id")) {
    payload.tenant_id = localStorage.getItem("tenant_id");
  }

  try {
    dispatch(dashboardSetState([{ key: "loading", value: true }]));
    const response = await mcnProfileapi.post(`/get_leaderboard/`, payload);

    dispatch(
      dashboardSetState([
        { key: "loading", value: false },
        { key: "leaderboard", value: response.data.response },
      ])
    );
    return response;
  } catch (error) {
    dispatch(dashboardSetState([{ key: "loading", value: false }]));
  }
};

// ** Create Slice
/**
 * @param {dashboardSlice}
 */
const dashboardSlice = createSlice({
  name: "dashboard",
  initialState: initialStates,
  reducers: {
    dashboardSetState: (state, { payload }) => {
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

export const { dashboardSetState } = dashboardSlice.actions;

const { reducer } = dashboardSlice;

export default reducer;
