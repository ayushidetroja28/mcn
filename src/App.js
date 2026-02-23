import { Outlet, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { navPaths } from "./constants/paths";
import './index.scss';
import LandingPage from "./pages/LandingPage/LandingPage";

// Authentican imports
import AddNumber from "./pages/Authentication/AddNumber";
import ChangeEmail from "./pages/Authentication/ChangeEmail";
import EmailVerification from "./pages/Authentication/EmailVerification";
import ForgotPassword from "./pages/Authentication/ForgotPassword";
import ResetPassword from "./pages/Authentication/ResetPassword";
import SignIn from "./pages/Authentication/SignIn";
import SignUp from "./pages/Authentication/SignUp";
import VerifyPhone from "./pages/Authentication/VerifyPhone";

// Job Profile imports
import JobProfile from "./pages/JobProfile";

// Interview imports
import NavigationLayout from "./components/NavigationLayout/NavigationLayout";
import {
  assignmentLayoutProps,
  cepLayoutProps,
  feedbackLayoutProps,
  jobsProps,
  jobsPropsCandidate,
  projectLayoutProps,
  suggestionLayoutProps,
  surveyLayoutProps,
  testLayoutProps,
  trainingLayoutProps,
} from "./components/Survey/utilities/surveyLayoutProps";
import SurveyRoutes from "./components/SurveyRoutes/SurveyRoutes";
import TakeSurveyLayout from "./components/TakeSurveyLayout/TakeSurveyLayout";
import EmailCodeVerification from "./pages/Authentication/EmailCodeVerification/EmailCodeVerification";
import ChooseTest from "./pages/Survey/ChooseTest/ChooseTest";
import RequestedSurveys from "./pages/Survey/RequestedSurveys/RequestedSurveys";
import TakeSurvey from "./pages/Survey/TakeSurvey/TakeSurvey";
import ViewYourResponse from "./pages/Survey/ViewYourResponse/ViewYourResponse";
import FirstTimeUser from "./pages/Test/FirstTimeUser/FirstTimeUser";
import TestInstructions from "./pages/Test/TestInstructions/TestInstructions";

// Feedback imports
import Feedback from "./pages/Feedback";

// Recommendations imports
import Certificate from "./pages/Certificate";
import Recommendation from "./pages/Recommendations";

// ProfileView imports
import ChooseSkill from "./components/ChooseSkillTemp/ChooseSkill";
import ProfessionalProfile from "./pages/ProfessionalProfile";
import ProfileView from "./pages/ProfileView";
import AttemptedTest from "./pages/Test/AttemptedTest/AttemptedTest";
import Results from "./pages/Test/Results/Results";

// MCN imports
import CreateSurveyLayout from "./components/CreateSurveyLayout/CreateSurveyLayout";
import SuggestionProfile from "./components/SuggestionProfile/SuggestionProfile";
import Mcn from "./pages/Mcn";
import OverView from "./pages/Projects/Overview/Overview";
import PastProjects from "./pages/Projects/PastProjects/PastProjects";
import PastSubmittedGroupProject from "./pages/Projects/PastSubmittedGroupProject/PastSubmittedGroupProject";
import PastSubmittedProject from "./pages/Projects/PastSubmittedProject/PastSubmittedProject";
import RecommendedProjects from "./pages/Projects/RecommendedProjects/RecommendedProjects";
import ShareProject from "./pages/Projects/ShareProject/ShareProject";
import SubmitProject from "./pages/Projects/SubmitProject/SubmitProject";
import SubmittedProject from "./pages/Projects/SubmittedProject/SubmittedProject";
import ViewProject from "./pages/Projects/ViewProject/ViewProject";
import SuggestionCoaching from "./pages/SuggestionFromExperts/Coaching/SuggestionCoaching";
import SuggestionInterview from "./pages/SuggestionFromExperts/Interview/SuggestionInterview";
import SuggestionMentoring from "./pages/SuggestionFromExperts/Mentoring/SuggestionMentoring";
import SuggestionsOverview from "./pages/SuggestionFromExperts/Overview/Overview";
import SuggestionProjects from "./pages/SuggestionFromExperts/Projects/SuggestionProjects";
import SuggestionAssignments from "./pages/SuggestionFromExperts/SuggestionAssignments/SuggestionAssignments";
import SuggestionTests from "./pages/SuggestionFromExperts/Tests/SuggestionTests";
import SuggestionTrainings from "./pages/SuggestionFromExperts/Trainings/SuggestionTrainings";
import AboutTraining from "./pages/Training/AboutTraining/AboutTraining";
import CompletedTrainings from "./pages/Training/CompletedTrainings/CompletedTrainings";
import FeedbackTraining from "./pages/Training/FeedbackTraining/FeedbackTraining";
import NewUser from "./pages/Training/NewUser/NewUser";
import Overview from "./pages/Training/Overview/Overview";
import ProgressTraining from "./pages/Training/ProgressTraining/ProgressTraining";
import RecommendedTrainings from "./pages/Training/RecommendedTraining/RecommendedTraining";
import RegularUser from "./pages/Training/RegularUser/RegularUser";
import StartTraining from "./pages/Training/StartTraining/StartTraining";

// MCN imports
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { Header } from "./components";
import CEPProfileLayout from "./components/CEPProfileLayout/CEPProfileLayout";
import ChooseSoftSkills from "./components/ChooseSkillTemp/ChooseSoftSkill";
import AvatarMain from "./components/TestPlayer/AvatarMain";
import TestDraw from "./components/TestPlayer/TestDraw";
import TestPLayer from "./components/TestPlayer/TestPlayer";
import TestSkillTree from "./components/TestPlayer/TestSkillTree";
import WindowEventHandler from "./components/TestPlayer/WindowEventHandler";
import JWPVideoPlayer from "./components/TestSpeechToGraph/JWPVideoPlayer";
import PptToPdf from "./components/TestSpeechToGraph/PptToPdf";
import TestAutoProctor from "./components/TestSpeechToGraph/TestAutoProctor";
import TestBubbleGraph from "./components/TestSpeechToGraph/TestBubbleGraph";
import TestSpeechToGraph from "./components/TestSpeechToGraph/TestSpeechToGraph";
import TestVideoRecoder from "./components/TestSpeechToGraph/TestVideoRecoder";
import TestSpeechToText from "./components/TestSpeechToText/TestSpeechToText";
import TestTextToSpeech from "./components/TestTextToSpeech/TestTextToSpeech";
import TestVideoToText from "./components/TestVideoToText/TestVideoToText";
import VerifyEmail from "./pages/Authentication/VerifyEmail";
import SocialRedirect from "./pages/Authentication/VerifyEmail/SocialRedirect";
import BadgeManagement from "./pages/BadgeManagement";
import Blog from "./pages/Blog";
import CalendarComponent from "./pages/Calendar/Calendar";
import CEPAssignmentDetails from "./pages/CEP/CEPAssignmentDetails/CEPAssignmentDetails";
import CEPAssignments from "./pages/CEP/CEPAssignments/CEPAssignments";
import CEPCareerGoals from "./pages/CEP/CEPCareerGoals/CEPCareerGoals";
import CEPCoaching from "./pages/CEP/CEPCoaching/CEPCoaching";
import CEPCoachingDetails from "./pages/CEP/CEPCoachingDetails/CEPCoachingDetails";
import CEPInterview from "./pages/CEP/CEPInterview/CEPInterview";
import ScheduleCEPInterview from "./pages/CEP/CEPInterview/ScheduleCEPInterview";
import CEPInterviewDetail from "./pages/CEP/CEPInterviewDetail/CEPInterviewDetail";
import CEPMentoring from "./pages/CEP/CEPMentoring/CEPMentoring";
import CEPMentoringDetails from "./pages/CEP/CEPMentoringDetails/CEPMentoringDetails";
import CEPProjects from "./pages/CEP/CEPProjects/CEPProjects";
import CEPProjectDetails from "./pages/CEP/CEPProjectsDetails/CEPProjectsDetails";
import CEPTests from "./pages/CEP/CEPTests/CEPTests";
import CEPTimeCommitment from "./pages/CEP/CEPTimeCommitment/CEPTimeCommitment";
import CEPUltimateGoal from "./pages/CEP/CEPUltimateGoal/CEPUltimateGoal";
import NewOverview from "./pages/CEP/NewOverview";
import NewOverviewDetail from "./pages/CEP/NewOverview/NewOverviewDetail";
import CEPOverview from "./pages/CEP/Overview/Overview";
import CEPResults from "./pages/CEP/Results/CEPResults";
import TestGeneration from "./pages/CEP/TestGeneration/TestGeneration";
import Connection from "./pages/Connection";
import Dashboard from "./pages/Dashboard/Dashboard";
import ExploreFeature from "./pages/ExploreFeature";
import ExploreFeatureExtend from "./pages/ExploreFeatureExtend";
import CEPPlanInfo from "./pages/ExploreFeatureExtend/CEPPlanInfo";
import CertificationInfo from "./pages/ExploreFeatureExtend/CertificationInfo";
import ExploreProjectInfo from "./pages/ExploreFeatureExtend/ExploreProjectInfo";
import ExploreTrainingInfo from "./pages/ExploreFeatureExtend/ExploreTrainingInfo";
import FeedbackFromExperts from "./pages/FeedbackFromExperts/Overview/FeedbackFromExperts";
import AppliedJobs from "./pages/Jobs/AppliedJobs";
import CandidateJobActivity from "./pages/Jobs/candidate/CandidateJobActivity";
import PendingRequest from "./pages/Jobs/candidate/PendingRequest";
import CreateJob from "./pages/Jobs/CreateJob";
import CurrentJobType1 from "./pages/Jobs/CurrentJobType1";
import CurrentJobType2 from "./pages/Jobs/CurrentJobType2";
import JobAddActivity from "./pages/Jobs/JobAddActivity";
import JobChange from "./pages/Jobs/JobChange";
import JobCTC from "./pages/Jobs/JobCTC";
import JobRelocate from "./pages/Jobs/JobRelocate";
import MatchCandidate from "./pages/Jobs/MatchCandidate";
import MatchCandidateActivity from "./pages/Jobs/MatchCandidateActivity";
import MatchCandidateProfile from "./pages/Jobs/matchCandidateProfile";
import CandidateActivity from "./pages/Jobs/matchCandidateProfile/CandidateActivity";
import MatchCandidateSchedule from "./pages/Jobs/matchCandidateSchedule";
import MyJobs from "./pages/Jobs/MyJobs";
import JobNoticePeriod from "./pages/Jobs/NoticePeriod";
import ReasonForChange from "./pages/Jobs/ReasonForChange";
import RecommendedJobs from "./pages/Jobs/RecommendedJobs";
import SavedJobs from "./pages/Jobs/SavedJobs";
import ViewJob from "./pages/Jobs/ViewJob";
import AboutCareerPage from "./pages/LandingPage/AboutCareerPage";
import VersionUpdate from "./pages/LandingPage/VersionUpdate";
import ProfessionalSessions from "./pages/ProfessionalSessions";
import NewUserOverview from "./pages/Projects/NewUserOverview/NewUserOverview";
import ProjectCodeOnline from "./pages/Projects/ProjectCodeOnline/ProjectCodeOnline";
import ProjectDocumentOnline from "./pages/Projects/ProjectDocumentOnline/ProjectDocumentOnline";
import ProjectDrawOnline from "./pages/Projects/ProjectDrawOnline/ProjectDrawOnline";
import ReportIssue from "./pages/ReportIssue/ReportIssue";
import ResumeBuilder from "./pages/ResumeBuilder";
import ResumeInterview from "./pages/ResumeInterview";
import Sessions from "./pages/Sessions";
import Details from "./pages/Sessions/Past/Details";
import TenantCoordinator from "./pages/TenantCoordinator";
import TakeTestRoutes from "./pages/Test/TakeTestRoutes";
import TestList from "./pages/Test/TestList/TestList";
import TokenManagement from "./pages/TokenManagement";
import Meeting from "./pages/Training/Meeting";
import SectionFeedbackTraining from "./pages/Training/SectionFeedbackTraining/SectionFeedbackTraining";
import SelectTrainingRoute from "./pages/Training/SelectTraining";
import CompletedResumeTraining from "./pages/Training/StartTraining/CompletedResumeTraining";
import ResumeTraining from "./pages/Training/StartTraining/ResumeTraining";
import Error from "./utils/Error";
import { checkPermissions } from "./utils/permissions";
import { candidateRoutes, coachRoutes, coordinatorRoutes, interviewerRoutes, mentorRoutes, recruiterRoutes } from "./utils/utils";
import UniversityWisePlan from "./pages/ExploreFeatureExtend/UniversityWisePlan";
import GenAITest from "./pages/ExploreFeatureExtend/GenAITest";
import SignupCampaign from "./pages/ExploreFeatureExtend/SignupCampaign";
import InstructorLedTraining from "./pages/InstructorLedTraining";
import MockInterview from "./pages/MockInterview";
import InstructorTrainingIntro from "./pages/InstructorLedTraining/InstructorTrainingIntro";
import Video from "./pages/Video";

//Add Profile

function App() {

  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // window.addEventListener('beforeunload', function (e) {
  //   e.preventDefault();
  //   dispatch(updateUserActivationTimeAPI({ "activity": "sign_out" }))

  // });

  const interviewData = {
    breadcrumbs: ["Interview", "Past Interview", "Interview Details"],
    summary_head: "Interviewer Summary",
    date: "Interview Date",
    time: "Interview Time",
    feedback_title: "Feedback for Interviewer",
    feedback_msg: "Interviewer was good. He asked relevent questions. And his communication was quiet impressive.",
    type: "interview",
    api_main_route: "/interview_request_operations_details",
    notes_route: "/interview-note-operation"
  }

  const mentroData = {
    breadcrumbs: ["Mentor Session", "Past Sessions", "Mentor Session Details"],
    summary_head: "Mentor Summary",
    date: "Mentor Session Date",
    time: "Mentor Session Time",
    feedback_title: "Feedback for Mentor",
    feedback_msg: "Mentor was good. He asked relevent questions. And his communication was quiet impressive.",
    type: "mentor",
    api_main_route: "/mentoring-requests",
    notes_route: "/mentoring-note-operation"
  }

  const coachData = {
    breadcrumbs: ["Coach Session", "Past Sessions", "Coach Session Details"],
    summary_head: "Coach Summary",
    date: "Coach Session Date",
    time: "Coach Session Time",
    feedback_title: "Feedback for Coach",
    feedback_msg: "Coach was good. He asked relevent questions. And his communication was quiet impressive.",
    type: "coach",
    api_main_route: "/coaching-requests",
    notes_route: "/coaching-note-operation"
  }
  useEffect(() => {
    if (!localStorage.getItem("token")) {
      if (!(location.pathname === '/' || location.pathname.includes('signin') || location.pathname.includes('instructor') || location.pathname.includes('signup') || location.pathname.includes('signUp') || location.pathname.includes('token') || location.pathname.includes('not-found') || location.pathname.includes('resume_interview') || location.pathname.includes('forgotPassword') || location.pathname.includes('resetPassword') || location.pathname.includes('emailVerification') || location.pathname.includes('emailcodeverification') || location.pathname.includes('changeEmail') || location.pathname.includes('addNumber') || location.pathname.includes('verifyPhone') || location.pathname.includes('verify') || location.pathname.includes('social') || location.pathname.includes('blog') || location.pathname.includes('explore') || location.pathname.includes('about-us') || location.pathname.includes('privacy-policy') || location.pathname.includes('plans') || location.pathname.includes('contact-us') || location.pathname.includes('testimonials') || location.pathname.includes('terms') || location.pathname.includes('refund-cancellation') || location.pathname.includes('update') || location.pathname.includes('instructor-training') || location.pathname.includes("testppt2"))) {
        if (window.location.search) {
          localStorage.setItem("last_path", window.location.pathname + window.location.search);
        } else {
          localStorage.setItem("last_path", window.location.pathname);
        };
        navigate("/");
      }
    }
  }, [])

  return (
    <Routes >
      {/* Authentication routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/about-us" element={<AboutCareerPage selectedTab={0} />} />
      <Route path="/privacy-policy" element={<AboutCareerPage selectedTab={1} />} />
      <Route path="/plans" element={<AboutCareerPage selectedTab={2} />} />
      <Route path="/contact-us" element={<AboutCareerPage selectedTab={3} />} />
      <Route path="/testimonials" element={<AboutCareerPage selectedTab={4} />} />
      <Route path="/terms" element={<AboutCareerPage selectedTab={6} />} />
      <Route path="/refund-cancellation" element={<AboutCareerPage selectedTab={7} />} />
      <Route path="/check_connection" element={<PptToPdf />} />
      <Route path="/testplayer2" element={<JWPVideoPlayer />} />
      <Route path="/testplayer" element={<TestPLayer />} />
      <Route path="/testdraw" element={<TestDraw />} />
      <Route path="/testppt2" element={<WindowEventHandler />} />
      <Route path="/avatar_demo" element={<AvatarMain />} />
      <Route path="/speech_to_text" element={<TestSpeechToText />} />
      <Route path="/video_to_text" element={<TestVideoToText />} />
      <Route path="/text_to_speech" element={<TestTextToSpeech />} />
      <Route path="/speech_to_graph" element={<TestSpeechToGraph />} />
      <Route path="/test_video_recoder" element={<TestVideoRecoder />} />
      <Route path="/test_bubble_graph" element={<TestBubbleGraph />} />
      <Route path="/test_skill_tree" element={<TestSkillTree />} />
      <Route path="/test_auto_proctor" element={<TestAutoProctor />} />
      <Route path="/video/:id" element={<Video />} />
      <Route path="/blog/*" element={<Blog />} />
      <Route path="/explore-extend" element={<ExploreFeatureExtend />} />
      <Route path="/explore-extend/gen-ai_test" element={<GenAITest />} />
      <Route path="/explore-extend/signcamp" element={<SignupCampaign />} />
      <Route path="/explore-extend/certificate/:id" element={<CertificationInfo />} />
      <Route path="/explore-extend/training" element={<ExploreTrainingInfo />} />
      <Route path="/explore-extend/project/:id" element={<ExploreProjectInfo />} />
      <Route path="/explore-extend/assignment/:id" element={<ExploreProjectInfo assignment />} />
      <Route path="/explore-extend/plan/:id" element={<CEPPlanInfo />} />
      <Route path="/explore-extend/uniplan/:id" element={<UniversityWisePlan />} />
      <Route path="/update" element={<VersionUpdate />} />
      <Route path="/instructor/*" element={<InstructorLedTraining />} />
      <Route path="/instructor-training/:id" element={<InstructorTrainingIntro />} />

      {/* Authentican */}
      <Route path={'/signin/:type'} element={<SignIn />} />
      <Route path={'/social-redirect'} element={<SocialRedirect />} />
      <Route path={'/signup/:type'} element={<SignUp />} />
      <Route path={'/signin'} element={<SignIn />} />
      <Route path={'/signup'} element={<SignUp />} />
      <Route path="/not-found" element={<Error />} />
      <Route path={navPaths.FORGOT_PASSWORD} element={<ForgotPassword />} />
      <Route path={navPaths.RESET_PASSWORD} element={<ResetPassword />} />
      <Route path={navPaths.EMAIL_VERIFICATION} element={<EmailVerification />} />
      <Route path={navPaths.EMAIL_CODE_VERIFICATION} element={<EmailCodeVerification />} />
      <Route path={navPaths.CHANGE_MAIL} element={<ChangeEmail />} />
      <Route path={navPaths.ADD_NUMBER} element={<AddNumber />} />
      <Route path={navPaths.VERIFY_PHONE} element={<VerifyPhone />} />
      <Route path={navPaths.VERIFY_EMAIL} element={<VerifyEmail />} />
      <Route path="/token/*" element={<TokenManagement />} />
      <Route path="/resume_interview/*" element={<ResumeInterview />} />
      <Route path="/mock_interview/*" element={<MockInterview />} />
      {/* <Route element={<><Header /><Outlet /></>}> */}
      <Route path="/resume_builder/*" element={<ResumeBuilder />} />
      {/* </Route> */}
      {localStorage.getItem('user_type') === 'candidate' && <Route element={!checkPermissions(location.pathname, candidateRoutes(), localStorage.getItem('user_type'), 'candidate') && <Error />}>
        {/* Profile Information --> Peronal Info Routes */}
        <Route path="/profileview/*" element={<ProfileView />} />
        {/* MCN --> Overview Routes */}
        <Route path="/mcn/*" element={<Mcn />} />
        <Route path="/interview/*" element={<Sessions />} />
        <Route path="/mentor/*" element={<Sessions />} />
        <Route path="/coach/*" element={<Sessions />} />
        <Route path="/jobprofile" element={<JobProfile />} />
        <Route path="/explore/*" element={<ExploreFeature />} />
        <Route path="/feedback/*" element={<Feedback />} />
        <Route path="/connection/*" element={<Connection />} />
        <Route path="/recommendations/*" element={<Recommendation />} />
        <Route path="/certificate/*" element={<Certificate />} />
        <Route path="/badge/*" element={<BadgeManagement />} />
        <Route path="/resume_interview/*" element={<ResumeInterview />} />
        {/* survey */}
        <Route
          element={
            <NavigationLayout
              page="survey"
              title="Survey"
              links={surveyLayoutProps}
            />
          }
        >
          <Route path="/survey/*" element={<SurveyRoutes />} />
          <Route path="/requested_surveys" element={<RequestedSurveys />} />
          <Route path="/requested_surveys/:id" element={<ViewYourResponse />} />
        </Route>
        <Route element={<TakeSurveyLayout />}>
          <Route path="/take_survey/:id" element={<TakeSurvey />} />
        </Route>

        {/* test */}
        <Route
          element={
            <NavigationLayout
              page="test-review"
              title="Test"
              links={testLayoutProps}
            />
          }
        >
          <Route path="/test" element={<FirstTimeUser />} />
          <Route path="/test/choose" element={<ChooseTest />} />
          <Route
            path="/attempted_test"
            element={
              <AttemptedTest header="Attempted Tests" buttonText="view details" />
            }
          />
          <Route
            path="/test/recommended_test"
            element={
              <AttemptedTest header="Recommended Tests" buttonText="take test" />
            }
          />
          <Route
            path="/test/choose_skill"
            element={<ChooseSkill to="/test/test_list" steps="2/2" />}
          />
          <Route path="/test/test_instructions" element={<TestInstructions />} />
          <Route path="/test/test_instructions/:id" element={<TestInstructions />} />
          <Route path="/test/test_instructions/:id/:instanceId" element={<TestInstructions />} />
          <Route path="/test/test_list" element={<TestList />} />
          <Route path="/attempted_test/results" element={<Results />} />
          <Route path="/attempted_test/results/:id" element={<Results />} />
        </Route>
        <Route path="/start_skill_test/*" element={<TakeTestRoutes />} />

        {/* Training */}
        <Route
          element={<NavigationLayout
            page="training"
            title="Trainings"
            links={trainingLayoutProps}
          />}
        >
          <Route path="training_overview" element={<NewUser />} />
          <Route
            path="training_overview/regular_user"
            element={<RegularUser />}
          />
          <Route path="training_overview/trainings" element={<Overview />} />
          <Route element={<CreateSurveyLayout />}>
            <Route
              path="training_overview/choose_training"
              element={<SelectTrainingRoute />}
            />
            {/* <Route
            path="training_overview/skill_tree"
            element={
              <ChooseSkill to="/training_overview/training_list" steps="3/5" />
            }
          /> */}
            {/* <Route
            path="training_overview/training_list"
            element={<TrainingList />}
          /> */}
          </Route>


          <Route path="training_overview/training" element={<AboutTraining />} />
          <Route path="training_overview/start" element={<StartTraining />} />
          <Route
            path="recommended_trainings"
            element={<RecommendedTrainings />}
          />
          <Route
            path="recommended_trainings/training"
            element={<AboutTraining />}
          />
          <Route path="recommended_trainings/start" element={<StartTraining />} />
          <Route
            path="recommended_trainings/feedback"
            element={<FeedbackTraining />}
          />
          <Route
            path="trainings/feedback/:id/:sectionId/:subSectionId"
            element={<SectionFeedbackTraining />}
          />
          <Route path="trainings_in_progress" element={<ProgressTraining />} />
          <Route
            path="trainings_in_progress/resume"
            element={<ResumeTraining />}
          />
          <Route
            path="trainings_in_progress/resume_completed"
            element={<CompletedResumeTraining />}
          />
          <Route path="completed_trainings" element={<CompletedTrainings />} />
          <Route path="meeting" element={<Meeting />} />
        </Route>

        {/* Projects */}
        <Route
          element={
            <NavigationLayout
              page="project"
              title="Project"
              links={projectLayoutProps}
            />
          }
        >
          <Route path="projects_overview" element={<NewUserOverview />} />
          <Route path="recommended_projects" element={<RecommendedProjects />} />
          <Route path="recommended_projects/view_project/:id" element={<ViewProject />} />
          <Route path="recommended_projects/view_project/:id/:instanceId" element={<ViewProject />} />
          <Route path="recommended_projects/view_project/invite" element={<ShareProject />} />
          <Route path="recommended_projects/view_project/submit" element={<SubmitProject />} />
          <Route path="recommended_projects/submitted_project/:id" element={<SubmittedProject />} />
          <Route path="my_projects" element={<PastProjects />} />
          <Route path="my_projects/view_project/:id" element={<ViewProject />} />
          <Route path="my_projects/view_project/:id/:instanceId" element={<ViewProject />} />
          <Route path="my_projects/view_project/submit/:id" element={<SubmitProject />} />
          <Route path="my_projects/view_project/submit/:id/:instanceId" element={<SubmitProject />} />
          <Route path="my_projects/view_project/submit/code-online/:id/:instanceId" element={<ProjectCodeOnline />} />
          <Route path="my_projects/view_project/submit/draw-io/:id/:instanceId" element={<ProjectDrawOnline />} />
          <Route path="my_projects/view_project/submit/draw-io/:id/:instanceId/:index" element={<ProjectDrawOnline />} />
          <Route path="my_projects/view_project/submit/document/:id/:instanceId" element={<ProjectDocumentOnline />} />
          <Route path="my_projects/view_project/submit/document/:id/:instanceId/:index" element={<ProjectDocumentOnline />} />
          <Route path="my_projects/submitted_project/:id" element={<SubmittedProject />} />
          {/* <Route path="my_projects/past_submitted_project" element={<PastSubmittedProject />} /> */}
          <Route path="my_projects/past_submitted_project/:id" element={<PastSubmittedProject />} />
          <Route path="my_projects/submitted_group_project" element={<PastSubmittedGroupProject />} />
        </Route>

        {/* assignments */}
        <Route element={<NavigationLayout page="assignment" title="Assignment" links={assignmentLayoutProps} />}>
          <Route path="assignment_overview" element={<NewUserOverview assignment />} />
          <Route path="recommended_assignments" element={<RecommendedProjects assignment />} />
          <Route path="recommended_assignments/view_assignment/:id" element={<ViewProject assignment />} />
          <Route path="recommended_assignments/view_assignment/:id/:instanceId" element={<ViewProject assignment />} />
          <Route path="recommended_assignments/view_assignment/invite" element={<ShareProject assignment />} />
          <Route path="recommended_assignments/view_assignment/submit" element={<SubmitProject assignment />} />
          <Route path="recommended_assignments/submitted_assignment/:id" element={<SubmittedProject assignment />} />
          <Route path="my_assignments" element={<PastProjects assignment />} />
          <Route path="my_assignments/view_assignment/:id" element={<ViewProject assignment />} />
          <Route path="my_assignments/view_assignment/:id/:instanceId" element={<ViewProject assignment />} />
          <Route path="my_assignments/view_assignment/submit/:id" element={<SubmitProject assignment />}
          />
          <Route path="my_assignments/view_assignment/submit/:id/:instanceId" element={<SubmitProject assignment />} />
          <Route path="my_assignments/view_assignment/submit/code-online/:id/:instanceId"
            element={<ProjectCodeOnline assignment />} />
          <Route path="my_assignments/view_assignment/submit/draw-io/:id/:instanceId"
            element={<ProjectDrawOnline assignment />} />
          <Route path="my_assignments/view_assignment/submit/draw-io/:id/:instanceId/:index"
            element={<ProjectDrawOnline assignment />} />
          <Route path="my_assignments/view_assignment/submit/document/:id/:instanceId"
            element={<ProjectDocumentOnline assignment />} />
          <Route path="my_assignments/view_assignment/submit/document/:id/:instanceId/:index"
            element={<ProjectDocumentOnline assignment />} />
          <Route path="my_assignments/past_submitted_assignment/:id" element={<PastSubmittedProject assignment />} />
          <Route path="my_assignments/submitted_assignment/:id" element={<SubmittedProject assignment />} />

          {/* <Route path="my_assignments/past_submitted_assignment" element={<PastSubmittedProject />} /> */}
          <Route path="my_assignments/submitted_group_assignment" element={<PastSubmittedGroupProject assignment />} />
        </Route>

        {/* suggestion from experts */}
        <Route
          element={
            <NavigationLayout title="Suggestion" links={suggestionLayoutProps} />
          }
        >
          <Route path="suggestion_overview" element={<SuggestionsOverview />} />
          <Route element={<SuggestionProfile />}>
            <Route path="suggested_tests" element={<SuggestionTests />} />
            <Route path="suggested_trainings" element={<SuggestionTrainings />} />
            <Route path="suggested_inteview" element={<SuggestionInterview />} />
            <Route path="suggested_coachings" element={<SuggestionCoaching />} />
            <Route path="suggested_mentoring" element={<SuggestionMentoring />} />
            <Route path="suggested_projects" element={<SuggestionProjects />} />
            <Route
              path="suggested_assignments"
              element={<SuggestionAssignments />}
            />
          </Route>
        </Route>

        {/* feedback from experts */}
        <Route
          element={
            <NavigationLayout title="Feedback" links={feedbackLayoutProps} />
          }
        >
          <Route path="feedback_by_experts" element={<FeedbackFromExperts />} />
          <Route element={<SuggestionProfile />}>
            <Route path="feedback_tests" element={<SuggestionTests feedback />} />
            <Route
              path="feedback_trainings"
              element={<SuggestionTrainings feedback />}
            />
            <Route
              path="feedback_inteview"
              element={<SuggestionInterview feedback />}
            />
            <Route
              path="feedback_coachings"
              element={<SuggestionCoaching feedback />}
            />
            <Route
              path="feedback_mentoring"
              element={<SuggestionMentoring feedback />}
            />
            <Route
              path="feedback_projects"
              element={<SuggestionProjects feedback />}
            />
            <Route
              path="feedback_assignments"
              element={<SuggestionAssignments feedback />}
            />
          </Route>
        </Route>

        {/* cep */}
        <Route element={<TakeSurveyLayout page="cep" />}>
          <Route element={<CEPProfileLayout />}>
            <Route path="cep_career_goals" element={<CEPCareerGoals />} />
            <Route path="cep_ultimate_goal" element={<CEPUltimateGoal />} />
            <Route path="cep_time_commitment" element={<CEPTimeCommitment />} />
            <Route path="cep_test_generation" element={<TestGeneration />} />
            <Route path="cep_test_results" element={<CEPResults />} />
            <Route path="schedule" element={<ScheduleCEPInterview />} />
          </Route>
          <Route path="/cep_detailed_results" element={<Results />} />
        </Route>

        {/* cep */}
        <Route
          element={
            <NavigationLayout
              page="cep"
              title="Overview"
              links={cepLayoutProps}
            />
          }
        >
          <Route path="/cep_overview" element={<NewOverview />} />
          <Route path="/cep_overview2" element={<CEPOverview />} />
          <Route path="/cep_overview_details/:id" element={<NewOverviewDetail />} />
          <Route
            path="/cep_trainings"
            element={<RecommendedTrainings cepTrainings />}
          />
          <Route path="/cep_interview" element={<CEPInterview />} />
          <Route path="/cep_interview/details" element={<CEPInterviewDetail />} />
          <Route path="/cep_tests" element={<CEPTests />} />
          <Route path="/cep_tests/details" element={<Results cep />} />
          <Route path="/cep_mentoring" element={<CEPMentoring />} />
          <Route
            path="/cep_mentoring/details"
            element={<CEPMentoringDetails />}
          />
          <Route path="/cep_coachings" element={<CEPCoaching />} />
          <Route path="/cep_coachings/details" element={<CEPCoachingDetails />} />
          <Route path="/cep_projects" element={<CEPProjects />} />
          <Route path="/cep_projects/details" element={<CEPProjectDetails />} />
          <Route path="/cep_assignments" element={<CEPAssignments />} />
          <Route
            path="/cep_assignments/details"
            element={<CEPAssignmentDetails />}
          />
        </Route>

        {/* Candidate Jobs */}
        <Route
          element={
            <NavigationLayout
              page="job"
              title="Jobs"
              links={jobsPropsCandidate}
            />
          }
        >
          <Route path="/jobs_overview" element={<OverView jobs />} />
          <Route path="/jobs_overview/job_change" element={<JobChange />} />
          <Route path="/jobs_overview/relocate" element={<JobRelocate />} />
          <Route
            path="/jobs_overview/notice_period"
            element={<JobNoticePeriod />}
          />
          <Route path="/jobs_overview/ctc" element={<JobCTC />} />
          <Route
            path="/jobs_overview/reason_for_change"
            element={<ReasonForChange />}
          />
          <Route path="/jobs_overview/job_type_1" element={<CurrentJobType1 />} />
          <Route path="/jobs_overview/job_type_2" element={<CurrentJobType2 />} />
          <Route path="/jobs_recommended" element={<RecommendedJobs />} />
          <Route path="/jobs_recommended/view_details" element={<ViewJob />} />
          <Route path="/jobs_recommended/view_details/:id" element={<ViewJob />} />
          <Route path="/jobs_applied" element={<AppliedJobs />} />
          <Route path="/jobs_applied/view_details" element={<ViewJob />} />
          <Route path="/jobs_applied/view_details/:id" element={<ViewJob />} />
          <Route path="/jobs_saved" element={<SavedJobs />} />
          <Route path="/jobs_saved/view_details" element={<ViewJob saved />} />
          <Route path="/jobs_saved/view_details/:id" element={<ViewJob saved />} />
          <Route path="/jobs_messages" element={<></>} />
          <Route path="/jobs_pending_request" element={<PendingRequest />} />
          <Route path="/jobs_pending_request/:id/:job_id" element={<CandidateJobActivity />} />

        </Route>

        {/* Calender */}
        <Route
          element={
            <>
              <Header />
              <Outlet />
            </>
          }
        >
          <Route path="/activity_calendar" element={<CalendarComponent />} />
        </Route>

        {/* Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* ReportIssue */}
        <Route element={<><Header /><Outlet /></>}>
          <Route path="/report_issue" element={<ReportIssue />} />
        </Route>

      </Route>}
      {localStorage.getItem('user_type') === 'interviewer' && <Route element={!checkPermissions(location.pathname, interviewerRoutes(), localStorage.getItem('user_type'), 'interviewer') && <Error />}>
        {/* Professional Information --> Peronal Info Routes */}
        <Route path="/professional/*" element={<ProfessionalProfile />} />
        <Route path="/pro/interview/*" element={<ProfessionalSessions />} />
        <Route path="/interview/*" element={<Sessions />} />
      </Route>}
      {localStorage.getItem('user_type') === 'mentor' && <Route element={!checkPermissions(location.pathname, mentorRoutes(), localStorage.getItem('user_type'), 'mentor') && <Error />}>
        <Route path="/professional/*" element={<ProfessionalProfile />} />
        <Route path="/pro/mentor/*" element={<ProfessionalSessions />} />
        <Route path="/mentor/*" element={<Sessions />} />
      </Route>}
      {localStorage.getItem('user_type') === 'coach' && <Route element={!checkPermissions(location.pathname, coachRoutes(), localStorage.getItem('user_type'), 'coach') && <Error />}>
        <Route path="/professional/*" element={<ProfessionalProfile />} />
        <Route path="/pro/coach/*" element={<ProfessionalSessions />} />
        <Route path="/coach/*" element={<Sessions />} />
      </Route>}
      {localStorage.getItem('user_type') === 'tenant_co_ordinator' && <Route element={!checkPermissions(location.pathname, coordinatorRoutes(), localStorage.getItem('user_type'), 'tenant_co_ordinator') && <Error />}>
        <Route path="/professional/*" element={<TenantCoordinator />} />
      </Route>}
      {localStorage.getItem('user_type') === 'recruiter' && <Route element={!checkPermissions(location.pathname, recruiterRoutes(), localStorage.getItem('user_type'), 'recruiter') && <Error />}>
        {/* recruiter */}
        <Route path="/professional/*" element={<ProfessionalProfile />} />

        <Route
          element={
            <NavigationLayout
              page="job"
              sessionHeader
              title="Jobs"
              links={jobsProps}
            />
          }
        >
          <Route element={<CreateSurveyLayout job />}>
            <Route path="/create_job" element={<CreateJob />} />
            <Route path="/update_job/:id" element={<CreateJob />} />


            <Route path="/match_candidate/:id" element={<MatchCandidate />} />
            <Route path="/match_candidate/candidate/:id" element={<MatchCandidateProfile />} />
            <Route path="/match_candidate/user_activity/:id" element={<CandidateActivity />} />
            <Route path="/match_candidate/exam_activity/:id/:job_id" element={<MatchCandidateActivity />} />
            <Route path="/match_candidate/exam_activity/project/:id" element={<PastSubmittedProject job />} />
            <Route path="/match_candidate/exam_activity/assignment/:id" element={<PastSubmittedProject assignment job />} />
            <Route path="/match_candidate/exam_activity/test/:id" element={<Results job />} />
            <Route path="/match_candidate/exam_activity/interview/:id" element={<Details job data={interviewData} />} />
            <Route path="/match_candidate/exam_activity/mentor/:id" element={<Details job data={mentroData} />} />
            <Route path="/match_candidate/exam_activity/coach/:id" element={<Details job data={coachData} />} />
            <Route path="/match_candidate/schedule/:id/:job_id" element={<MatchCandidateSchedule />} />
            <Route path="/my_jobs" element={<MyJobs />} />
            <Route path="/my_jobs/view_job/:id" element={<ViewJob recruiter />} />
          </Route>
        </Route>
      </Route>}
      <Route path='*' element={<Error />} />
    </Routes>
  );
}


export default App;
