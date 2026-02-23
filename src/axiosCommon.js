import axios from "axios";

// Create a function to generate Axios instances with a specific base URL
const createAxiosInstance = (baseURL) => {
  // const navigate = useNavigate();
  const instance = axios.create({
    baseURL: baseURL,
  });

  instance.defaults.headers.common[
    "Authorization"
  ] = `Bearer ${localStorage.getItem("token")}`;

  instance.interceptors.response.use(
    (response) => response,
    (error) => {
      const statusCode = error?.response?.status;

      if (statusCode === 401) {
        if (window.location.search) {
          localStorage.setItem("last_path", window.location.pathname + window.location.search);
        } else {
          localStorage.setItem("last_path", window.location.pathname);
        };
        if (window.location.pathname.startsWith("/take_survey") || window.location.pathname.startsWith("/feedback/give") || window.location.pathname.startsWith("/recommendations/give")) {
          localStorage.setItem("user_type", "candidate")
        } else {
          localStorage.setItem("user_type", localStorage.getItem('user_type'))
        }
        window.location = `/signin`;
        // localStorage.clear();
        // localStorage.clear();
      }
      return Promise.reject(error);
    }
  );

  // Add a request interceptor
  // instance.interceptors.request.use(
  //   function (config) {
  //     // Check if JWT token exists and add it to the request headers
  //     const token = localStorage.getItem("token");
  //     if (token) {
  //       config.headers.Authorization = `Bearer ${token}`;
  //     }
  //     return config;
  //   },

  //   function (response) { return response; },
  //   function (error) {
  //     console.log("--------error------", error);
  //     const statusCode = error?.response?.status;
  //     if (statusCode === 401) {
  //       window.location = `/signin/${localStorage.getItem('user_type')}`;

  //     }
  //     return Promise.reject(error);
  //   },
  // );

  return instance;
};

// Create Axios instances for each base URL
const apiAuth = createAxiosInstance(process.env.REACT_APP_API_AUTH);
const apiRazorpay = createAxiosInstance(process.env.REACT_APP_RAZORPAY_PAYMENT);
const apiEKSScale = createAxiosInstance(process.env.REACT_APP_EKS_SCALE);
const apiNotification = createAxiosInstance(process.env.REACT_APP_NOTIFICATION_API);
const apiSearch = createAxiosInstance(process.env.REACT_APP_SEARCH_API);
const apiWall = createAxiosInstance(process.env.REACT_APP_WALL_API);
const apiExtract = createAxiosInstance(process.env.REACT_APP_EXTRACT_API);
const apiConnection = createAxiosInstance(process.env.REACT_APP_CONNECTION_API);
const apiTextGenerate = createAxiosInstance(process.env.REACT_APP_API_TEXT_GENERATE);
const apiGamification = createAxiosInstance(process.env.REACT_APP_API_GAMIFICATION);
const apiRegister = createAxiosInstance(process.env.REACT_APP_API_REGISTER);
const api = createAxiosInstance(process.env.REACT_APP_MAIN_API);
const apiMeetingOperation = createAxiosInstance(process.env.REACT_APP_MEETING_OPERATION);
const apiResumeBuilder = createAxiosInstance(process.env.REACT_APP_RESUME_BUILDER_API);
const apiWPMsg = createAxiosInstance(process.env.REACT_APP_WP_MSG_API);
const apiAgent = createAxiosInstance(process.env.REACT_APP_AGENT_API);
const apiPreSign = createAxiosInstance(process.env.REACT_APP_PRE_SIGN_API);
const apiUserProfile = createAxiosInstance(process.env.REACT_APP_USER_PROFILE_API);
const apiGroq = createAxiosInstance(process.env.REACT_APP_API_GROQ);
const apiSession = createAxiosInstance(process.env.REACT_APP_API_SESSION);
const mcnProfileapi = createAxiosInstance(process.env.REACT_APP_API_MCN_PROFILE);
const apiFeedback = createAxiosInstance(process.env.REACT_APP_API_FEEDBACK);
const apiRecommendation = createAxiosInstance(process.env.REACT_APP_API_RECOMMENDATION);
const survey = createAxiosInstance(process.env.REACT_APP_API_SURVEY);
const test = createAxiosInstance(process.env.REACT_APP_API_TEST);
const submitTest = createAxiosInstance(process.env.REACT_APP_API_ACTIVITY_MANAGEMENT);
const testResponse = createAxiosInstance(process.env.REACT_APP_API_ACTIVITY_MANAGEMENT + "/test-result");
const feedbackByExperts = createAxiosInstance(process.env.REACT_APP_API_FEEDBACK_BY_EXPERTS);
const submitTrainingAPI = createAxiosInstance(process.env.REACT_APP_API_ACTIVITY_MANAGEMENT);
const uploadFilesURL = createAxiosInstance(process.env.REACT_APP_API_UPLOAD_FILE);
const cep = createAxiosInstance(process.env.REACT_APP_API_CEP);
const project = createAxiosInstance(process.env.REACT_APP_API_ACTIVITY_MANAGEMENT);
const projectIDE = createAxiosInstance(process.env.REACT_APP_MAIN_API);
const assignment = createAxiosInstance(process.env.REACT_APP_API_ACTIVITY_MANAGEMENT);
const job = createAxiosInstance(process.env.REACT_APP_API_JOB);
const calendar = createAxiosInstance(process.env.REACT_APP_API_CALENDAR);
const tokenAPI = createAxiosInstance(process.env.REACT_APP_API_TOKEN);
const trainingDiscussionAPI = createAxiosInstance(process.env.REACT_APP_API_TRAINING_DISCUSSION);
const codeServer = createAxiosInstance(process.env.REACT_APP_API_CODE_SERVER);
const apiCertification = createAxiosInstance(process.env.REACT_APP_CERTIFICATION_API);
const apiJD = createAxiosInstance(process.env.REACT_APP_JD_API);
const apiProctor = createAxiosInstance(process.env.REACT_APP_PROCTOR_API);
const apiAIFeature = createAxiosInstance(process.env.REACT_APP_AI_FEATURE);
const apiManagementToken = createAxiosInstance(process.env.REACT_APP_MANAGEMENT_TOKEN);
const apiGeneralFeedback = createAxiosInstance(process.env.REACT_APP_GENERAL_FEEDBACK);
const apiMockInterview = createAxiosInstance(process.env.REACT_APP_MOCK_AI);
const apiInVideoSearch = createAxiosInstance(process.env.REACT_APP_IN_VIDEO_SEARCH_AI);
const apiChatBot = createAxiosInstance(process.env.REACT_APP_CHAT_BOT);
const apiRandomQuote = createAxiosInstance(process.env.REACT_APP_RANDOM_QUOTE);


// Export the Axios instances
export {
  apiRazorpay,
  apiChatBot,
  apiRandomQuote,
  apiGeneralFeedback,
  apiInVideoSearch,
  apiMockInterview,
  apiManagementToken,
  apiAIFeature,
  apiEKSScale,
  apiProctor,
  apiJD,
  apiCertification,
  apiNotification,
  apiWPMsg,
  apiSearch,
  apiWall,
  apiExtract,
  apiGroq,
  apiConnection,
  tokenAPI,
  apiTextGenerate,
  apiAuth,
  apiGamification,
  apiRegister,
  api,
  apiResumeBuilder,
  apiUserProfile,
  apiSession,
  mcnProfileapi,
  apiFeedback,
  apiRecommendation,
  survey,
  test,
  submitTest,
  feedbackByExperts,
  testResponse,
  submitTrainingAPI,
  uploadFilesURL,
  cep,
  project,
  assignment,
  projectIDE,
  calendar,
  job,
  codeServer,
  trainingDiscussionAPI,
  apiPreSign,
  apiAgent,
  apiMeetingOperation,
};
