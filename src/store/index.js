import {
  applyMiddleware,
  configureStore,
  getDefaultMiddleware,
} from "@reduxjs/toolkit";
import signInReducer from "../services/slices/signInSlice";
import signUpReducer from "../services/slices/signUpSlice";
import personalInfoReducer from "../services/slices/personalInfoSlice";
import addNumberReducer from "../services/slices/addNumberSlice";
import verifyNumberReducer from "../services/slices/verifyNumberSlice";
import technicalSkillsReducer from "../services/slices/technicalSkillsSlice";
import emailVerificationReducer from "../services/slices/forgotPasswordSlice";
import forgotReducer from "../services/slices/forgotPasswordSlice";
import getListReducer from "../services/slices/getListSlice";
import feedbackReducer from "../services/slices/feedbackSlice";
import authReducer from "../services/slices/authSlice";
import surveyReducer from "../services/slices/surveySlice";
import profileReducer from "../services/slices/profileSlice";
import recommendationReducer from "../services/slices/recommendationSlice";
import projectReducer from "../services/slices/projectSlice";
import testReducer from "../services/slices/testSlice";
import feedbackByExpertsReducer from "../services/slices/feedbackByExpertsSlice";
import trainingReducer from "../services/slices/trainingSlice";
import cepReducer from "../services/slices/cepSlice";
import professionalReducer from "../services/slices/professionalSlice";
import callReducer from "../services/slices/callSlice";
import dashboardReducer from "../services/slices/dashboardSlice";
import sessionReducer from "../services/slices/sessionSlice";
import assignmentReducer from "../services/slices/assignmentSlice";
import calendarReducer from "../services/slices/calendarSlice";
import jobReducer from "../services/slices/jobSlice";
import reportIssueReducer from "../services/slices/reportIssueSlice";
import connectionReducer from "../services/slices/connectionSlice";
import certificationReducer from "../services/slices/certificationSlice";
import gamificationReducer from "../services/slices/gamificationSlice";
import tokenReducer from "../services/slices/tokenSlice";
import resumeTestReducer from "../services/slices/resumeTestSlice";
import searchReducer from "../services/slices/searchSlice";
import blogReducer from "../services/slices/blogSlics";
import questionBankReducer from "../services/slices/questionBankSlice";
import resumeBuilderReducer from "../services/slices/resumeBuilderSlice";
import tenantReducer from "../services/slices/tenantSlice";
import proctoringReducer from "../services/slices/proctoringSlice";
import meetingOperationReducer from "../services/slices/meetingOpSlice";
import mockAIReducer from "../services/slices/mockAISlice";
import thunk from "redux-thunk";

const store = configureStore(
  {
    reducer: {
      proctoring: proctoringReducer,
      meetingOperation: meetingOperationReducer,
      mockAI: mockAIReducer,
      login: signInReducer,
      certification: certificationReducer,
      blog: blogReducer,
      resumeBuilder: resumeBuilderReducer,
      questionBank: questionBankReducer,
      gamification: gamificationReducer,
      search: searchReducer,
      personalInfo: personalInfoReducer,
      forgot: forgotReducer,
      signup: signUpReducer,
      addNumber: addNumberReducer,
      verifyNumber: verifyNumberReducer,
      technicalSkills: technicalSkillsReducer,
      emailVerfication: emailVerificationReducer,
      getList: getListReducer,
      feedback: feedbackReducer,
      auth: authReducer,
      survey: surveyReducer,
      profile: profileReducer,
      recommendation: recommendationReducer,
      project: projectReducer,
      test: testReducer,
      feedbackByExperts: feedbackByExpertsReducer,
      training: trainingReducer,
      cep: cepReducer,
      professional: professionalReducer,
      call: callReducer,
      dashboard: dashboardReducer,
      session: sessionReducer,
      assignment: assignmentReducer,
      job: jobReducer,
      connection: connectionReducer,
      token: tokenReducer,
      calendar: calendarReducer,
      reportIssue: reportIssueReducer,
      resumeTest: resumeTestReducer,
      tenant: tenantReducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: false,
      }),
  },
  applyMiddleware(thunk)
);

export default store;
