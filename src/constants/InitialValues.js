const signInValues = {
  email: "",
  password: "",
};

const resumeValues = {
  email: "",
  phoneNumber: "",
};

const signUpValues = {
  name: "",
  email: "",
  password: "",
  check: false,
};

const forgotValues = {
  email: "",
};

const resetValues = {
  old_password: "",
  new_password: "",
};

const changeEmailValues = {
  email: "",
};

const addNumberValues = {
  // code : "",
  number: "",
};

const otpValues = {
  number1: "",
  number2: "",
  number3: "",
  number4: "",
  number5: "",
  number6: "",
};
const emailCodeVerificationValues = {
  otp: "",
  password: "",
  confirmPassword: "",
};

const basicInfoValues = {
  title: "",
  gender: "",
  firstName: "",
  lastName: "",
  email: "",
  phoneNumber: "",
  zipCode: "",
  city: "",
  country: "",
  profilePic: "",
};


const jobInfoValues = {
  job_title: "",
  company: "",
  min_experience: "",
  max_experience: "",
  min_relevant_experience: "",
  max_relevant_experience: "",
  salary_type: "",
  min_salary: "",
  max_salary: "",
  skill: "",
  domain: "",
  job_role: "",
  softskills: "",
  degree: "",
  responsibilities: "",
  job_description: "",
  job_type: "",
  positions: "",
  employment_type: "",
  notice_period: "",
  location: "",
  expiry_date: "",
  about: "",
  job_activity: "",
};

const professionalInfoValues = {
  title: "",
  gender: "",
  firstName: "",
  lastName: "",
  email: "",
  phoneNumber: "",
  profilePic: "",
  experience: "",
  tokens_required: "",
};
const tenantCoProfileInfoValues = {
  title: "",
  first_name: "",
  last_name: "",
  sex: "",
  email: "",
  mobile: ""
};
const connectionValues = {
  connection_type: "",
  username: "",
};

const skillValues = {
  skill: [],
};

const timSlotsValues = {
  "weekday": {
    "morning": [""],
    "afternoon": [""],
    "evening": [""],
  },
  "weekend": {
    "morning": [""],
    "afternoon": [""],
    "evening": [""],
  }
};
const requiredTokenValues = {
  token_30min: '',
  token_45min: '',
  token_60min: '',
  token_60min_more: '',
  token_per_rate: '',
  bank_name: '',
  bank_number: '',
  bank_branch: '',
  bank_ifsc_code: '',
};

const technicalSkillsValues = {
  technicalSkills: [
    {
      name: "",
      level: "",
    },
  ],
};

const educationValues = {
  major: "",
  course: "",
  degree: "",
  otherDegree: "",
  otherCourse: "",
  university: "",
  college: "",
  completionYear: "",
  resultType: "",
  percentage: 0,
  cgpa: 0,
  grade: "",
  otherUniversity: "",
  otherCollege: "",
  country: "",
};

const socialValues = {
  linkedin: "",
};
const experienceValues = {
  companyName: "",
  designation: "",
  role: "",
  zipCode: "",
  city: "",
  country: "",
  startDate: "",
  endDate: "",
  isCurrentCompany: false,
  projectTitle: "",
  projectSummary: "",
  projectDescription: "",
  projectUrls: [
    {
      id: 1,
      url: "",
    },
  ],
  thumbnail: [],
  projectRole: "",
  projectSkills: [],
};
const proExperienceValues = {
  companyName: "",
  designation: "",
  startDate: "",
  endDate: "",
  isCurrentCompany: false,
};
const interviewValues = {
  subject: "",
  description: "",
  interviewType: "",
  interview_type: "",
  skills_and_level: [],
  interviewer_id: "",
  interview_date: "",
  token: "",
  requested_time_slots: [],
  time_slots: [],
};
const instructorTrainingValues = {
  topic: "",
  scheduled_time: "",
  start_time: "",
  duration: "",
  email: localStorage.getItem("email") || "",
  participants: [],
};
const recruiterInterviewValues = {
  subject: "",
  description: "",
  interview_type: "",
  skills_and_level: [],
  interviewer_id: "",
  interview_date: "",
  token: "",
  requested_time_slots: [],
  time_slots: [],
};
const awardsValues = {
  award_add_type: "",
  certificate: "",
  award_name: "",
  received_on: "",
  zip_code: "",
  city: "",
  country: "",
  trophies: [],
};
const patentsValues = {
  patent_no: "",
  assignee: "",
  status: "",
  issued_by: "",
  validity: "",
};

export {
  signInValues,
  signUpValues,
  forgotValues,
  resetValues,
  changeEmailValues,
  addNumberValues,
  otpValues,
  emailCodeVerificationValues,
  basicInfoValues,
  skillValues,
  technicalSkillsValues,
  educationValues,
  socialValues,
  experienceValues,
  awardsValues,
  patentsValues,
  interviewValues,
  professionalInfoValues,
  proExperienceValues,
  timSlotsValues,
  connectionValues,
  resumeValues,
  recruiterInterviewValues,
  requiredTokenValues,
  tenantCoProfileInfoValues,
  jobInfoValues,
  instructorTrainingValues,
};
