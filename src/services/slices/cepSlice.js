import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import { api, apiRazorpay, cep, testResponse } from "../../axiosCommon";
import { apiUrl } from "../../constants/apiUrl";
import { getDate } from "../../components/Survey/utilities/helpers";

const initialStates = {
  loading: false,
  profile: null,
  skills: null,
  cep_pointer: false,
  cep_overview: null,
  aspired_positions: null,
  cep_plan_id: null,
  cep_graph: null,
  cep_summary: null,
  getCEPUpcomingInprogressActivityData: null,
  cep_activities: null,
  cep_activities_sprint: null,
  cep_activities_count: null,
  cepActionRes: null,
  cep_skill_based_performance: null,
  cep_time_commitment: null,
  cepTestResult: {
    skill: ["Django", "Flask", "Selenium"],
    pending: [9, 3, 1],
    attempted: [1, 0, 0],
    result: "Fail",
    marksObtained: 0,
    passingMarks: 7,
    totalMarks: 10,
    percentage: 0,
    completedOn: "",
  },
  short_term_goals: [],
  long_term_goals: [],
  ultimate_goal: [],
  time_commitment_1: 0,
  time_commitment_2: 0,
  getCEPDetailByCEPPlanIDData: null,
  getCEPData: null,
  savePaymentData: null,
  getCEPDetailByTenantIDData: null,
  paymentNotReceiveMailData: null,
};

/**
 * @param {cleanCEPOnboardData}
 */
export const cleanCEPOnboardData = (payload) => async (dispatch) => {
  dispatch(
    cepSetState([
      { key: "short_term_goals", value: [] },
      { key: "long_term_goals", value: [] },
      { key: "ultimate_goal", value: [] },
      { key: "time_commitment_1", value: 0 },
      { key: "time_commitment_2", value: 0 },
    ])
  );
};

/**
 * @param {getBackToCEP}
 */
export const getBackToCEP = (payload) => async (dispatch) => {
  dispatch(cepSetState([{ key: "cep_pointer", value: payload }]));
};
/**
 * @param {setCareerGoals}
 */
export const setCareerGoals = (payload) => async (dispatch) => {
  dispatch(
    cepSetState([
      { key: "short_term_goals", value: payload.shortTermGoal },
      { key: "long_term_goals", value: payload.longTermGoal },
    ])
  );
};
/**
 * @param {setUltimateGoalState}
 */
export const setUltimateGoalState = (payload) => async (dispatch) => {
  dispatch(cepSetState([{ key: "ultimate_goal", value: payload }]));
};
/**
 * @param {setCEPPlanId}
 */
export const setCEPPlanId = (payload) => async (dispatch) => {
  dispatch(cepSetState([{ key: "cep_plan_id", value: payload }]));
};
/**
 * @param {setTimeCommitment}
 */
export const setTimeCommitment = (payload) => async (dispatch) => {
  dispatch(
    cepSetState([
      { key: "time_commitment_1", value: payload.sliderOne },
      { key: "time_commitment_2", value: payload.sliderTwo },
    ])
  );
};

// get_cep_plan post
/**
 * @param {getCEPActions}
 */
export const getCEPActions = () => async (dispatch) => {
  try {
    dispatch(cepSetState([{ key: "loading", value: true }]));
    const response = await cep.get("/cep_actions");

    dispatch(cepSetState([{ key: "loading", value: false }, { key: "cepActionRes", value: response?.data?.response }]));
    return response;
  } catch (error) {
    dispatch(cepSetState([{ key: "loading", value: false }]));
  }
};

// cclean_cep_plan
/**
 * @param {cleanCEPActions}
 */
export const cleanCEPActions = () => async (dispatch) => {
  dispatch(cepSetState([{ key: "cepActionRes", value: null }]));
  dispatch(cepSetState([{ key: "getCEPDetailByCEPPlanIDData", value: null }]));
};

/**
 * @param {getCEPDataAPI}
 */
export const getCEPDataAPI = () => async (dispatch) => {
  try {
    dispatch(cepSetState([{ key: "loading", value: true }]));
    const response = await cep.get(`/get_cep_data`);
    dispatch(cepSetState([{ key: "getCEPData", value: response.data.response }, { key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(cepSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {savePaymentAPI}
 */
export const savePaymentAPI = (payload) => async (dispatch) => {
  try {
    dispatch(cepSetState([{ key: "loading", value: true }]));
    const response = await api.post(`/user_payments_operations`, payload);
    dispatch(cepSetState([{ key: "savePaymentData", value: response?.data }, { key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(cepSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {createPaymentOrderAPI}
 */
export const createPaymentOrderAPI = (payload) => async (dispatch) => {
  try {
    dispatch(cepSetState([{ key: "loading", value: true }]));
    const response = await apiRazorpay.post(`/payment`, payload);
    dispatch(cepSetState([{ key: "createPaymentOrderData", value: response?.data }, { key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(cepSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {verifyPaymentAPI}
 */
export const verifyPaymentAPI = (payload) => async (dispatch) => {
  try {
    dispatch(cepSetState([{ key: "loading", value: true }]));
    const response = await apiRazorpay.post(`/payment`, payload);
    dispatch(cepSetState([{ key: "verifyPaymentData", value: response?.data }, { key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(cepSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {paymentNotReceiveMailAPI}
 */
export const paymentNotReceiveMailAPI = (payload) => async (dispatch) => {
  try {
    dispatch(cepSetState([{ key: "loading", value: true }]));
    const response = await api.post(`/report_payment_issue`, payload);
    dispatch(cepSetState([{ key: "paymentNotReceiveMailData", value: response?.data }, { key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(cepSetState([{ key: "loading", value: false }]));
  }
};
/**
 * @param {getCEPByCEPPlanIDAPI}
 */
export const getCEPByCEPPlanIDAPI = ({ id }) => async (dispatch) => {
  try {
    dispatch(cepSetState([{ key: "loading", value: true }]));
    const response = await cep.get(`/get_cep_data?cep_plan_id=${id}`);
    dispatch(cepSetState([{ key: "getCEPDetailByCEPPlanIDData", value: response?.data?.response?.[0] }, { key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(cepSetState([{ key: "loading", value: false }]));
  }
};


/**
 * @param {getCEPByTenantIDAPI}
 */
export const getCEPByTenantIDAPI = ({ id }) => async (dispatch) => {
  try {
    dispatch(cepSetState([{ key: "loading", value: true }]));
    const response = await cep.get(`/get_cep_data?tenant_id=${id}`);
    dispatch(cepSetState([{ key: "getCEPDetailByTenantIDData", value: response?.data?.response?.[0] }, { key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(cepSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {getCEPGraph}
 */
export const getCEPGraph = ({ cep_plan_id }) => async (dispatch) => {
  try {
    dispatch(cepSetState([{ key: "loading", value: true }]));
    const response = await cep.get(`/cep/${cep_plan_id}/graphs`);
    dispatch(cepSetState([{ key: "cep_graph", value: response.data.response }, { key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(cepSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {getCEPSummary}
 */
export const getCEPSummary = ({ cep_plan_id }) => async (dispatch) => {
  try {
    dispatch(cepSetState([{ key: "loading", value: true }]));
    const response = await cep.get(`/cep/${cep_plan_id}/summary`);
    dispatch(cepSetState([{ key: "cep_summary", value: response.data.response }, { key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(cepSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {deleteCEP}
 */
export const deleteCEP = () => async (dispatch) => {
  try {
    dispatch(cepSetState([{ key: "loading", value: true }]));
    const response = await api.delete(`/delete_cep_by_email?email=${localStorage.getItem("email")}`, null);
    dispatch(cepSetState([{ key: "deleteCEPData", value: response?.data }, { key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(cepSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {getCEPUpcomingInprogressActivityAPI}
 */
export const getCEPUpcomingInprogressActivityAPI = ({ cep_plan_id }) => async (dispatch) => {
  try {
    dispatch(cepSetState([{ key: "loading", value: true }]));
    const response = await cep.get(`/get_upcoming_inprogress_activities?cep_plan_id=${cep_plan_id}`);
    dispatch(cepSetState([{ key: "getCEPUpcomingInprogressActivityData", value: response.data.response }, { key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(cepSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {getCEPActivities}
 */
export const getCEPActivities = ({ cep_plan_id, filter, search }) => async (dispatch) => {
  try {
    // dispatch(cepSetState([{ key: "loading", value: true }]));
    const response = await cep.get(`/cep/${cep_plan_id}/activities?filter=${filter}&search=${search}`);
    dispatch(cepSetState([{ key: "cep_activities", value: response.data.response }, { key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(cepSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {getCEPActivitiesSprint}
 */
export const getCEPActivitiesSprint = ({ cep_plan_id }) => async (dispatch) => {
  try {
    dispatch(cepSetState([{ key: "loading", value: true }]));
    const response = await cep.get(`/cep/${cep_plan_id}/activities/sprint`);
    dispatch(cepSetState([{ key: "cep_activities_sprint", value: response.data.response }, { key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(cepSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {getCEPActivitiesCount}
 */
export const getCEPActivitiesCount = ({ cep_plan_id }) => async (dispatch) => {
  try {
    dispatch(cepSetState([{ key: "loading", value: true }]));
    const response = await cep.get(`/cep/${cep_plan_id}/activities/count`);
    dispatch(cepSetState([{ key: "cep_activities_count", value: response.data.response }, { key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(cepSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {getCEPTimeCommitent}
 */
export const getCEPTimeCommitent = ({ cep_plan_id }) => async (dispatch) => {
  try {
    dispatch(cepSetState([{ key: "loading", value: true }]));
    const response = await cep.get(`/cep/${cep_plan_id}/time-commitment`);
    dispatch(cepSetState([{ key: "cep_time_commitment", value: response.data.response }, { key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(cepSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {getCEPSkillBasedPerformance}
 */
export const getCEPSkillBasedPerformance = ({ cep_plan_id }) => async (dispatch) => {
  try {
    dispatch(cepSetState([{ key: "loading", value: true }]));
    const response = await cep.get(`/cep/${cep_plan_id}/skill-based-performance`);
    dispatch(cepSetState([{ key: "cep_skill_based_performance", value: response.data.response }, { key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(cepSetState([{ key: "loading", value: false }]));
  }
};

// get_cep_overview post
/**
 * @param {getCEPOverview}
 */
export const getCEPOverview = () => async (dispatch) => {
  try {
    dispatch(cepSetState([{ key: "loading", value: true }]));
    // const response = await cep.get(apiUrl.GET_CEP_OVERVIEW);
    const response = await cep.get("/get_cep_overview");
    dispatch(
      cepSetState([
        { key: "cep_overview", value: response.data.response },
        { key: "loading", value: false },
      ])
    );
    return response;
  } catch (error) {
    dispatch(cepSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {createCEPPlan}
 */
export const createCEPPlan = (payload) => async (dispatch) => {
  // console.log(payload);
  if (localStorage.getItem("tenant_id")) {
    payload.tenant_id = localStorage.getItem("tenant_id");
  }
  try {
    dispatch(cepSetState([{ key: "loading", value: true }]));
    const response = await cep.post("/create_cep_plan", payload);
    console.log(response);
    dispatch(cepSetState([{ key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(cepSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {suggestAspiredPostions}
 */
export const suggestAspiredPostions = () => async (dispatch) => {
  try {
    dispatch(cepSetState([{ key: "loading", value: true }]));
    const response = await cep.get(apiUrl.SUGGEST_ASPIRED_POISTIONS + `${localStorage.getItem("tenant_id") ? `?tenant_id=${localStorage.getItem("tenant_id")}` : ''}`);
    dispatch(
      cepSetState([{ key: "aspired_positions", value: response.data.response }])
    );
    dispatch(cepSetState([{ key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(cepSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {onBoardCEPPanUser}
 */
export const onBoardCEPPanUser = (payload) => async (dispatch) => {
  try {
    if (localStorage.getItem("tenant_id")) {
      payload.tenant_id = localStorage.getItem("tenant_id");
    }
    dispatch(cepSetState([{ key: "loading", value: true }]));
    const response = await cep.post(apiUrl.ON_BOARD_CEP_PLAN_USER, payload);
    console.log("----cep_plan_id------", response?.data?.response?.cep_plan_id);
    if (response) {
      dispatch(
        cepSetState([
          { key: "cep_plan_id", value: response?.data?.response?.cep_plan_id },
        ])
      );
    }
    console.log(response);
    dispatch(cepSetState([{ key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(cepSetState([{ key: "loading", value: false }]));
  }
};

// /**
//  * @param {getTrainings}
//  */
// export const getTrainings = (payload) => async (dispatch) => {
//   try {
//     dispatch(cepSetState([{ key: "loading", value: true }]));
//     const response = await cep.post(apiUrl.ON_BOARD_CEP_PLAN_USER, payload);
//     if (response) {
//       dispatch(
//         cepSetState([
//           { key: "cep_plan_id", value: response.data.response.cep_plan_id },
//         ])
//       );
//     }
//     console.log(response);
//     dispatch(cepSetState([{ key: "loading", value: false }]));
//     return response;
//   } catch (error) {
//     dispatch(cepSetState([{ key: "loading", value: false }]));
//   }
// };

// ** Create Slice
/**
 * @param {cepSlice}
 */
const cepSlice = createSlice({
  name: "cep",
  initialState: initialStates,
  reducers: {
    cepSetState: (state, { payload }) => {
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

export const { cepSetState } = cepSlice.actions;

const { reducer } = cepSlice;

export default reducer;
