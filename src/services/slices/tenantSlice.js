import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import { api, apiUserProfile } from "../../axiosCommon";
// import { toast } from "react-toastify";

const initialStates = {
  loading: false,
  error: {},
  postTenantCoProfileData: null,
  signupCEPDetailsData: null,
  getTenantCoProfileData: null,
  userLoginReportData: null,
};


/**
 * @param {postTenantCoProfileAPI}
 */
export const postTenantCoProfileAPI = (payload) => async (dispatch) => {

  try {
    dispatch(tenantSetState([{ key: "loading", value: true }]));
    const response = await apiUserProfile.post(`/create_tenant_coordinator`, payload);
    if (response) {
      dispatch(
        tenantSetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          { key: "postTenantCoProfileData", value: response },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(tenantSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
 * @param {getTenantCoProfileAPI}
 */
export const getTenantCoProfileAPI = () => async (dispatch) => {
  try {
    dispatch(tenantSetState([{ key: "loading", value: true }]));
    const response = await apiUserProfile.get(`/get_tenant_coordinator`,
      null
    );
    if (response) {
      dispatch(
        tenantSetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          { key: "getTenantCoProfileData", value: response?.data?.response },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(tenantSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};


/**
 * @param {getSignupCEPDetailsAPI}
 */
export const getSignupCEPDetailsAPI = ({ start_date, end_date, tenant_id }) => async (dispatch) => {
  try {
    dispatch(tenantSetState([{ key: "loading", value: true }]));
    const response = await api.get(`/get_tenant_signup_cep_details?start_date=${start_date}&end_date=${end_date}&tenant_id=${tenant_id}`);
    dispatch(
      tenantSetState([
        { key: "loading", value: false },
        { key: "signupCEPDetailsData", value: response.data.status === 200 ? response.data : null },
      ])
    );

    return response;
  } catch (error) {
    dispatch(tenantSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {getUserLoginReportAPI}
 */
export const getUserLoginReportAPI = ({ start_date, end_date, tenant_id }) => async (dispatch) => {
  try {
    dispatch(tenantSetState([{ key: "loading", value: true }]));
    const response = await api.get(`/get_user_login_report?start_date=${start_date}&end_date=${end_date}&tenant_id=${tenant_id}`);
    dispatch(
      tenantSetState([
        { key: "loading", value: false },
        { key: "userLoginReportData", value: response.data.status === 200 ? response.data : null },
      ])
    );
    return response;
  } catch (error) {
    dispatch(tenantSetState([{ key: "loading", value: false }]));
  }
};


// ** Create Slice
/**
 * @param {tenantSlice}
 */
const tenantSlice = createSlice({
  name: "tenant",
  initialState: initialStates,
  reducers: {
    tenantSetState: (state, { payload }) => {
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

export const { tenantSetState } = tenantSlice.actions;

const { reducer } = tenantSlice;

export default reducer;
