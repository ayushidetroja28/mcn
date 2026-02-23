import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import { apiFeedback, apiSession, cep, feedbackByExperts } from "../../axiosCommon";

const initialStates = {
  error: {},
  loading: false,
  loadingPastSession: false,
  upcomingSessionData: [],
  allSessionData: 0,
  pendingSessionData: 0,
  confirmSessionData: 0,
  interviewerListData: [],
  scheduleInterviewData: {},
  cancelInterviewByCandidateData: {},
  cancelInterviewerListData: [],
  rejectInterviewerListData: [],
  cancelInterviewerListDataPagination: null,
  rejectInterviewerListDataPagination: null,
  pendingProfessionalSessionData: [],
  pendingProfessionalSessionPaginationData: null,
  upcomingProfessionalSessionData: [],
  upcomingProfessionalSessionPaginationData: null,
  rejectAcceptInterviewByInterviewerData: {},
  pastProfessionalSessionData: [],
  pastProfessionalSessionPaginationData: null,
  pastSessionData: [],
  pastSessionDataPagination: null,
  pastSessionFeedbackDetailsData: {},
  getInterviewByIDData: null,
  getTimeSlot: [],
  doneInterviewSessionData: {},
  submitSessionFeedbackData: {},
  getSessionNotesData: [],
  addSessionNotesData: {},
  updateSessionNotesData: {},
  deleteSessionNotesData: {},
  updateParticipantsData: {},
  completeInterviewData: {},
  getAllCEPData: null,
  getAllCEPDataPagination: null,
  getCEPPlanByIDData: null,
  updateCEPPlanByIDData: null,
  feedbackIndex: null,
  performanceData: null,
  loading2: false,
  upcomingSessionDataPagination: false,
  userProfileData: null,
};


/**
* @param {getUserProfileAPI}
*/
export const getUserProfileAPI = (data) =>
  async (dispatch) => {
    try {
      dispatch(sessionSetState([{ key: "loading", value: true }]));
      const response = await apiFeedback.post("/get_candidate_profile", data);
      if (response) {
        dispatch(
          sessionSetState([
            { key: "loading", value: false },
            { key: "error", value: {} },
            { key: "userProfileData", value: response?.data?.response?.[0] },
          ])
        );
      }
      return response;
    } catch (error) {
      dispatch(sessionSetState([{ key: "loading", value: false }]));
      return error?.response?.data;
    }
  };

/**
 * @param {performanceAPI}
 */
export const performanceAPI = ({ module_name, cep_plan_id }) => async (dispatch) => {
  try {
    dispatch(sessionSetState([{ key: "loading", value: false }]));
    const response = await apiSession.get(`/evaluate_performance?module=${module_name}${cep_plan_id ? `&cep_plan_id=${cep_plan_id}` : ''}`, null);
    if (response) {
      dispatch(
        sessionSetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          { key: "performanceData", value: response?.data?.response },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(sessionSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
 * @param {checkUpcomingSessionAPI}
 */
export const checkUpcomingSessionAPI = (data) => async (dispatch) => {
  try {
    dispatch(sessionSetState([{ key: "loading", value: true }]));
    const response = await apiSession.get(data.path, null);
    if (response) {
      dispatch(
        sessionSetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          { key: "checkUpcomingSessionData", value: response?.data?.response },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(sessionSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
 * @param {upcomingSessionAPI}
 */
export const upcomingSessionAPI = (data) => async (dispatch) => {
  try {
    dispatch(sessionSetState([{ key: "loading", value: true }]));
    const response = await apiSession.get(data.path, null);
    if (response) {
      dispatch(
        sessionSetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          { key: "upcomingSessionData", value: response?.data?.response },
          { key: "upcomingSessionDataPagination", value: response?.data?.pagination },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(sessionSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
 * @param {allSessionAPI}
 */
export const allSessionAPI = (data) => async (dispatch) => {
  try {
    dispatch(sessionSetState([{ key: "loading", value: true }]));
    const response = await apiSession.get(data.path, null);
    if (response) {
      dispatch(
        sessionSetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          { key: "allSessionData", value: response?.data?.pagination?.total_records },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(sessionSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
 * @param {confirmSessionAPI}
 */
export const confirmSessionAPI = (data) => async (dispatch) => {
  try {
    dispatch(sessionSetState([{ key: "loading", value: true }]));
    const response = await apiSession.get(data.path, null);
    if (response) {
      dispatch(
        sessionSetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          { key: "confirmSessionData", value: response?.data?.pagination?.total_records },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(sessionSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
 * @param {pendingSessionAPI}
 */
export const pendingSessionAPI = (data) => async (dispatch) => {
  try {
    dispatch(sessionSetState([{ key: "loading", value: true }]));
    const response = await apiSession.get(data.path, null);
    if (response) {
      dispatch(
        sessionSetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          { key: "pendingSessionData", value: response?.data?.pagination?.total_records },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(sessionSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};


/**
 * @param {interviewerListAPI}
 */
export const interviewerListAPI = (data) => async (dispatch) => {
  try {
    dispatch(sessionSetState([{ key: "loading", value: true }]));
    const response = await apiSession.post(data.path, data.skill);
    if (response) {
      dispatch(
        sessionSetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          { key: "interviewerListData", value: response?.data?.response },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(sessionSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
 * @param {cancelInterviewerListAPI}
 */
export const cancelInterviewerListAPI = (data) => async (dispatch) => {
  try {
    dispatch(sessionSetState([{ key: "loading", value: true }]));
    const response = await apiSession.get(data.path, null);
    if (response) {
      dispatch(
        sessionSetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          { key: "cancelInterviewerListData", value: response?.data?.response },
          { key: "cancelInterviewerListDataPagination", value: response?.data?.pagination },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(sessionSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
 * @param {rejectInterviewerListAPI}
 */
export const rejectInterviewerListAPI = (data) => async (dispatch) => {
  try {
    dispatch(sessionSetState([{ key: "loading", value: true }]));
    const response = await apiSession.get(data.path, null);
    if (response) {
      dispatch(
        sessionSetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          { key: "rejectInterviewerListData", value: response?.data?.response },
          { key: "rejectInterviewerListDataPagination", value: response?.data?.pagination },

        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(sessionSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
 * @param {scheduleInterviewAPI}
 */
export const scheduleInterviewAPI = (data) => async (dispatch) => {
  try {
    dispatch(sessionSetState([{ key: "loading", value: true }]));
    const response = await apiSession.post(data.path, data.data);
    if (response) {
      dispatch(
        sessionSetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          { key: "scheduleInterviewData", value: response?.data?.response },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(sessionSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
 * @param {cancelInterviewByCandidateAPI}
 */
export const cancelInterviewByCandidateAPI = (data) => async (dispatch) => {
  try {
    dispatch(sessionSetState([{ key: "loading", value: true }]));
    const response = await apiSession.put(data.path, data.data);
    if (response) {
      dispatch(
        sessionSetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          {
            key: "cancelInterviewByCandidateData",
            value: response?.data?.response,
          },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(sessionSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
 * @param {getInterviewByIDAPI}
 */
export const getInterviewByIDAPI = (data) => async (dispatch) => {
  try {
    dispatch(sessionSetState([{ key: "loading", value: true }]));
    const response = await apiSession.get(data.path, null);
    if (response) {
      dispatch(
        sessionSetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          { key: "getInterviewByIDData", value: response?.data?.response?.[0] },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(sessionSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
 * @param {getTimeSlotAPI}
 */
export const getTimeSlotAPI = (data) => async (dispatch) => {
  try {
    dispatch(sessionSetState([{ key: "loading", value: true }]));
    const response = await apiSession.post(data.path, data.payload);
    console.log("----response------", response);

    if (response?.data?.statusCode === 200) {
      dispatch(
        sessionSetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          { key: "getTimeSlot", value: response?.data?.response },
        ])
      );
    } else {
      dispatch(
        sessionSetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          { key: "getTimeSlot", value: [] },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(sessionSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
 * @param {updateParticipantsAPI}
 */
export const updateParticipantsAPI = (data) => async (dispatch) => {
  try {
    dispatch(sessionSetState([{ key: "loading", value: true }]));
    const response = await apiSession.put(data.path, data.data);
    if (response) {
      dispatch(
        sessionSetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          { key: "updateParticipantsData", value: response?.data },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(sessionSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
 * @param {updateResumeInstanceAPI}
 */
export const updateResumeInstanceAPI = (data) => async (dispatch) => {
  try {
    dispatch(sessionSetState([{ key: "loading", value: true }]));
    const response = await apiSession.put("/interview-requests", data);
    if (response) {
      dispatch(
        sessionSetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(sessionSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
 * @param {getNextQuestionAPI}
 */
export const getNextQuestionAPI = (data) => async (dispatch) => {
  try {
    dispatch(sessionSetState([{ key: "loading", value: true }]));
    const response = await apiSession.get(`/resume_evaluation/questions/next?email=${localStorage.getItem("email")}`, null);
    if (response) {
      dispatch(
        sessionSetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(sessionSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
 * @param {clearInterviewByIDData}
 */
export const clearInterviewByIDData = () => async (dispatch) => {
  dispatch(sessionSetState([{ key: "getInterviewByIDData", value: null }]));
};

/**
 * @param {submitSessionFeedbackAPI}
 */
export const submitSessionFeedbackAPI = (data) => async (dispatch) => {
  try {
    dispatch(sessionSetState([{ key: "loading", value: true }]));
    const response = await feedbackByExperts.post(data.path, data.data);
    if (response) {
      dispatch(
        sessionSetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          { key: "submitSessionFeedbackData", value: response?.data?.response },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(sessionSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
 * @param {getSessionNotesAPI}
 */
export const getSessionNotesAPI = (data) => async (dispatch) => {
  try {
    dispatch(sessionSetState([{ key: "loading", value: true }]));
    const response = await apiSession.get(data.path, null);
    if (response) {
      dispatch(
        sessionSetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          { key: "getSessionNotesData", value: response?.data?.response },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(sessionSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
 * @param {addSessionNotesAPI}
 */
export const addSessionNotesAPI = (data) => async (dispatch) => {
  try {
    dispatch(sessionSetState([{ key: "loading", value: true }]));
    const response = await apiSession.post(data.path, data.data);
    if (response) {
      dispatch(
        sessionSetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          { key: "addSessionNotesData", value: response?.data?.response },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(sessionSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
 * @param {updateSessionNotesAPI}
 */
export const updateSessionNotesAPI = (data) => async (dispatch) => {
  try {
    dispatch(sessionSetState([{ key: "loading", value: true }]));
    const response = await apiSession.put(data.path, data.data);
    if (response) {
      dispatch(
        sessionSetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          { key: "updateSessionNotesData", value: response?.data?.response },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(sessionSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
 * @param {deleteSessionNotesAPI}
 */
export const deleteSessionNotesAPI = (data) => async (dispatch) => {
  try {
    dispatch(sessionSetState([{ key: "loading", value: true }]));
    const response = await apiSession.delete(data.path, null);
    if (response) {
      dispatch(
        sessionSetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          { key: "deleteSessionNotesData", value: response?.data?.response },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(sessionSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

//  INTERVIEWER

/**
 * @param {rejectAcceptInterviewByInterviewerAPI}
 */
export const rejectAcceptInterviewByInterviewerAPI =
  (data) => async (dispatch) => {
    try {
      dispatch(sessionSetState([{ key: "loading", value: true }]));
      const response = await apiSession.put(data.path, data.data);
      if (response) {
        dispatch(
          sessionSetState([
            { key: "loading", value: false },
            { key: "error", value: {} },
            {
              key: "rejectAcceptInterviewByInterviewerData",
              value: response?.data?.response,
            },
          ])
        );
      }
      return response;
    } catch (error) {
      dispatch(sessionSetState([{ key: "loading", value: false }]));
      return error?.response?.data;
    }
  };

/**
 * @param {pendingProfessionalSessionAPI}
 */
export const pendingProfessionalSessionAPI = (data) => async (dispatch) => {
  try {
    dispatch(sessionSetState([{ key: "loading", value: true }]));
    const response = await apiSession.get(data.path, null);
    if (response) {
      dispatch(
        sessionSetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          {
            key: "pendingProfessionalSessionData",
            value: response?.data?.response,
          },
          {
            key: "pendingProfessionalSessionPaginationData",
            value: response?.data?.pagination,
          },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(sessionSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
 * @param {upcomingProfessionalSessionAPI}
 */
export const upcomingProfessionalSessionAPI = (data) => async (dispatch) => {
  try {
    dispatch(sessionSetState([{ key: "loading", value: true }]));
    const response = await apiSession.get(data.path, null);
    if (response) {
      dispatch(
        sessionSetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          {
            key: "upcomingProfessionalSessionData",
            value: response?.data?.response,
          },
          {
            key: "upcomingProfessionalSessionPaginationData",
            value: response?.data?.pagination,
          },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(sessionSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
 * @param {pastSessionAPI}
 */
export const pastSessionAPI = (data) => async (dispatch) => {
  try {
    dispatch(sessionSetState([{ key: "loading", value: true }]));
    const response = await apiSession.get(data.path, null);
    if (response) {
      dispatch(
        sessionSetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          { key: "pastSessionData", value: response?.data?.response },
          { key: "pastSessionDataPagination", value: response?.data?.pagination },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(sessionSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
 * @param {pastSessionFeedbackDetailsAPI}
 */
export const pastSessionFeedbackDetailsAPI = (data) => async (dispatch) => {
  try {
    dispatch(sessionSetState([{ key: "loadingPastSession", value: true }]));
    const response = await feedbackByExperts.get(data.path, null);
    if (response) {
      dispatch(
        sessionSetState([
          { key: "loadingPastSession", value: false },
          { key: "error", value: {} },
          { key: "pastSessionFeedbackDetailsData", value: response?.data },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(sessionSetState([{ key: "loadingPastSession", value: false }]));
    return error?.response?.data;
  }
};

/**
 * @param {pastProfessionalSessionAPI}
 */
export const pastProfessionalSessionAPI = (data) => async (dispatch) => {
  try {
    dispatch(sessionSetState([{ key: "loading", value: true }]));
    const response = await apiSession.get(data.path, null);
    if (response) {
      dispatch(
        sessionSetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          {
            key: "pastProfessionalSessionData",
            value: response?.data?.response,
          },
          {
            key: "pastProfessionalSessionPaginationData",
            value: response?.data?.pagination,
          },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(sessionSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
 * @param {doneInterviewSessionAPI}
 */
export const doneInterviewSessionAPI = (data) => async (dispatch) => {
  try {
    dispatch(sessionSetState([{ key: "loading", value: true }, { key: "loading2", value: true }]));
    const response = await apiSession.put(data.path, data.data);
    if (response) {
      dispatch(
        sessionSetState([
          { key: "loading", value: false },
          { key: "loading2", value: false },
          { key: "error", value: {} },
          { key: "doneInterviewSessionData", value: response?.data?.response },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(sessionSetState([{ key: "loading", value: false }, { key: "loading2", value: false }]));
    return error?.response?.data;
  }
};

/**
 * @param {AiInterviewFeedback}
 */
export const AiInterviewFeedback = (data) => async (dispatch) => {
  try {
    dispatch(sessionSetState([{ key: "loading", value: true }]));
    const response = await apiSession.post("/ai_interview", data);
    if (response) {
      dispatch(sessionSetState([{ key: "loading", value: false }]));
    }
    return response;
  } catch (error) {
    dispatch(sessionSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
* @param {completeInterviewApi}
*/
export const completeInterviewApi = (data) =>
  async (dispatch) => {
    try {
      dispatch(sessionSetState([{ key: "loading", value: true }]));
      const response = await apiSession.put("/complete-interview", data);
      if (response) {
        dispatch(sessionSetState([
          { key: "loading", value: false },
          { key: "error", value: {} },
          { key: "completeInterviewData", value: response?.data },
        ]));
      }
      return response;
    } catch (error) {
      dispatch(sessionSetState([{ key: "loading", value: false }]));
      return error?.response?.data;
    }
  };

/**
* @param {getAllCEPAPI}
*/
export const getAllCEPAPI = ({ count, page }) => async (dispatch) => {
  try {
    dispatch(sessionSetState([{ key: "loading", value: true }]));
    const response = await cep.get(`/cep?count=${count}&page=${page}`, null);
    if (response) {
      dispatch(sessionSetState([
        { key: "loading", value: false },
        { key: "error", value: {} },
        { key: "getAllCEPData", value: response?.data?.response },
        { key: "getAllCEPDataPagination", value: response?.data?.pagination },
      ]));
    }
    return response;
  } catch (error) {
    dispatch(sessionSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
* @param {getCEPPlanByIDAPI}
*/
export const getCEPPlanByIDAPI = ({ id }) => async (dispatch) => {
  try {
    dispatch(sessionSetState([{ key: "loading", value: true }]));
    const response = await cep.get("/cep/" + id, null);
    if (response) {
      dispatch(sessionSetState([
        { key: "loading", value: false },
        { key: "error", value: {} },
        { key: "getCEPPlanByIDData", value: response?.data?.response },
      ]));
    }
    return response;
  } catch (error) {
    dispatch(sessionSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
* @param {updateCEPPlanByIDAPI}
*/
export const updateCEPPlanByIDAPI = ({ id, data }) => async (dispatch) => {
  try {
    dispatch(sessionSetState([{ key: "loading", value: true }]));
    const response = await cep.put("/cep/" + id, data);
    if (response) {
      dispatch(sessionSetState([
        { key: "loading", value: false },
        { key: "error", value: {} },
        { key: "updateCEPPlanByIDData", value: response?.data },
      ]));
    }
    return response;
  } catch (error) {
    dispatch(sessionSetState([{ key: "loading", value: false }]));
    return error?.response?.data;
  }
};

/**
 * @param {setFeedbackIndex}
 */
export const setFeedbackIndex = (data) => async (dispatch) => {
  dispatch(sessionSetState([{ key: "feedbackIndex", value: data }]));
};

// ** Create Slice
/**
 * @param {sessionSlice}
 */
const sessionSlice = createSlice({
  name: "session",
  initialState: initialStates,
  reducers: {
    sessionSetState: (state, { payload }) => {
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

export const { sessionSetState } = sessionSlice.actions;

const { reducer } = sessionSlice;

export default reducer;
