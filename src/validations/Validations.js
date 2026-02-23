import * as Yup from "yup";
const phoneRegExp = /^(\+91)?[56789]\d{9}$/;

const signInValidation = Yup.object().shape({
  email: Yup.string().required("Required"),
  password: Yup.string().required("Required"),
});
const resumeValidation = Yup.object().shape({
  email: Yup.string().email().required("Required"),
});

const signUpValidation = Yup.object().shape({
  name: Yup.string().required("Required"),
  email: Yup.string().email().required("Required"),
  check: Yup.string().required("Required"),
  password: Yup.string().required("Required").matches(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})/,
    "Must Contain 8 Characters, One Uppercase, One Lowercase, One Number and One Special Case Character"
  ),
});

const forgotValidation = Yup.object().shape({
  email: Yup.string().email().required("Required"),
});

const resetValidation = Yup.object().shape({
  old_password: Yup.string().required("Required"),
  new_password: Yup.string().required("Required").matches(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})/,
    "Must Contain 8 Characters, One Uppercase, One Lowercase, One Number and One Special Case Character"
  ),
});

const changeEmailValidation = Yup.object().shape({
  email: Yup.string().email().required("Required"),
});


const addNumberValidation = Yup.object().shape({
  number: Yup.string()
    .required("Required"),
  // code: Yup.string().required("Required"),
});

const emailCodeVerificationValidation = Yup.object().shape({
  password: Yup.string().required("Password is required").matches(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})/,
    "Must Contain 8 Characters, One Uppercase, One Lowercase, One Number and One Special Case Character"
  ),
  confirmPassword: Yup.string()
    .oneOf(
      [Yup.ref("password"), null],
      "Password and Confirm Password are not same"
    )
    .required("Confirm Password is required"),
});

const basicInfoValidation = Yup.object().shape({
  firstName: Yup.string().required("Required"),
  lastName: Yup.string().required("Required"),
  email: Yup.string().email().required("Required"),
  phoneNumber: Yup.string().required("Required"),
  // domain: Yup.string().required("Required"),
  // subDomain: Yup.array().min(1, "At least one item needs to be select"),
  zipCode: Yup.string().required("Required"),
  city: Yup.string().required("Required"),
  country: Yup.string().required("Required"),
  // profilePic: Yup.string().required("Required"),
});
const jobInfoValidation = Yup.object().shape({
  job_title: Yup.string().required("Required"),
  company: Yup.string().required("Required"),
  min_experience: Yup.number().required("Required"),
  max_experience: Yup.number().required("Required"),
  min_relevant_experience: Yup.number().required("Required"),
  max_relevant_experience: Yup.number().required("Required"),
  // salary_type: Yup.boolean().required("Required"),
  // min_salary: Yup.string().required("Required"),
  // max_salary: Yup.string().required("Required"),
  skill: Yup.array().min(1, "At least one item needs to be select"),
  softskills: Yup.array().min(1, "At least one item needs to be select"),
  domain: Yup.array().max(1, "One item needs to be select"),
  job_role: Yup.array().max(1, "One item needs to be select"),
  degree: Yup.array().min(1, "At least one item needs to be select"),
  responsibilities: Yup.string().required("Required"),
  job_description: Yup.string().required("Required"),
  job_type: Yup.string().required("Required"),
  positions: Yup.number().required("Required"),
  employment_type: Yup.string().required("Required"),
  notice_period: Yup.number().required("Required"),
  location: Yup.array().min(1, "At least one item needs to be select"),
  expiry_date: Yup.string().required("Required"),
  about: Yup.string().required("Required"),
  // job_activity: Yup.array().min(1, "At least one item needs to be select"),
});

const socialValidation = Yup.object().shape({
  Linkedin: Yup.string()
    .matches(
      /((https?):\/\/)?(www.)?[a-z0-9]+(\.[a-z]{2,}){1,3}(#?\/?[a-zA-Z0-9#]+)*\/?(\?[a-zA-Z0-9-_]+=[a-zA-Z0-9-%]+&?)?$/,
      'Enter correct url!'
    ),
  Facebook: Yup.string()
    .matches(
      /((https?):\/\/)?(www.)?[a-z0-9]+(\.[a-z]{2,}){1,3}(#?\/?[a-zA-Z0-9#]+)*\/?(\?[a-zA-Z0-9-_]+=[a-zA-Z0-9-%]+&?)?$/,
      'Enter correct url!'
    ),
});

const connectionValidation = Yup.object().shape({
  connection_type: Yup.string().required("Required"),
  username: Yup.string().required("Required"),
});

const technicalSkillValidation = Yup.object().shape({
  technicalSkills: Yup.array().of(
    Yup.object().shape({
      name: Yup.string().required("Required"),
      level: Yup.string().required("Required"),
      // exp: Yup.string().required("Required"),
    })
  ),
});

const skillValidation = Yup.object().shape({
  skill: Yup.array().min(1, "At least one skill needs to be select"),
});

const educationValidation = [
  Yup.object().shape({
    major: Yup.string().required("Required"),
    course: Yup.string().required("Required"),
    degree: Yup.string().required("Required"),
    otherDegree: Yup.string().when('degree', (degree) => {
      if (degree[0] === 'Other Degree') {
        return Yup.string().required("Required")
      }
    }),
    otherCourse: Yup.string().when('course', (course) => {
      if (course[0] === 'Other Course') {
        return Yup.string().required("Required")
      }
    }),
  }),
  Yup.object().shape({
    country: Yup.string().required("Required"),
    university: Yup.string().required("Required"),
    college: Yup.string().required("Required"),
    completionYear: Yup.string().required("Required"),
    otherUniversity: Yup.string().when('university', (university) => {
      if (university[0] === 'Other University') {
        return Yup.string().required("Required")
      }
    }),
    otherCollege: Yup.string().when('college', (college) => {
      if (college[0] === 'Other College') {
        return Yup.string().required("Required")
      }
    }),
  }),
  Yup.object().shape({
    resultType: Yup.string().required("Required"),
  }),
  Yup.object().shape({
    grade: Yup.string().required("Required"),
  }),
];
const experienceValidation = Yup.object().shape({
  experience: Yup.array().of(
    Yup.object().shape({
      company_name: Yup.string().required('Company name is required'),
      designation: Yup.string().required('Job title is required'),
      city: Yup.string().required('Location is required'),
      is_current_company: Yup.string().required("Required"),
      start_date: Yup.string().required("Start date is required"),
      end_date: Yup.string().when('is_current_company', (is_current_company) => {
        if (is_current_company[0] === 'false') {
          return Yup.string().required("End date is required")
        }
      })
    })
  )
});
const proExperienceValidation = [
  Yup.object().shape({
    companyName: Yup.string().required("Required"),
    designation: Yup.string().required("Required"),
  }),
  Yup.object().shape({
    isCurrentCompany: Yup.string().required("Required"),
    startDate: Yup.string().required("Required"),
    endDate: Yup.string().when('isCurrentCompany', (isCurrentCompany) => {
      if (isCurrentCompany[0] === 'false') {
        return Yup.string().required("Required")
      }
    })
  }),
];
const requiredTokenValidation = [
  Yup.object().shape({
    token_30min: Yup.string().required("Required"),
    token_45min: Yup.string().required("Required"),
    token_60min: Yup.string().required("Required"),
    token_60min_more: Yup.string().required("Required"),
    token_per_rate: Yup.string().required("Required"),
  }),
  Yup.object().shape({
    bank_name: Yup.string().required("Required"),
    bank_number: Yup.string().required("Required"),
    bank_branch: Yup.string().required("Required"),
    bank_ifsc_code: Yup.string().required("Required"),
  }),
];

const interviewValidation = [
  Yup.object().shape({
    subject: Yup.string().required("Required"),
    description: Yup.string().required("Required"),
  }),
  Yup.object().shape({
    interviewType: Yup.string().required("Required"),
  }),
  Yup.object().shape({
    skills_and_level: Yup.array().min(1).required("Required"),
  }),
  Yup.object().shape({
    interviewer_id: Yup.string().required("Required"),
  }),
  Yup.object().shape({
    interview_date: Yup.string().required("Required"),
    requested_time_slots: Yup.array().min(1).max(3).required("Required"),
  }),
];

const instuctorTrainingValidation = [
  Yup.object().shape({
    topic: Yup.string().required("Required"),
    scheduled_time: Yup.string().required("Required"),
    duration: Yup.string().required("Required"),
    participants: Yup.array().min(1).required("Required"),
    email: Yup.string().required("Required"),
  }),

];

const interviewCEPValidation = [
  Yup.object().shape({
    subject: Yup.string().required("Required"),
    description: Yup.string().required("Required"),
  }),
  Yup.object().shape({
    interviewType: Yup.string().required("Required"),
  }),
  Yup.object().shape({
    interviewer_id: Yup.string().required("Required"),
  }),
  Yup.object().shape({
    interview_date: Yup.string().required("Required"),
    requested_time_slots: Yup.array().min(1).max(3).required("Required"),
  }),
];
const interviewRecruiterValidation = [
  Yup.object().shape({
    subject: Yup.string().required("Required"),
    description: Yup.string().required("Required"),
  }),
  Yup.object().shape({
    interview_type: Yup.string().required("Required"),
  }),
  Yup.object().shape({
    interviewer_id: Yup.string().required("Required"),
  }),
  Yup.object().shape({
    interview_date: Yup.string().required("Required"),
    requested_time_slots: Yup.array().min(1).max(1).required("Required"),
  }),
];
const searchInterviewValidation = [
  Yup.object().shape({
    skills_and_level: Yup.array().min(1).required("Required"),
  }),
  Yup.object().shape({
    interview_date: Yup.string().required("Required"),
    requested_time_slots: Yup.array().min(1).max(3).required("Required"),
  }),
];

const aiInterviewValidation = [
  Yup.object().shape({
    subject: Yup.string().required("Required"),
    description: Yup.string().required("Required"),
  }),
  Yup.object().shape({
    interview_type: Yup.string().required("Required"),
  }),
  Yup.object().shape({
    interviewType: Yup.string().required("Required"),
  }),
  Yup.object().shape({
    skills_and_level: Yup.array().min(1).required("Required"),
  }),
  Yup.object().shape({
    interviewer_id: Yup.string().required("Required"),
  }),
  Yup.object().shape({
    interview_date: Yup.string().required("Required"),
    requested_time_slots: Yup.array().min(1).max(3).required("Required"),
  }),
];
const coachValidation = [
  Yup.object().shape({
    subject: Yup.string().required("Required"),
    description: Yup.string().required("Required"),
  }),
  Yup.object().shape({
    date: Yup.string().required("Required"),
    requested_time_slots: Yup.array().min(1).required("Required"),
  }),
];
const cepInterviewValidation = [
  Yup.object().shape({
    interviewer_id: Yup.string().required("Required"),
  }),
  Yup.object().shape({
    interview_date: Yup.string().required("Required"),
    requested_time_slots: Yup.array().min(1).max(3).required("Required"),
  }),
];

const awardValidation = [
  Yup.object().shape({
    award_add_type: Yup.string().required("Required"),
  }),
  Yup.object().shape({
    certificate: Yup.string().required("Required"),
    award_name: Yup.string().required("Required"),
    received_on: Yup.string().required("Required"),
  }),
  Yup.object().shape({
    zip_code: Yup.string().required("Required"),
    city: Yup.string().required("Required"),
    country: Yup.string().required("Required"),
  }),
  Yup.object().shape({
    trophies: Yup.array().min(1).required("Required"),
  }),
];
const patentValidation = [
  Yup.object().shape({
    patent_no: Yup.string().required("Required"),
    assignee: Yup.string().required("Required"),
  }),
  Yup.object().shape({
    status: Yup.string().required("Required"),
  }),
  Yup.object().shape({
    issued_by: Yup.string().required("Required"),
    validity: Yup.string().required("Required"),
  }),
];

const profileValidation = [
  Yup.object().shape({
    firstName: Yup.string().required("Required"),
    lastName: Yup.string().required("Required"),
    // title: Yup.string().required("Required"),
    // gender: Yup.string().required("Required"),
    // profilePic: Yup.string().required("Required"),
    email: Yup.string().email().required("Required"),
    phoneNumber: Yup.string().required("Required"),
    zipCode: Yup.string().required("Required"),
    city: Yup.string().required("Required"),
    country: Yup.string().required("Required"),
    // city: Yup.string().required("Required").matches(/^[A-Za-z]+$/,
    //   'Enter valid city!'
    // ),
  }),
];
const professionalProfileValidation = [
  Yup.object().shape({
    firstName: Yup.string().required("Required"),
    lastName: Yup.string().required("Required"),
    title: Yup.string().required("Required"),
    // gender: Yup.string().required("Required"),
  }),
  Yup.object().shape({
    profilePic: Yup.string().required("Required"),
  }),
  Yup.object().shape({
    email: Yup.string().email().required("Required"),
    phoneNumber: Yup.string()
      .required("Required"),
    experience: Yup.number().required("Required").min(0, "Must be a number"),
    tokens_required: Yup.number().required("Required").min(0, "Must be a number")
      .max(1000, "Number must be less than 1000"),
  }),
];

const tenantCoProfileValidation = [
  Yup.object().shape({
    first_name: Yup.string().required("Required"),
    last_name: Yup.string().required("Required"),
    title: Yup.string().required("Required"),
    gender: Yup.string().required("Required"),
    email: Yup.string().email().required("Required"),
    mobile: Yup.string().required("Required"),
  }),
];

export {
  tenantCoProfileValidation,
  aiInterviewValidation,
  cepInterviewValidation,
  signInValidation,
  signUpValidation,
  forgotValidation,
  resetValidation,
  changeEmailValidation,
  addNumberValidation,
  emailCodeVerificationValidation,
  basicInfoValidation,
  jobInfoValidation,
  technicalSkillValidation,
  skillValidation,
  educationValidation,
  experienceValidation,
  awardValidation,
  profileValidation,
  patentValidation,
  interviewValidation,
  interviewCEPValidation,
  searchInterviewValidation,
  coachValidation,
  professionalProfileValidation,
  proExperienceValidation,
  requiredTokenValidation,
  socialValidation,
  connectionValidation,
  resumeValidation,
  interviewRecruiterValidation,
  instuctorTrainingValidation,
};
