import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import {
  test,
  submitTest,
  testResponse,
  api,
  apiFeedback,
  uploadFilesURL,
  submitTrainingAPI,
} from "../../axiosCommon";
import { apiUrl } from "../../constants/apiUrl";
import { getDate } from "../../components/Survey/utilities/helpers";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import moment from "moment";

const initialStates = {
  loading: false,
  skillTree: null,
  questionCounter: 0,
  questionSetWithIds: null,
  questions_set: [],
  skills: [],
  testTime: 0,
  totalQuestions: 0,
  remainingTestTime: 0,
  activeQuestionTime: 0,
  testResult: null,
  testList: [],
  testPagination: null,
  attemptingTest: null,
  questionTime: [],
  responseForm: [],
  newQuestion: null,
  testId: null,
  profile: null,
  test_session_id: null,
  next_array: [],
  reviewQuestionSet: null,
  disableNext: false,
  codeLanguage: "javascript",
  directlyCreateResponsePointer: false,
  attemptedTests: [],
  getRandomQuestionsData: [],
  testName: "",
  reviewData: null,
};

const getSeconds = (questionTime) => {
  let hms = questionTime;
  let a = hms.split(":");
  let seconds = +a[0] * 60 * 60 + +a[1] * 60 + +a[2];
  return seconds;
};

const getTime = (data) => {
  let hours = new Date(data).getHours();
  let minutes = new Date(data).getMinutes();
  let suffix = "";
  if (hours >= 11) {
    suffix = "PM";
  } else {
    suffix = "AM";
  }
  return `${moment(data).format("hh:mm a")}`;
};

/**
 * @param {cleanStates}
 */
export const cleanStates = () => async (dispatch) => {
  dispatch(
    testSetState([
      { key: "loading", value: false },
      { key: "skillTree", value: null },
      { key: "questionCounter", value: 0 },
      { key: "reviewData", value: null },
      { key: "questionSetWithIds", value: null },
      { key: "questions_set", value: [] },
      { key: "skills", value: [] },
      { key: "testTime", value: 0 },
      { key: "totalQuestions", value: 0 },
      { key: "remainingTestTime", value: 0 },
      { key: "activeQuestionTime", value: 0 },
      { key: "testResult", value: null },
      { key: "testList", value: [] },
      { key: "attemptingTest", value: null },
      { key: "questionTime", value: [] },
      { key: "responseForm", value: [] },
      { key: "getRandomQuestionsData", value: [] },
      { key: "newQuestion", value: null },
      { key: "testId", value: null },
      { key: "test_session_id", value: null },
      { key: "disableNext", value: false },
      { key: "codeLanguage", value: "javascript" },
      { key: "directlyCreateResponsePointer", value: false },
    ])
  );
  try {
    dispatch(testSetState([{ key: "loading", value: true }]));
    const profileResponse = await apiFeedback.post("/get_candidate_profile", {
      candidate_ids: [Number(localStorage.getItem("user_id"))],
    });
    if (profileResponse) {
      dispatch(
        testSetState([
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
              exp: profileResponse.data.response[0].relevant_experience,
            },
          },
        ])
      );
    }
    dispatch(testSetState([{ key: "loading", value: false }]));
    return true;
  } catch {
    dispatch(testSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {getFileUploadURL}
 */
export const getFileUploadURL = (payload) => async (dispatch) => {
  try {
    dispatch(testSetState([{ key: "loading", value: true }]));
    const response = await uploadFilesURL.post("/upload-files", payload);
    dispatch(testSetState([{ key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(testSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {getSignedURL}
 */
export const getSignedURL = (payload) => async (dispatch) => {
  try {
    dispatch(testSetState([{ key: "loading", value: true }]));
    const response = await uploadFilesURL.post("/get_signed_url", payload);
    dispatch(testSetState([{ key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(testSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {getAttemptedTests}
 */
export const getAttemptedTests = (payload) => async (dispatch) => {
  try {
    dispatch(testSetState([{ key: "loading", value: true }]));
    const response = await submitTest.get("/attempted-tests");
    dispatch(
      testSetState([
        { key: "loading", value: false },
        { key: "attemptedTests", value: response.data.response },
      ])
    );
    return response;
  } catch (error) {
    dispatch(testSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {getPerformanceTest}
 */
export const getPerformanceTest = (payload) => async (dispatch) => {
  try {
    dispatch(testSetState([{ key: "loading", value: true }]));
    const response = await submitTest.get("/get_test_performance");
    dispatch(
      testSetState([
        { key: "loading", value: false },
        { key: "getPerformanceData", value: response.data.response },
      ])
    );
    return response;
  } catch (error) {
    dispatch(testSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {getCEPPerformanceTest}
 */
export const getCEPPerformanceTest = ({ cep_plan_id }) => async (dispatch) => {
  try {
    dispatch(testSetState([{ key: "loading", value: true }]));
    const response = await submitTest.get(`/get_test_performance?cep_plan_id=${cep_plan_id}`);
    dispatch(
      testSetState([
        { key: "loading", value: false },
        { key: "getPerformanceData", value: response.data.response },
      ])
    );
    return response;
  } catch (error) {
    dispatch(testSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {getRandomQuestions}
 */
export const getRandomQuestions = ({ id }) => async (dispatch) => {
  try {
    dispatch(testSetState([{ key: "loading", value: true }]));
    const response = await test.get(`/random-questions?id=${id}`);
    dispatch(
      testSetState([
        { key: "loading", value: false },
        { key: "getRandomQuestionsData", value: response.data.response },
      ])
    );
    return response;
  } catch (error) {
    dispatch(testSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {getTest}
 */
export const getTest = (payload) => async (dispatch) => {
  try {
    dispatch(testSetState([{ key: "loading", value: true }]));
    const response = await test.post(apiUrl.GET_TEST_LIST + '?page=1&count=50', payload);
    if (response.data.statusCode === 200) {
      dispatch(testSetState([{ key: "skills", value: payload }]));
      dispatch(
        testSetState([{ key: "testList", value: response.data.response }])
      );
      if (response.data.response?.length === 0) {
        // toast.error("No test available for this skill");
        dispatch(testSetState([{ key: "loading", value: false }]));
      }
    }
    dispatch(testSetState([{ key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(testSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {getAllTest}
 */
export const getAllTest = ({ skills, page, count }) => async (dispatch) => {
  try {
    dispatch(testSetState([{ key: "loading", value: true }]));
    const response = await test.post('/get_test' + `?page=${page}&count=${count}`, { "skills": skills });

    if (response.data.statusCode === 200) {
      dispatch(testSetState([{ key: "skills", value: skills }]));
      dispatch(
        testSetState([{ key: "testList", value: response.data.response }, { key: "testPagination", value: response.data.pagination }])
      );
      if (response.data.response?.length === 0) {
        // toast.error("No test available for this skill");
        dispatch(testSetState([{ key: "loading", value: false }]));
      }
    }
    dispatch(testSetState([{ key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(testSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {setTestSessionID}
 */
export const setTestSessionID = (payload) => async (dispatch) => {
  dispatch(
    testSetState([
      { key: "test_session_id", value: payload },
    ])
  );
};



/**
 * @param {postTestResponse}
 */
export const postTestResponse = (payload) => async (dispatch) => {
  let allIds = [];
  try {
    dispatch(testSetState([{ key: "loading", value: true }]));
    const response = await submitTest.post(
      apiUrl.SUBMIT_TEST_RESPONSE,
      payload
    );
    if (response) {
      // response.data.response.updated_questions_list.forEach((question) => {
      //   allIds.push(question.id);
      // });
      dispatch(
        testSetState([
          { key: "loading", value: false },
          // { key: "questionSetWithIds", value: allIds },
          { key: "test_session_id", value: response.data.response.id },
        ])
      );
      return response;
    }
  } catch (error) {
    dispatch(testSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {putTestResponse}
 */
export const putTestResponse = (payload) => async (dispatch) => {
  let allIds = [];
  try {
    dispatch(testSetState([{ key: "loading", value: true }]));
    const response = await submitTest.put(apiUrl.SUBMIT_TEST_RESPONSE, payload);
    response.data.response.questions_list.forEach((question) => {
      allIds.push(question.id);
    });
    dispatch(
      testSetState([
        { key: "loading", value: false },
        { key: "questionSetWithIds", value: allIds },
      ])
    );
    return response;
  } catch (error) {
    dispatch(testSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {putTestResponseAndGetResult}
 */
export const putTestResponseAndGetResult = (payload) => async (dispatch) => {

  try {
    dispatch(testSetState([{ key: "loading", value: true }]));
    const response = await submitTest.put(apiUrl.SUBMIT_TEST_RESPONSE, payload);
    let finalResponse;

    if (response) {
      const result = await testResponse.get("", {
        params: { id: response.data.response.id },
      });
      if (result.data.response === "Under process") {
        return {
          redirect: true,
        };
      } else {
        finalResponse = result;

        let tmp = {};
        let tmp_skill = [];
        let tmp_attempted = [];
        let tmp_pending = [];
        result.data.response.skill_wise_evaluation.forEach((skill) => {
          tmp_skill.push(skill.skill);
          tmp_attempted.push(skill.attempted_questions);
          tmp_pending.push(skill.pending_questions);
        });
        tmp.skill = tmp_skill;
        tmp.pending = tmp_pending;
        tmp.attempted = tmp_attempted;
        tmp.result = result.data.response?.test_details?.test_result;
        tmp.name = result.data.response?.test_details?.test_name;
        tmp.marksObtained = result.data.response?.test_details?.obtained_marks;
        tmp.passingMarks = result.data.response?.test_details?.passing_marks;
        tmp.totalMarks = result.data.response?.test_details?.total_marks;
        tmp.percentage = Math.round(
          (result.data.response?.test_details?.obtained_marks /
            result.data.response?.test_details?.total_marks) *
          100
        );
        let percentile_tmp = result.data.response?.test_details?.percentile;
        tmp.percentile = percentile_tmp ? percentile_tmp.toString().slice(0, 4) : '';
        tmp.rank = result.data.response?.test_details?.rank;
        tmp.review = result.data.response?.test_details?.review_and_rating;
        tmp.completedOn = `${getDate(
          result.data.response?.test_details?.completed_on
        )} ${getTime(result.data.response?.test_details?.completed_on)}`;
        tmp.stats = result.data.response.stats;
        let correct = [];
        let incorrect = [];
        let partially_correct = [];
        for (let item in tmp.stats) {
          correct.push(tmp.stats[item].correct.length);
          incorrect.push(tmp.stats[item].incorrect.length);
          partially_correct.push(tmp.stats[item].partial_correct.length);
        }
        tmp.correct = correct;
        tmp.incorrect = incorrect;
        tmp.partially_correct = partially_correct;
        dispatch(
          testSetState([
            {
              key: "testResult",
              value: tmp,
            },
          ])
        );
      }
      dispatch(testSetState([{ key: "loading", value: false }]));
      return finalResponse;
    }
  } catch (error) {
    dispatch(testSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {getTestResults}
 */
export const getTestResults = (payload) => async (dispatch) => {

  try {
    dispatch(testSetState([{ key: "loading", value: true }]));
    let finalResponse;
    const result = await testResponse.get("", {
      params: { id: payload.id },
    });
    if (result.data.response === "Under process") {
      return {
        redirect: true,
      };
    } else {
      finalResponse = result;

      let tmp = {};
      let tmp_skill = [];
      let tmp_attempted = [];
      let tmp_pending = [];
      result.data.response.skill_wise_evaluation.forEach((skill) => {
        // if (!(skill.attempted_questions === 0 && skill.attempted_questions === 0)) {
        tmp_skill.push(skill.skill);
        tmp_attempted.push(skill.attempted_questions);
        tmp_pending.push(skill.attempted_questions);
        // }
      });
      tmp.skill = tmp_skill;
      tmp.pending = tmp_pending;
      tmp.attempted = tmp_attempted;
      tmp.result = result.data.response?.test_details?.test_result;
      tmp.name = result.data.response?.test_details?.test_name;
      tmp.marksObtained = result.data.response?.test_details?.obtained_marks;
      tmp.passingMarks = result.data.response?.test_details?.passing_marks;
      tmp.totalMarks = result.data.response?.test_details?.total_marks;
      tmp.percentage = Math.round(
        (result.data.response?.test_details?.obtained_marks /
          result.data.response?.test_details?.total_marks) *
        100
      );
      let percentile_tmp = result.data.response?.test_details?.percentile;
      tmp.percentile = percentile_tmp ? percentile_tmp.toString().slice(0, 4) : '';
      tmp.rank = result.data.response?.test_details?.rank;
      tmp.review = result.data.response?.test_details?.review_and_rating;
      tmp.completedOn = `${getDate(
        result.data.response?.test_details?.completed_on
      )} ${getTime(result.data.response?.test_details?.completed_on)}`;
      tmp.stats = result.data.response.stats;
      let correct = [];
      let incorrect = [];
      let partially_correct = [];
      for (let item in tmp.stats) {
        // if (!(tmp.stats[item].correct.length === 0 && tmp.stats[item].incorrect.length === 0 && tmp.stats[item].partial_correct.length === 0)) {
        correct.push(tmp.stats[item].correct.length);
        incorrect.push(tmp.stats[item].incorrect.length);
        partially_correct.push(tmp.stats[item].partial_correct.length);
        // }
      }
      tmp.correct = correct;
      tmp.incorrect = incorrect;
      tmp.partially_correct = partially_correct;
      dispatch(
        testSetState([
          {
            key: "testResult",
            value: tmp,
          },
        ])
      );
    }
    dispatch(testSetState([{ key: "loading", value: false }]));
    return finalResponse;
  } catch (error) {
    dispatch(testSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {setQuestionSet}
 */
export const setQuestionSet = (payload) => async (dispatch) => {

  try {
    dispatch(testSetState([{ key: "loading", value: true }]));
    const response = await api.post(apiUrl.GET_QUESTION_SET, {
      id: payload.id,
    });

    if (response) {
      let tmp = [];
      let allIds = [];
      let totalTime = 0;
      let totalQuestions = 0;
      let tmp_obj = {
        time: "",
        next: false,
      };
      let time_arr = [];
      response.data.response.forEach((question) => {
        // let tmp_obj_new = { ...tmp_obj };
        // tmp_obj_new.time = question.time_limit;
        tmp.push(question.time_limit);
        time_arr.push(false);
      });
      payload.questionSet.forEach((question) => {
        if (question.time_limit) {
          totalTime += getSeconds(question.time_limit);
        }
        if (question.time) {
          totalTime += getSeconds(question.time);
        }
        totalQuestions++;
        allIds.push(question.id);
      });
      dispatch(
        testSetState([
          { key: "questions_set", value: response.data.response },
          { key: "questionTime", value: tmp },
          { key: "testTime", value: totalTime },
          { key: "totalQuestions", value: totalQuestions },
          { key: "questionSetWithIds", value: allIds },
          { key: "testId", value: payload.testId },
          { key: "next_array", value: time_arr },
        ])
      );
    }
    dispatch(testSetState([{ key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(testSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {getNewQuestion}
 */
export const getNewQuestion = (payload) => async (dispatch) => {
  try {
    dispatch(testSetState([{ key: "loading", value: true }]));
    const response = await api.post(apiUrl.GET_QUESTION_SET, {
      id: payload.id,
    });
    if (response) {
      let tmp = JSON.parse(JSON.stringify(payload.questionTime));
      let tmp_form = JSON.parse(JSON.stringify(payload.form));
      tmp_form[payload.counter] = response.data.response[0];
      let tmp_obj = {
        time: "",
        next: false,
      };
      let time_arr = JSON.parse(JSON.stringify(payload.next_array));
      response.data.response.forEach((question) => {
        // let tmp_obj_new = { ...tmp_obj };
        // tmp_obj_new.time = question.time_limit;
        tmp.push(question.time_limit);
        time_arr.push(false);
      });
      dispatch(
        testSetState([
          { key: "newQuestion", value: response.data.response },
          { key: "questions_set", value: tmp_form },
          { key: "questionTime", value: tmp },
          { key: "next_array", value: time_arr },
        ])
      );
    }
    dispatch(testSetState([{ key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(testSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {setCodeLanguage}
 */
export const setCodeLanguage = (payload) => async (dispatch) => {
  dispatch(testSetState([{ key: "codeLanguage", value: payload }]));
};

/**
 * @param {setTestName}
 */
export const setTestName = (payload) => async (dispatch) => {
  dispatch(testSetState([{ key: "testName", value: payload }]));
};

/**
 * @param {setDisabledNext}
 */
export const setDisabledNext = (payload) => async (dispatch) => {
  dispatch(testSetState([{ key: "disableNext", value: payload }]));
};

/**
 * @param {setSkillsFetched}
 */
export const setSkillsFetched = (payload) => async (dispatch) => {
  dispatch(testSetState([{ key: "skillTree", value: payload }]));
};

/**
 * @param {setResponseForm}
 */
export const setResponseForm = (payload) => async (dispatch) => {
  dispatch(testSetState([{ key: "questions_set", value: payload }]));
};

/**
 * @param {setReviewQuestionSet}
 */
export const setReviewQuestionSet = (payload) => async (dispatch) => {
  dispatch(testSetState([{ key: "reviewQuestionSet", value: payload }]));
};

/**
 * @param {updateQuestionSet}
 */
export const updateQuestionSet = (payload) => async (dispatch) => {
  dispatch(testSetState([{ key: "questions_set", value: payload }]));
};

/**
 * @param {updateCounter}
 */
export const updateCounter = (payload) => async (dispatch) => {
  dispatch(testSetState([{ key: "questionCounter", value: payload }]));
};

/**
 * @param {setReviewData}
 */
export const setReviewData = (payload) => async (dispatch) => {
  dispatch(testSetState([{ key: "reviewData", value: payload }]));
};

/**
 * @param {setQuestionTimeArray}
 */
export const setQuestionTimeArray =
  (prev, counter, newValue) => async (dispatch) => {
    let tmp = JSON.parse(JSON.stringify(prev));
    tmp[counter] = newValue;
    dispatch(testSetState([{ key: "questionTime", value: tmp }]));
    tmp = "";
  };

/**
 * @param {setNewQuestion}
 */
export const setNewQuestion = (prev, counter) => async (dispatch) => {
  let tmp = JSON.parse(JSON.stringify(prev));
  tmp[counter] = true;
  dispatch(testSetState([{ key: "next_array", value: tmp }]));
  tmp = "";
};

/**
 * @param {setActiveQuestionTime}
 */
export const setActiveQuestionTime = (payload) => async (dispatch) => {
  dispatch(testSetState([{ key: "activeQuestionTime", value: payload }]));
};

/**
 * @param {setRemainingTime}
 */
export const setRemainingTime = (payload) => async (dispatch) => {
  let time = new Date(payload * 1000).toISOString().slice(11, 19);
  dispatch(testSetState([{ key: "remainingTestTime", value: time }]));
};

/**
 * @param {directlyCreateResponse}
 */
export const directlyCreateResponse = (payload) => async (dispatch) => {
  dispatch(testSetState([{ key: "directlyCreateResponsePointer", value: payload === false ? false : true }]));
};

// https://ieb6otyzv8.execute-api.ap-south-1.amazonaws.com/prod/get-test-instance?id=18

/**
 * @param {getTestInstance}
 */
export const getTestInstance = (payload) => async (dispatch) => {

  try {
    dispatch(testSetState([{ key: "loading", value: true }]));
    const response = await submitTrainingAPI.get(
      `/get-test-instance?id=${payload}`
    );
    dispatch(testSetState([{ key: "loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(testSetState([{ key: "loading", value: false }]));
  }
};

/**
 * @param {setQuestionsSetForCEP}
 */
export const setQuestionsSetForCEP = (payload) => async (dispatch) => {

  try {
    dispatch(testSetState([{ key: "loading", value: true }]));
    let tmp = [];
    let allIds = [];
    let totalTime = 0;
    let totalQuestions = 0;
    let tmp_obj = {
      time: "",
      next: false,
    };
    let time_arr = [];
    payload.questionSet.forEach((question) => {
      tmp.push(question.time_limit);
      time_arr.push(false);
    });
    payload.questionSet.forEach((question) => {
      if (question.time_limit) {
        totalTime += getSeconds(question.time_limit);
      }
      if (question.time) {
        totalTime += getSeconds(question.time);
      }
      totalQuestions++;
      allIds.push(question.id);
    });
    dispatch(
      testSetState([
        { key: "questions_set", value: payload.questionSet },
        { key: "questionTime", value: tmp },
        { key: "testTime", value: totalTime },
        { key: "totalQuestions", value: totalQuestions },
        { key: "questionSetWithIds", value: allIds },
        { key: "testId", value: payload.testId },
        { key: "next_array", value: time_arr },
      ])
    );
    dispatch(testSetState([{ key: "loading", value: false }]));
    return true;
  } catch (error) {
    dispatch(testSetState([{ key: "loading", value: false }]));
  }
};

// ** Create Slice
/**
 * @param {testSlice}
 */
const testSlice = createSlice({
  name: "test",
  initialState: initialStates,
  reducers: {
    testSetState: (state, { payload }) => {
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

export const { testSetState } = testSlice.actions;

const { reducer } = testSlice;

export default reducer;
