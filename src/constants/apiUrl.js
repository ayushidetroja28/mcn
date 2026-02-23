export const apiUrl = {
  // API Endpoint URLS
  USER_PROFILE: "user-profile-management",
  AUTH_API: "/user-registration",
  GET_ROLES: "/roles?page=1&count=100",
  CREATE_SURVEY: "/create_survey_request",
  TEMPLATE_LIST: "/survey/templates",
  GET_MY_SURVEYS: "/get_my_surveys",
  SAVE_SURVEY_FORM: "/save_survey_form",
  SHARE_SURVEY: "/share_survey_form",
  GET_ALL_REQUESTED_SURVEYS: "/get_requested_surveys",
  GET_REQUESTED_SURVEYS_BY_USERID: "/get_surveys_by_status_userid",
  GET_SURVEY_FORM: "/survey/forms",
  SUBMIT_SURVEY_RESPONSE: "/submit_survey_form",
  GET_MY_SURVEY_DETAILS: "/get_my_survey_details",
  GET_SURVEY_SUMMARY_NEW: "/get_survey_summary_new",

  GET_TEST_LIST: "/skill-based-test",
  GET_QUESTION_SET: "/question-details-by-id",
  GET_FEEDBACK_BY_ID: "/get_feedback_by_id",
  SUBMIT_TEST_RESPONSE: "/test-operations",
  //recommendation
  GET_RECEIVED_RECOMMENDATION: "/get_received_recommendation",
  UPDATE_SHOW_IN_PROFILE: "/update_show_in_profile",
  GET_PENDING_RECOMMENDATION: "/get_pending_recommendation",
  UPDATE_RECOMMENDATION_REQUEST: "/update_recommendation_request",
  SELECT_RELATION: "/select_relation_with_Recommendation_giver",
  SAVE_RECOMMENDATION_REQUEST: "/save_recommendation_request",
  SUBMIT_RECOMMENDATION_REQUEST: "/submit_recommendation_request",
  GET_RECOMMENDATION_FROM_OTHER_USERS: "/get_recommendations_from_other_users",
  GET_ALL_COUNTS: "/get_all_counts",
  GET_SENTIMENT_PERCENTAGE: "/get_sentiment_percentage",
  GET_GIVEN_RECOMMENDATION: "/get_given_recommendation",

  //feedback
  GET_RECEIVED_FEEDS: "/get_received_feeds",
  GET_RECEIVED_FEEDS_ON_SKILL_NAME: "/get_received_feeds_on_skill_name",
  GET_PENDING_FEEDBACK: "/get_pending_feedback",
  CANCEL_FEEDBACK_REQUEST: "/cancel_feedback_request",
  SELECT_RELATION_WITH_FEEDBACK_GIVER: "/select_relation_with_feedback_giver",
  SAVE_FEEDBACK_REQUEST: "/save_feedback_request",
  SUBMIT_FEEDBACK_REQUEST: "/submit_feedback_request",
  GET_FEEDBACK_FROM_OTHER_USER: "/get_feedback_from_other_users",
  GET_OVERALL_FEEDBACK_SUMMARY: "/get_overall_feedback_summary",
  GET_TOP_SKILLS: "/get_top_skills",
  GET_FEEDBACK_SUMMARY: "/get_feedback_summary",
  GET_ALL_FEEDS_GIVEN_BY_CANDIDATE: "/get_all_feeds_given_by_candidate",

  //connection
  CONNECTION: "/connections",
  CONNECTION_ACCEPT: "/connections/accept",
  CONNECTION_REJECT: "/connections/reject",
  CONNECTION_CANCEL: "/connections/cancel",
  GET_ALL_USER: "/connections/all_users",
  CONNECTION_INVITE: "/connections/invite",
  GET_SEARCH_CONNECTION: "/get-users-list",
  GET_ACCEPTED_CONNECTION: "/connections?status=accepted",
  GET_REJECTED_CONNECTION: "/connections?status=rejected",
  GET_PENDING_CONNECTION: "/connections?status=pending",
  GET_REQUESTED_CONNECTION: "/connections?status=requested",
  GET_REJECTED_REQUEST: "/connections?status=rejected_requests",


  //training
  GET_TRAINING: "/training",
  TRAINING_OPERATION: "/training-operations",
  // CEP
  GET_CEP_OVERVIEW: "/get_user_cep_plan_for_user",
  SUGGEST_ASPIRED_POISTIONS: "/suggest_aspired_positions",
  ON_BOARD_CEP_PLAN_USER: "/on_board_cep_plan_user",
  // project
  GET_PROJECT_OVERVIEW: "/project-overview",
  GET_RECOMMENDED_PROJECTS: "/recommended-projects",
  GET_PROJECT_DETAIL: "/project-details",
  SUBMIT_PROJECT: "/submit-project",
  GET_PAST_PROJECTS: "/past-projects",
  // assignment
  GET_ASSIGNMENT_OVERVIEW: "/assignment-overview",
  GET_RECOMMENDED_ASSIGNMENTS: "/recommended-assignments",
  GET_ASSIGNMENT_DETAIL: "/assignment-details",
  SUBMIT_ASSIGNMENT: "/submit-assignment",
  GET_PAST_ASSIGNMENTS: "/past-assignments",

  //roq
  POST_GROQ_EVOLUTION: "/groq",
};
