import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import {
  api,
  apiAIFeature,
  job,
  jobRecruiter,
  project,
  projectIDE,
  uploadFilesURL,
} from "../../axiosCommon";
import { apiUrl } from "../../constants/apiUrl";

const initialStates = {
  loading: false,
  job_overview: null,
  updatePointer: false,
  recommededJobs: [],
  jobDetail: [],
  createdJobs: [],
  appliedJobs: [],
  savedJobs: [],
  job_title: "",
  company: "",
  salary_type: false,
  min_salary: "",
  max_salary: "",
  location: "",
  job_description: "",
  expiry_date: "",
  domain: "",
  skill: "",
  job_role: "",
  responsibilities: "",
  employment_type: "",
  job_type: "",
  industry: "",
  positions: "",
  softskill: "",
  min_experience: "",
  max_experience: "",
  min_relevant_experience: null,
  max_relevant_experience: null,
  degree: "",
  notice_period: "",
  buy_out: "",
  about: "",
  domains: [],
  job_activity: [],
  roles: [],
  softSkills: [],
  degrees: [],
  open_to_job_change: "",
  ready_to_relocate: "",
  notice_period_profile: "",
  serving_notice_period: "",
  current_ctc: "",
  expected_ctc: "",
  reason_for_change: "",
  job_type: "",
  role: "",
  office_timing: "",
  travel_profile: "",
  max_rec_exp: null,
  max_rec_salary: null,
  getProfileMatchPerData: null,
  getMatchCandidatesData: null,
  jobResumeExtractorData: null,
  getShowInterestData: null,
  getJobRequestData: null,
  getCandidateJobProfileData: null,
  jobInterviewerListData: null,
  matchCandidateFilter: null,
  getMatchCandidatesJobActivityData: null,
  addExternalCandidateData: null,
};


/**
 *
 * @param {jobInterviewerListAPI}
 */
export const jobInterviewerListAPI = (payload) => async (dispatch) => {

  try {
    dispatch(jobSetState([{ key: "loading", value: true }]));
    const response = await job.post(`/job_interviewer_list`, payload);
    dispatch(
      jobSetState([
        { key: "loading", value: false },
        { key: "jobInterviewerListData", value: response.data.response },
      ])
    );
    return response;
  } catch (error) {
    dispatch(jobSetState([{ key: "loading", value: false }]));
  }
};

/**
 *
 * @param {showInterestAPI}
 */
export const showInterestAPI = (payload) => async (dispatch) => {

  try {
    dispatch(jobSetState([{ key: "loading", value: true }]));
    const response = await job.post(`/job_interest`, payload);
    dispatch(
      jobSetState([
        { key: "loading", value: false },
        { key: "getShowInterestData", value: response.data.response },
      ])
    );
    return response;
  } catch (error) {
    dispatch(jobSetState([{ key: "loading", value: false }]));
  }
};

/**
 *
 * @param {updateInterestAPI}
 */
export const updateInterestAPI = (payload) => async (dispatch) => {

  try {
    dispatch(jobSetState([{ key: "loading", value: true }]));
    const response = await job.put(`/job_interest`, payload);
    dispatch(
      jobSetState([
        { key: "loading", value: false },
        { key: "getShowInterestData", value: response.data.response },
      ])
    );
    return response;
  } catch (error) {
    dispatch(jobSetState([{ key: "loading", value: false }]));
  }
};

/**
 *
 * @param {getMatchCandidates}
 */
export const getMatchCandidates = (payload) => async (dispatch) => {

  try {
    dispatch(jobSetState([{ key: "loading", value: true }]));
    const response = await job.post(`/get_matching_candidates`, payload);

    dispatch(
      jobSetState([
        { key: "loading", value: false },
        { key: "getMatchCandidatesData", value: response.data.response },
      ])
    );
    return response;
  } catch (error) {
    dispatch(jobSetState([{ key: "loading", value: false }]));
  }
};

/**
 *
 * @param {jobResumeExtractorAPI}
 */
export const jobResumeExtractorAPI = (payload) => async (dispatch) => {

  try {
    dispatch(jobSetState([{ key: "loading", value: false }]));
    const response = await job.post(`/job_resume_extractor`, payload);

    dispatch(
      jobSetState([
        { key: "loading", value: false },
        { key: "jobResumeExtractorData", value: response.data.response },
      ])
    );
    return response;
  } catch (error) {
    dispatch(jobSetState([{ key: "loading", value: false }]));
  }
};

/**
 *
 * @param {addExternalCandidateAPI}
 */
export const addExternalCandidateAPI = (payload) => async (dispatch) => {

  try {
    dispatch(jobSetState([{ key: "loading", value: true }]));
    const response = await job.post(`/external_candidate_operation`, payload);

    dispatch(
      jobSetState([
        { key: "loading", value: false },
        { key: "addExternalCandidateData", value: response.data.response },
      ])
    );
    return response;
  } catch (error) {
    dispatch(jobSetState([{ key: "loading", value: false }]));
  }
};

/**
 *
 * @param {getMatchCandidatesJobActivityAPI}
 */
export const getMatchCandidatesJobActivityAPI = ({ id, job_id }) => async (dispatch) => {

  try {
    dispatch(jobSetState([{ key: "loading", value: true }]));
    const response = await job.get(`/get_candidate_job_activities?candidate_id=${id}&job_id=${job_id}`, null);

    dispatch(
      jobSetState([
        { key: "loading", value: false },
        { key: "getMatchCandidatesJobActivityData", value: response.data.response },
      ])
    );
    return response;
  } catch (error) {
    dispatch(jobSetState([{ key: "loading", value: false }]));
  }
};

/**
 *
 * @param {setMatchCandidateFilter}
 */
export const setMatchCandidateFilter = (payload) => async (dispatch) => {
  dispatch(jobSetState([{ key: "matchCandidateFilter", value: payload }]));
};

/**
 *
 * @param {getCandidateJobProfileAPI}
 */
export const getCandidateJobProfileAPI = ({ id }) => async (dispatch) => {

  try {
    dispatch(jobSetState([{ key: "loading", value: true }]));
    const response = await job.get(`/get_candidate_job_profile?candidate_id=${id}`);

    dispatch(
      jobSetState([
        { key: "loading", value: false },
        { key: "getCandidateJobProfileData", value: response.data.response },
      ])
    );
    return response;
  } catch (error) {
    dispatch(jobSetState([{ key: "loading", value: false }]));
  }
};

/**
 *
 * @param {getJobRequestAPI}
 */
export const getJobRequestAPI = () => async (dispatch) => {

  try {
    dispatch(jobSetState([{ key: "loading", value: true }]));
    const response = await job.get(`/get_job_request`);

    dispatch(
      jobSetState([
        { key: "loading", value: false },
        { key: "getJobRequestData", value: response.data.response },
      ])
    );
    return response;
  } catch (error) {
    dispatch(jobSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {cleanJobStates}
 */
export const cleanJobStates = (payload) => async (dispatch) => {
  dispatch(
    jobSetState([
      { key: "job_title", value: "" },
      { key: "company", value: "" },
      { key: "salary_type", value: false },
      { key: "min_salary", value: "" },
      { key: "max_salary", value: "" },
      { key: "location", value: "" },
      { key: "job_description", value: "" },
      { key: "expiry_date", value: "" },
      { key: "domain", value: "" },
      { key: "skill", value: "" },
      { key: "positions", value: "" },
      { key: "job_role", value: "" },
      { key: "responsibilities", value: "" },
      { key: "employment_type", value: "" },
      { key: "job_type", value: "" },
      { key: "industry", value: "" },
      { key: "softskills", value: "" },
      { key: "softskill", value: "" },
      { key: "min_experience", value: "" },
      { key: "max_experience", value: "" },
      { key: "min_relevant_experience", value: null },
      { key: "max_relevant_experience", value: null },
      { key: "degree", value: "" },
      { key: "notice_period", value: "" },
      { key: "buy_out", value: "" },
      { key: "updatePointer", value: false },
      { key: "open_to_job_change", value: "" },
      { key: "ready_to_relocate", value: "" },
      { key: "notice_period_profile", value: "" },
      { key: "serving_notice_period", value: "" },
      { key: "current_ctc", value: "" },
      { key: "expected_ctc", value: "" },
      { key: "reason_for_change", value: "" },
      { key: "job_type", value: "" },
      { key: "role", value: "" },
      { key: "office_timing", value: "" },
      { key: "travel_profile", value: "" },
    ])
  );
};

/**
 * @param {setJobNameCompanyExpSalary}
 */
export const setJobNameCompanyExpSalary = (payload) => async (dispatch) => {
  dispatch(
    jobSetState([
      { key: "job_title", value: payload.job_title },
      { key: "company", value: payload.company },
      { key: "min_experience", value: payload.min_experience },
      { key: "max_experience", value: payload.max_experience },
      {
        key: "min_relevant_experience",
        value: payload.min_relevant_experience,
      },
      {
        key: "max_relevant_experience",
        value: payload.max_relevant_experience,
      },
    ])
  );
};

/**
 * @param {setSalaryExpectaions}
 */
export const setSalaryExpectaions = (payload) => async (dispatch) => {
  dispatch(
    jobSetState([
      { key: "salary_type", value: payload.salary_type },
      { key: "min_salary", value: payload.min_salary },
      { key: "max_salary", value: payload.max_salary },
    ])
  );
};

/**
 * @param {setSkillsForJobs}
 */
export const setSkillsForJobs = (payload) => async (dispatch) => {
  dispatch(jobSetState([{ key: "skill", value: payload }]));
};

/**
 * @param {getDomains}
 */
export const getDomains = (payload) => async (dispatch) => {
  try {
    dispatch(jobSetState([{ key: "loading", value: true }]));
    const response = await projectIDE.get("/domain?page=1&count=50");

    dispatch(
      jobSetState([
        { key: "domains", value: response.data.response },
        { key: "loading", value: false },
      ])
    );
    return response;
  } catch (error) {
    dispatch(jobSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {getRoles}
 */
export const getRoles = ({ id }) => async (dispatch) => {
  try {
    dispatch(jobSetState([{ key: "loading", value: true }]));
    const response = await api.get("/roles?page=1&count=50&id=" + id);

    dispatch(
      jobSetState([
        { key: "roles", value: response.data.response },
        { key: "loading", value: false },
      ])
    );
    return response;
  } catch (error) {
    dispatch(jobSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {getSoftSkills}
 */
export const getSoftSkills = (payload) => async (dispatch) => {
  try {
    dispatch(jobSetState([{ key: "loading", value: true }]));
    const response = await api.get("/softskills?page=1&count=5");

    dispatch(
      jobSetState([
        { key: "softSkills", value: response.data.response },
        { key: "loading", value: false },
      ])
    );
    return response;
  } catch (error) {
    dispatch(jobSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {getDegree}
 */
export const getDegree = (payload) => async (dispatch) => {
  try {
    dispatch(jobSetState([{ key: "loading", value: true }]));
    const response = await api.get("/degree");

    dispatch(
      jobSetState([
        { key: "degrees", value: response.data.response },
        { key: "loading", value: false },
      ])
    );
    return response;
  } catch (error) {
    dispatch(jobSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {setJobChange}
 */
export const setJobChange = (payload) => async (dispatch) => {
  dispatch(jobSetState([{ key: "open_to_job_change", value: payload }]));
};

/**
 * @param {setRelocate}
 */
export const setRelocate = (payload) => async (dispatch) => {
  dispatch(jobSetState([{ key: "ready_to_relocate", value: payload }]));
};

/**
 * @param {setNoticePeriod}
 */
export const setNoticePeriod = (payload) => async (dispatch) => {
  dispatch(
    jobSetState([
      { key: "notice_period_profile", value: payload.notice_period },
      { key: "serving_notice_period", value: payload.serving_notice_period },
    ])
  );
};

/**
 * @param {setCTC}
 */
export const setCTC = (payload) => async (dispatch) => {
  dispatch(
    jobSetState([
      { key: "current_ctc", value: payload.current_ctc },
      { key: "expected_ctc", value: payload.expected_ctc },
    ])
  );
};

/**
 * @param {setReasonForChange}
 */
export const setReasonForChange = (payload) => async (dispatch) => {
  dispatch(jobSetState([{ key: "reason_for_change", value: payload }]));
};

/**
 * @param {setRoleAndOfficeTiming}}
 */
export const setRoleAndOfficeTiming = (payload) => async (dispatch) => {
  dispatch(
    jobSetState([
      { key: "role", value: payload.role },
      { key: "job_type", value: payload.job_type },
    ])
  );
};

/**
 * @param {setOfficeTiming}
 */
export const setOfficeTiming = (payload) => async (dispatch) => {
  dispatch(
    jobSetState([
      { key: "office_timing", value: payload.office_timing },
      { key: "travel_profile", value: payload.travel_profile },
    ])
  );
};

/**
 * @param {setDomain}
 */
export const setDomain = (payload) => async (dispatch) => {
  dispatch(jobSetState([{ key: "domain", value: payload }]));
};

/**
 * @param {setRoles}
 */
export const setRoles = (payload) => async (dispatch) => {
  dispatch(jobSetState([{ key: "job_role", value: payload }]));
};

/**
 * @param {setSoftSkills}
 */
export const setSoftSkills = (payload) => async (dispatch) => {
  dispatch(jobSetState([{ key: "softskill", value: payload }]));
};

/**
 * @param {setDegree}
 */
export const setDegree = (payload) => async (dispatch) => {
  dispatch(jobSetState([{ key: "degree", value: payload }]));
};

/**
 * @param {setResponsibilities}
 */
export const setResponsibilities = (payload) => async (dispatch) => {
  dispatch(jobSetState([{ key: "responsibilities", value: payload }]));
};

/**
 * @param {setJobDescription}
 */
export const setJobDescription = (payload) => async (dispatch) => {
  dispatch(jobSetState([{ key: "job_description", value: payload }]));
};

/**
 * @param {setJobAbout}
 */
export const setJobAbout = (payload) => async (dispatch) => {
  dispatch(jobSetState([{ key: "about", value: payload }]));
};

/**
 * @param {setJobActivity}
 */
export const setJobActivity = (payload) => async (dispatch) => {
  dispatch(jobSetState([{ key: "job_activity", value: payload }]));
};

/**
 * @param {setUpdatePointer}
 */
export const setUpdatePointer = (payload) => async (dispatch) => {
  dispatch(jobSetState([{ key: "updatePointer", value: payload }]));
};

/**
 * @param {setJobDetails}
 */
export const setJobDetails = (payload) => async (dispatch) => {
  dispatch(
    jobSetState([
      { key: "location", value: payload.location },
      { key: "employment_type", value: payload.employment_type },
      { key: "job_type", value: payload.job_type },
      { key: "industry", value: payload.industry },
      { key: "positions", value: payload.positions },
      { key: "notice_period", value: payload.notice_period },
      { key: "expiry_date", value: payload.expiry_date },
    ])
  );
};

/**
 * @param {postJob}
 */
export const postJob = (payload) => async (dispatch) => {
  try {
    dispatch(jobSetState([{ key: "loading", value: true }]));
    const response = await job.post("/job-posting", payload);

    dispatch(jobSetState([{ key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(jobSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {getAIDataAPI}
 */
export const getAIDataAPI = ({ url, payload }) => async (dispatch) => {
  try {
    dispatch(jobSetState([{ key: "loading", value: true }]));
    const response = await apiAIFeature.post(url, payload);

    dispatch(jobSetState([{ key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(jobSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {updateJob}
 */
export const updateJob = (payload) => async (dispatch) => {
  try {
    dispatch(jobSetState([{ key: "loading", value: true }]));
    const response = await job.put("/job-posting", payload);

    dispatch(jobSetState([{ key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(jobSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {postJobProile}
 */
export const postJobProile = (payload) => async (dispatch) => {
  try {
    dispatch(jobSetState([{ key: "loading", value: true }]));
    const response = await job.post("/candidate-job-profile", payload);

    dispatch(jobSetState([{ key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(jobSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {deleteJob}
 */
export const deleteJob = (payload) => async (dispatch) => {
  try {
    dispatch(jobSetState([{ key: "loading", value: true }]));
    const response = await job.delete(`/job-posting?id=${payload}`);

    dispatch(jobSetState([{ key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(jobSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {getRecommendedJobs}
 */
export const getRecommendedJobs = (payload) => async (dispatch) => {
  try {
    dispatch(jobSetState([{ key: "loading", value: true }]));
    const response = await job.get("/recommended-jobs?page=1&count=100");

    let max_exp = _.maxBy(response.data.response, function (o) {
      return o.max_relevant_experience;
    });
    let max_salary = _.maxBy(response.data.response, function (o) {
      return o.max_salary;
    });
    dispatch(
      jobSetState([
        { key: "loading", value: false },
        { key: "recommededJobs", value: response.data.response },
        { key: "max_rec_exp", value: max_exp.max_relevant_experience },
        { key: "max_rec_salary", value: max_salary.max_salary },
      ])
    );
    return response;
  } catch (error) {
    dispatch(jobSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {applyToJob}
 */
export const applyToJob = (payload) => async (dispatch) => {
  try {
    dispatch(jobSetState([{ key: "loading", value: true }]));
    const response = await job.post("/job-application", payload);

    dispatch(jobSetState([{ key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(jobSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {getProfileMatchPerAPI}
 */
export const getProfileMatchPerAPI = (payload) => async (dispatch) => {
  try {
    dispatch(jobSetState([{ key: "loading", value: true }]));
    const response = await job.post("/total_profile_match_percentage", payload);
    dispatch(jobSetState([{ key: "loading", value: false }, { key: "getProfileMatchPerData", value: response?.data?.response }]));
    return response;
  } catch (error) {
    dispatch(jobSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {getJobDetail}
 */
export const getJobDetail = (payload) => async (dispatch) => {
  try {
    dispatch(jobSetState([{ key: "loading", value: true }]));
    const response = await job.get(`/job-details?id=${payload}`);

    dispatch(
      jobSetState([
        { key: "loading", value: false },
        { key: "jobDetail", value: response.data.response },
      ])
    );
    return response;
  } catch (error) {
    dispatch(jobSetState([{ key: "loading", value: false }]));
  }
};
/**
 * @param {removeJobDetail}
 */
export const removeJobDetail = (payload) => async (dispatch) => {
  dispatch(
    jobSetState([
      { key: "loading", value: false },
      { key: "jobDetail", value: null },
    ])
  );

};

/**
 * @param {getCreatedJobs}
 */
export const getCreatedJobs = (payload) => async (dispatch) => {
  try {
    dispatch(jobSetState([{ key: "loading", value: true }]));
    const response = await job.get(`/job-posting?page=1&count=100`);

    dispatch(
      jobSetState([
        { key: "loading", value: false },
        { key: "createdJobs", value: response.data.response },
      ])
    );
    return response;
  } catch (error) {
    dispatch(jobSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {saveJob}
 */
export const saveJob = (payload) => async (dispatch) => {

  try {
    dispatch(jobSetState([{ key: "loading", value: true }]));
    const response = await job.post(`/saved-job`, payload);

    dispatch(jobSetState([{ key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(jobSetState([{ key: "loading", value: false }]));
  }
};

/**
 *
 * @param {unSaveJob}
 */
export const unSaveJob = (payload) => async (dispatch) => {
  try {
    dispatch(jobSetState([{ key: "loading", value: true }]));
    const response = await job.post(`/saved-job`, payload);

    dispatch(
      jobSetState([
        { key: "loading", value: false },
        { key: "createdJobs", value: response.data.response },
      ])
    );
    return response;
  } catch (error) {
    dispatch(jobSetState([{ key: "loading", value: false }]));
  }
};

/**
 *
 * @param {getSavedJobs}
 */
export const getSavedJobs = (payload) => async (dispatch) => {

  try {
    dispatch(jobSetState([{ key: "loading", value: true }]));
    const response = await job.get(`/saved-job?page=1&count=5`);

    dispatch(
      jobSetState([
        { key: "loading", value: false },
        { key: "savedJobs", value: response.data.response },
      ])
    );
    return response;
  } catch (error) {
    dispatch(jobSetState([{ key: "loading", value: false }]));
  }
};

/**
 *
 * @param {getAppliedJobs}
 */
export const getAppliedJobs = (payload) => async (dispatch) => {

  try {
    dispatch(jobSetState([{ key: "loading", value: true }]));
    const response = await job.get(`/job-application?page=1&count=100`);

    let res = _.uniqBy(response.data.response, "job_id");
    dispatch(
      jobSetState([
        { key: "loading", value: false },
        { key: "appliedJobs", value: res },
      ])
    );
    return response;
  } catch (error) {
    dispatch(jobSetState([{ key: "loading", value: false }]));
  }
};

/**
 *
 * @param {postJobForm}
 */
export const postJobForm = (payload) => async (dispatch) => {

  try {
    // dispatch(jobSetState([{ key: "loading", value: true }]));
    // const response = await job.get(`/job-posting?page=1&count=10`);
    //
    // dispatch(
    //   jobSetState([
    //     { key: "loading", value: false },
    //     { key: "createdJobs", value: response.data.response },
    //   ])
    // );
    // return response;
  } catch (error) {
    // dispatch(jobSetState([{ key: "loading", value: false }]));
  }
};

/**
 *
 * @param {getJobOverview}
 */
export const getJobOverview = (payload) => async (dispatch) => {

  try {
    dispatch(jobSetState([{ key: "loading", value: true }]));
    const response = await job.get(`/candidate-job-overview`);

    dispatch(
      jobSetState([
        { key: "loading", value: false },
        { key: "job_overview", value: response.data.response },
      ])
    );
    return response;
  } catch (error) {
    dispatch(jobSetState([{ key: "loading", value: false }]));
  }
};

// ** Create Slice
/**
 * @param {jobSlice}
 */
const jobSlice = createSlice({
  name: "job",
  initialState: initialStates,
  reducers: {
    jobSetState: (state, { payload }) => {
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

export const { jobSetState } = jobSlice.actions;

const { reducer } = jobSlice;

export default reducer;
