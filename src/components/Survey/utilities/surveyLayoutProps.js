import mySurveyActive from "../../../assets/images/survey/survey-active@3x.png";
import mySurveyInactive from "../../../assets/images/survey/survey@3x.png";
import requestedSurveyActive from "../../../assets/images/survey/combined-shape-active@3x.png";
import requestedSurveyInactive from "../../../assets/images/survey/combined-shape@3x.png";
import overviewActive from "../../../assets/images/survey/overview-active.png";
import overviewInactive from "../../../assets/images/survey/overview-inactive.png";
import trainingsActive from "../../../assets/images/survey/trainings-active.png";
import trainingsInactive from "../../../assets/images/survey/trainings-inactive.png";
import recommenedProjects from "../../../assets/images/survey/recommended_projects.png";
import recommenedProjectsInactive from "../../../assets/images/survey/recommended_projects_inactive.png";
import pastProjects from "../../../assets/images/survey/past_projects.png";
import pastProjectsInactive from "../../../assets/images/survey/past_projects_inactive.png";
import tests from "../../../assets/images/survey/tests-active.png";
import testsInactive from "../../../assets/images/survey/tests-inactive.png";
import interview from "../../../assets/images/survey/interview-active.png";
import interviewInactive from "../../../assets/images/survey/interview-inactive.png";
import coaching from "../../../assets/images/survey/coaching-active.png";
import coachingInactive from "../../../assets/images/survey/coaching-inactive.png";
import mentoring from "../../../assets/images/survey/mentoring-active.png";
import mentoringInactive from "../../../assets/images/survey/mentoring-inactive.png";
import projects from "../../../assets/images/survey/projects-active.png";
import projectsInactive from "../../../assets/images/survey/projects-inactive.png";
import assignment from "../../../assets/images/survey/assignments-active.png";
import assignmentInactive from "../../../assets/images/survey/assignments-inactive.png";

export const surveyLayoutProps = [
  {
    title: "My Surveys",
    to: "survey",
    activeImage: mySurveyActive,
    inActiveImage: mySurveyInactive,
  },
  {
    title: "Requested Surveys",
    to: "requested_surveys",
    activeImage: requestedSurveyActive,
    inActiveImage: requestedSurveyInactive,
  },
];

export const testLayoutProps = [
  {
    title: "Overview",
    to: "test",
    activeImage: mySurveyActive,
    inActiveImage: mySurveyInactive,
  },
  {
    title: "Attempted Test",
    to: "attempted_test",
    activeImage: requestedSurveyActive,
    inActiveImage: requestedSurveyInactive,
  },
];

export const trainingLayoutProps = [
  {
    title: "Overview",
    to: "training_overview",
    activeImage: overviewActive,
    inActiveImage: overviewInactive,
  },
  {
    title: "Recommended Trainings",
    to: "recommended_trainings",
    activeImage: trainingsActive,
    inActiveImage: trainingsInactive,
  },
  {
    title: "Trainings in progress",
    to: "trainings_in_progress",
    activeImage: trainingsActive,
    inActiveImage: trainingsInactive,
  },
  {
    title: "Completed Trainings",
    to: "completed_trainings",
    activeImage: trainingsActive,
    inActiveImage: trainingsInactive,
  },
];

export const projectLayoutProps = [
  {
    title: "Overview",
    to: "projects_overview",
    activeImage: overviewActive,
    inActiveImage: overviewInactive,
  },
  {
    title: "Recommended Projects",
    to: "recommended_projects",
    activeImage: recommenedProjects,
    inActiveImage: recommenedProjectsInactive,
  },
  {
    title: "My Projects",
    to: "my_projects",
    activeImage: pastProjects,
    inActiveImage: pastProjectsInactive,
  },
];

export const assignmentLayoutProps = [
  {
    title: "Overview",
    to: "assignment_overview",
    activeImage: overviewActive,
    inActiveImage: overviewInactive,
  },
  {
    title: "Recommended Assign.",
    to: "recommended_assignments",
    activeImage: recommenedProjects,
    inActiveImage: recommenedProjectsInactive,
  },
  {
    title: "My Assignments",
    to: "my_assignments",
    activeImage: pastProjects,
    inActiveImage: pastProjectsInactive,
  },
];

export const suggestionLayoutProps = [
  {
    title: "Overview",
    to: "suggestion_overview",
    activeImage: overviewActive,
    inActiveImage: overviewInactive,
  },
  {
    title: "Tests",
    to: "suggested_tests",
    activeImage: tests,
    inActiveImage: testsInactive,
  },
  {
    title: "Trainings",
    to: "suggested_trainings",
    activeImage: trainingsActive,
    inActiveImage: trainingsInactive,
  },
  {
    title: "Interview",
    to: "suggested_inteview",
    activeImage: interview,
    inActiveImage: interviewInactive,
  },
  {
    title: "Coaching Sessions",
    to: "suggested_coachings",
    activeImage: coaching,
    inActiveImage: coachingInactive,
  },
  {
    title: "Mentoring Sessions",
    to: "suggested_mentoring",
    activeImage: mentoring,
    inActiveImage: mentoringInactive,
  },
  {
    title: "Projects",
    to: "suggested_projects",
    activeImage: projects,
    inActiveImage: projectsInactive,
  },
  {
    title: "Assignment",
    to: "suggested_assignments",
    activeImage: assignment,
    inActiveImage: assignmentInactive,
  },
];

export const feedbackLayoutProps = [
  {
    title: "Overview",
    to: "feedback_by_experts",
    activeImage: overviewActive,
    inActiveImage: overviewInactive,
  },
  {
    title: "Tests",
    to: "feedback_tests",
    activeImage: tests,
    inActiveImage: testsInactive,
  },
  {
    title: "Trainings",
    to: "feedback_trainings",
    activeImage: trainingsActive,
    inActiveImage: trainingsInactive,
  },
  {
    title: "Interview",
    to: "feedback_inteview",
    activeImage: interview,
    inActiveImage: interviewInactive,
  },
  {
    title: "Coaching Sessions",
    to: "feedback_coachings",
    activeImage: coaching,
    inActiveImage: coachingInactive,
  },
  {
    title: "Mentoring Sessions",
    to: "feedback_mentoring",
    activeImage: mentoring,
    inActiveImage: mentoringInactive,
  },
  {
    title: "Projects",
    to: "feedback_projects",
    activeImage: projects,
    inActiveImage: projectsInactive,
  },
  {
    title: "Assignment",
    to: "feedback_assignments",
    activeImage: assignment,
    inActiveImage: assignmentInactive,
  },
];

export const cepLayoutProps = [
  {
    title: "Overview",
    to: "cep_overview",
    activeImage: overviewActive,
    inActiveImage: overviewInactive,
  },
  {
    title: "Trainings",
    to: "cep_trainings",
    activeImage: trainingsActive,
    inActiveImage: trainingsInactive,
  },
  {
    title: "Interview",
    to: "cep_interview",
    activeImage: interview,
    inActiveImage: interviewInactive,
  },
  {
    title: "Tests",
    to: "cep_tests",
    activeImage: tests,
    inActiveImage: testsInactive,
  },
  {
    title: "Coaching Sessions",
    to: "cep_coachings",
    activeImage: coaching,
    inActiveImage: coachingInactive,
  },
  {
    title: "Mentoring Sessions",
    to: "cep_mentoring",
    activeImage: mentoring,
    inActiveImage: mentoringInactive,
  },
  {
    title: "Projects",
    to: "cep_projects",
    activeImage: projects,
    inActiveImage: projectsInactive,
  },
  {
    title: "Assignment",
    to: "cep_assignments",
    activeImage: assignment,
    inActiveImage: assignmentInactive,
  },
];

export const cepLayoutNotDoneProps = [
  {
    title: "Overview",
    to: "cep_overview",
    activeImage: overviewActive,
    inActiveImage: overviewInactive,
  }
];

export const jobsProps = [
  {
    title: "Create a job post",
    to: "create_job",
    activeImage: overviewActive,
    inActiveImage: overviewInactive,
  },
  {
    title: "Posted Jobs",
    to: "my_jobs",
    activeImage: overviewActive,
    inActiveImage: overviewInactive,
  },
  // {
  //   title: "Candidates",
  //   to: "match_candidate",
  //   activeImage: overviewActive,
  //   inActiveImage: overviewInactive,
  // },
];

export const jobsPropsCandidate = [
  {
    title: "Overview",
    to: "jobs_overview",
    activeImage: overviewActive,
    inActiveImage: overviewInactive,
  },
  {
    title: "Recommended Jobs",
    to: "jobs_recommended",
    activeImage: overviewActive,
    inActiveImage: overviewInactive,
  },
  {
    title: "Applied Jobs",
    to: "jobs_applied",
    activeImage: overviewActive,
    inActiveImage: overviewInactive,
  },
  {
    title: "Saved Jobs",
    to: "jobs_saved",
    activeImage: overviewActive,
    inActiveImage: overviewInactive,
  },
  {
    title: "Messages",
    to: "jobs_messages",
    activeImage: overviewActive,
    inActiveImage: overviewInactive,
  },
  {
    title: "Jobs Pending Request",
    to: "jobs_pending_request",
    activeImage: overviewActive,
    inActiveImage: overviewInactive,
  },
];
