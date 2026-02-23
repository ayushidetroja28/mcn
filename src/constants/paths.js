export const navPaths = {
  // API Endpoint URLS
  AUTH_API: "/user-registration",
  GET_ROLES: "/roles?page=1&count=100",

  // Authentication URLS
  SIGN_IN: "/signin/:type",
  SIGN_IN_PRO: "/signin-pro/:type",
  SIGN_UP: "/signup/:type",
  FORGOT_PASSWORD: "/forgotPassword",
  RESET_PASSWORD: "/resetPassword",
  EMAIL_VERIFICATION: "/emailVerification",
  EMAIL_CODE_VERIFICATION: "/emailcodeverification",
  CHANGE_MAIL: "/changeEmail",
  ADD_NUMBER: "/addNumber",
  VERIFY_PHONE: "/verifyPhone",
  VERIFY_EMAIL: "/auth/verify",

  // Profile Information --> Peronal Info URLS
  PERSONAL_INFO_MAIN: "/profileview/personalInfo",
  PERSONAL_INFO_EDIT: "/profileview/personalInfo/edit",
  PERSONAL_INFO_PROFILE: "/profileview/personalInfo/profile",
  PERSONAL_INFO_AFTER: "/profileview/personalInfo/after",
  PERSONAL_INFO_ALL: "/profileview/personalInfo/all",
  PERSONAL_INFO_EDIT_resume: "/resume_builder/profileview/personalInfo/edit",
  PERSONAL_INFO_ADD: "/profileview/personalInfo/add",

  // Profile Information --> Technical Skills URLS
  TECHNICAL_SKILLS_MAIN: "/profileview/technicalSkills",
  TECHNICAL_SKILLS_EDIT: "/profileview/technicalSkills/edit",

  // Profile Information --> Soft Skills URLS
  SOFT_SKILLS_MAIN: "/profileview/softSkills",
  SOFT_SKILLS_EDIT: "/profileview/softSkills/edit",

  // Professional Information --> Peronal Info URLS
  PROFESSIONAL_PERSONAL_INFO_MAIN: "/professional/personalInfo",
  PROFESSIONAL_PERSONAL_INFO_EDIT: "/professional/personalInfo/edit",
  PROFESSIONAL_PERSONAL_INFO_ADD: "/professional/personalInfo/add",

  // Professional Information --> Technical Skills URLS
  PROFESSIONAL_TECHNICAL_SKILLS_MAIN: "/professional/technicalSkills",
  PROFESSIONAL_TECHNICAL_SKILLS_EDIT: "/professional/technicalSkills/edit",

  // Professional Information --> Soft Skills URLS
  PROFESSIONAL_SOFT_SKILLS_MAIN: "/professional/softSkills",
  PROFESSIONAL_SOFT_SKILLS_EDIT: "/professional/softSkills/edit",

  // Professional Information --> time slot URLS
  PROFESSIONAL_TOKEN_MAIN: "/professional/token",
  PROFESSIONAL_TOKEN_EDIT: "/professional/token/edit",
  PROFESSIONAL_TIME_SLOT_MAIN: "/professional/timeSlot",
  PROFESSIONAL_TIME_SLOT_EDIT: "/professional/timeSlot/edit",
  PROFESSIONAL_PENDING: "/professional/pending",
  PROFESSIONAL_UPCOMING: "/professional/upcoming",
  PROFESSIONAL_PAST: "/professional/past",

  // Profile Information --> Experience URLS
  PROFESSIONAL_EXPERIENCE_MAIN: "/professional/experience",
  PROFESSIONAL_EXPERIENCE_ADD: "/professional/experience/add",
  PROFESSIONAL_EXPERIENCE_EDIT_PARAMS: "/professional/experience/edit/:id",
  PROFESSIONAL_EXPERIENCE_EDIT: "/professional/experience/edit",
  PROFESSIONAL_EXPERIENCE_VIEW_PARAMS: "/professional/experience/view/:id",
  PROFESSIONAL_EXPERIENCE_VIEW: "/professional/experience/view",
  PROFESSIONAL_EXPERIENCE_LIST: "/professional/experience/experience-list",
  PROFESSIONAL_EXPERIENCE_RECORD: "/professional/experience/add-record",

  // Profile Information --> Awards URLS
  AWARDS_MAIN: "/profileview/awards",
  AWARDS_ADD: "/profileview/awards/add",
  AWARDS_EDIT_PARAMS: "/profileview/awards/edit/:id",
  AWARDS_EDIT: "/profileview/awards/edit",
  AWARDS_VIEW_PARAMS: "/profileview/awards/view/:id",
  AWARDS_VIEW: "/profileview/awards/view",
  AWARDS_LIST: "/profileview/awards/awards-list",
  AWARDS_RECORD: "/profileview/awards/add-record",

  // Profile Information --> Patent URLS
  PATENTS_MAIN: "/profileview/patents",
  PATENTS_ADD: "/profileview/patents/add",
  PATENTS_EDIT_PARAMS: "/profileview/patents/edit/:id",
  PATENTS_EDIT: "/profileview/patents/edit",
  PATENTS_VIEW_PARAMS: "/profileview/patents/view/:id",
  PATENTS_VIEW: "/profileview/patents/view",
  PATENTS_LIST: "/profileview/patents/patents-list",
  PATENTS_RECORD: "/profileview/patents/add-record",

  // Profile Information --> Experience URLS
  EDUCATION_MAIN: "/profileview/education",
  EDUCATION_MAIN_resume: "/resume_builder/education",
  EDUCATION_ADD: "/profileview/education/add",
  EDUCATION_ADD_resume: "/resume_builder/education/add",
  EDUCATION_EDIT_PARAMS: "/profileview/education/edit/:id",
  EDUCATION_EDIT_PARAMS_resume: "/resume_builder/education/edit/:id",
  EDUCATION_EDIT: "/profileview/education/edit",
  EDUCATION_EDIT_resume: "/resume_builder/education/edit",
  EDUCATION_VIEW_PARAMS: "/profileview/education/view/:id",
  EDUCATION_VIEW_PARAMS_resume: "/resume_builder/education/view/:id",
  EDUCATION_VIEW: "/profileview/education/view",
  EDUCATION_VIEW_resume: "/resume_builder/view",
  EDUCATION_RECORD: "/profileview/education/add-record",
  EDUCATION_RECORD_resume: "/resume_builder/education/add-record",

  // Profile Information --> Experience URLS
  EXPERIENCE_MAIN: "/profileview/experience",
  EXPERIENCE_MAIN_resume: "/resume_builder/profileview/experience",
  EXPERIENCE_ADD: "/profileview/experience/add",
  EXPERIENCE_ASK: "/profileview/experience/ask",
  EXPERIENCE_ADD_resume: "/resume_builder/profileview/experience/add",
  EXPERIENCE_EDIT_PARAMS: "/profileview/experience/edit/:id",
  EXPERIENCE_EDIT_PARAMS_resume: "/resume_builder/profileview/experience/edit/:id",
  EXPERIENCE_EDIT: "/profileview/experience/edit",
  EXPERIENCE_EDIT_resume: "/resume_builder/profileview/experience/edit",
  EXPERIENCE_VIEW_PARAMS: "/profileview/experience/view/:id",
  EXPERIENCE_VIEW_PARAMS_resume: "/resume_builder/profileview/experience/view/:id",
  EXPERIENCE_VIEW: "/profileview/experience/view",
  EXPERIENCE_VIEW_resume: "/resume_builder/profileview/experience/view",
  EXPERIENCE_LIST: "/profileview/experience/experience-list",
  EXPERIENCE_LIST_resume: "/resume_builder/profileview/experience/experience-list",
  EXPERIENCE_RECORD: "/profileview/experience/add-record",
  EXPERIENCE_RECORD_resume: "/resume_builder/profileview/experience/add-record",

  // Profile Information --> Social URLS
  SOCIAL_LINSK_MAIN: "/profileview/sociallinks",
  SOCIAL_LINSK_EDIT: "/profileview/sociallinks/edit",
  SOCIAL_LINSK_ADD: "/profileview/sociallinks/add",
};
