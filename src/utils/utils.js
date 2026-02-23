import axios from "axios";
import moment from "moment";
import { Row } from "reactstrap";
import { AUSTRALIA, INDIA, INDONESIA, LEVEL1, LEVEL2, LEVEL3, LEVEL4, LEVEL5, SINGAPORE, UK, USA } from "../assets";
import { api, apiInVideoSearch, apiAgent, apiAIFeature, apiAuth, apiCertification, apiConnection, apiEKSScale, apiExtract, apiFeedback, apiGamification, apiGroq, apiJD, apiManagementToken, apiMeetingOperation, apiNotification, apiPreSign, apiProctor, apiRecommendation, apiRegister, apiResumeBuilder, apiSearch, apiSession, apiTextGenerate, apiUserProfile, apiWall, apiWPMsg, assignment, calendar, cep, codeServer, feedbackByExperts, job, mcnProfileapi, project, projectIDE, submitTest, submitTrainingAPI, survey, test, testResponse, tokenAPI, trainingDiscussionAPI, uploadFilesURL, apiMockInterview, apiGeneralFeedback, apiRandomQuote } from "../axiosCommon";

export const removeSpaces = (str) => {
  return str?.replace(/\s/g, "");
};
export const toLowerCase = (str) => {
  return str?.toLowerCase();
};

export const dummyImage = (firstname, lastname, username, size, fontSize) => {
  return <div
    style={{ height: size, width: size }}
    className="my-2 text-center rounded-5 border-3 border-dark border-opacity-50 text-white border bg-primary d-flex justify-content-center align-items-center">
    <div style={{ fontSize: `${fontSize ? fontSize : ''}` }}>
      {firstname?.charAt(0)?.toUpperCase() + lastname?.charAt(0)?.toUpperCase() || username?.charAt(0)?.toUpperCase() + username?.charAt(1)?.toUpperCase() || "M"}
    </div>
  </div>
}
export const dummyImageWall = (firstname, lastname, username, size, fontSize) => {
  return <div
    style={{ height: size, width: size }}
    className="text-center rounded-5 border-3 border-dark border-opacity-50 text-white border bg-primary d-flex justify-content-center align-items-center">
    <div style={{ fontSize: `${fontSize ? fontSize : ''}` }}>
      {firstname?.charAt(0)?.toUpperCase() + lastname?.charAt(0)?.toUpperCase() || username?.charAt(0)?.toUpperCase() + username?.charAt(1)?.toUpperCase() || "M"}
    </div>
  </div>
}

export const LevelInfo = () => {
  return <Row style={{ fontSize: "13px" }}>
    <div className="d-flex mt-2">
      <div className="me-1" ><b>1. Beginner:</b></div>Basic understanding; needs guidance.
    </div>
    <div className="d-flex mt-2">
      <div className="me-1"><b>2. Novice:</b></div>Limited experience; can perform simple tasks.
    </div>
    <div className="d-flex mt-2">
      <div className="me-1"><b>3. Junior:</b></div>Familiar with fundamentals; can work with supervision.
    </div>
    <div className="d-flex mt-2">
      <div className="me-1"><b>4. Intermediate:</b></div>Solid understanding; can work independently on simple tasks.
    </div>
    <div className="d-flex mt-2">
      <div className="me-1"><b>5. Competent:</b></div>Capable of handling routine tasks; some problem-solving ability.
    </div>
    <div className="d-flex mt-2">
      <div className="me-1 d-flex"><b>6. Proficient:</b></div>Highly skilled; able to handle complex tasks with minimal supervision.
    </div>
    <div className="d-flex mt-2">
      <div className="me-1"><b>7. Advanced:</b></div>High level of expertise; able to tackle advanced problems.
    </div>
    <div className="d-flex mt-2">
      <div className="me-1"><b>8. Expert:</b></div>Deep knowledge and experience; able to guide others.
    </div>
    <div className="d-flex mt-2">
      <div className="me-1"><b>9. Master:</b></div>Recognized authority in the skill; solves very complex issues.
    </div>
    <div className="d-flex mt-2">
      <div className="me-1"><b>10. Guru:</b></div>Exceptional expertise; innovates and leads in the skill.
    </div>
  </Row>
}

export const timeDifference = (unixTimestamp) => {
  const now = Math.floor(Date.now() / 1000);
  const diffInSeconds = now - unixTimestamp;

  const secondsInMinute = 60;
  const secondsInHour = 60 * secondsInMinute;
  const secondsInDay = 24 * secondsInHour;
  const secondsInWeek = 7 * secondsInDay;
  const secondsInYear = 365 * secondsInDay;

  if (diffInSeconds >= secondsInYear) {
    const years = Math.floor(diffInSeconds / secondsInYear);
    return `${years}y`;
  } else if (diffInSeconds >= secondsInWeek) {
    const weeks = Math.floor(diffInSeconds / secondsInWeek);
    return `${weeks}w`;
  } else if (diffInSeconds >= secondsInDay) {
    const days = Math.floor(diffInSeconds / secondsInDay);
    return `${days}d`;
  } else if (diffInSeconds >= secondsInHour) {
    const hours = Math.floor(diffInSeconds / secondsInHour);
    return `${hours}h`;
  } else if (diffInSeconds >= secondsInMinute) {
    const minutes = Math.floor(diffInSeconds / secondsInMinute);
    return `${minutes}m`;
  } else {
    return `${diffInSeconds}s`;
  }
}

export const setTokenInHeader = (token) => {
  apiAIFeature.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  apiRandomQuote.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  apiAuth.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  apiEKSScale.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  apiCertification.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  apiPreSign.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  apiAgent.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  apiResumeBuilder.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  apiNotification.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  apiConnection.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  apiSearch.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  apiWall.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  apiExtract.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  apiTextGenerate.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  apiGroq.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  apiRegister.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  apiGamification.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  apiInVideoSearch.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  apiMockInterview.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  apiManagementToken.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  apiGeneralFeedback.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  apiMeetingOperation.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  apiProctor.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  apiJD.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  apiWPMsg.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  apiUserProfile.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  apiSession.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  mcnProfileapi.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  apiFeedback.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  apiRecommendation.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  survey.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  test.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  submitTest.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  testResponse.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  feedbackByExperts.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  submitTrainingAPI.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  uploadFilesURL.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  cep.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  project.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  projectIDE.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  assignment.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  job.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  calendar.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  tokenAPI.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  trainingDiscussionAPI.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  codeServer.defaults.headers.common["Authorization"] = `Bearer ${token}`;
}

export const groqQuery = (text) => (
  {
    "max_tokens": 3000,
    "messages": [{
      "role": "system",
      "content": "You are a precise resume data extractor. Extract information and return ONLY valid JSON without any additional text or explanations."
    }, {
      "role": "user", "content": `You are a precise resume data extractor. Your task is to analyze the provided resume and extract specific information into a structured JSON format. Follow these guidelines strictly:

        1. Extract data for the following fields:
        - Personal Information (name, location, contact, email, total experience)
        - Technical Skills
        - Soft Skills
        - Social Links
        - Education
        - Work Experience
        - Awards
        - Patents

        2. Use the exact key names provided in the JSON structure below.

        3. If information for a field is not found, use "null" as the value.

        4. For lists (e.g., skills, education, experience), always use an array format, even if there's only one item.

        5. Ensure all dates are in the format "YYYY/MM/DD" (e.g., "2023/02/01").

        6. For ongoing experiences or education, use "Present" as the end date.

        7. Calculate total experience in years based on the earliest start date to the current date or latest end date.

        8. For Awards:
        - Extract the full name of the award
        - Capture the exact date if available, otherwise use the year
        - Include the city and country where the award was received
        - If zip code or certificate URL is not mentioned, use null

        9. For Patents:
        - Extract the full patent number
        - Identify the status as 'Granted', 'Pending', or 'Under Review'
        - Capture the issuing authority (e.g., USPTO, EPO)
        - Include the validity year if mentioned
        - Extract the assignee name

        10. For Projects:
        - Extract projects from the work experience and also from the separate "projects" section if   available.
        - If a project is done without any company experience, extract it as a separate experience with the company name as null.
        - Extract the project name, description, and URL if available.

        11. For Education: 
        - Extract the major/specialization for each degree 
        - Include the full name of the university 
        - Extract the college name separately. If the college name isn't explicitly mentioned, use the university name as the college name 
        - Include grade information (Distinction, First class, Second Class etc.) if given.  

        12. For Work Experience: 
        - Extract the designation and role in the company 
        - Include the company's location details (city, country, zip code) if available

        13. For extracting title (salutation/honorific): - Look for standard honorifics: Mr., Mrs., Miss, Ms., Dr. - Extract ONLY these specific titles - do not extract professional designations - Check name section for prefixed titles - If no explicit title is found, set as null - Do not infer title based on gender or name - Do not include professional titles like "Software Engineer" or "Manager" Valid titles are ONLY: - Mr. - Mrs. - Miss - Ms.

        14. Be thorough and accurate in extracting all available information.

        Return the data in the following JSON structure only, without any additional text:

        {
        "personalInfo": {
            "name": "",
            "gender": "", 
            "title": "",
            "location": {
            "place": "",
            "country": "",
            "zipCode": ""
            },
            "contact": "",
            "email": "",
            "totalExperienceYears": null,
            "currentDomain": "",
            "currentSubdomain": ""
        },
        "technicalSkills": [],
        "softSkills": [],
        "socialLinks": {
            "linkedin": "",
            "github": "",
            "twitter": "",
            "other": []
        },
        "education": [
            {
            "degree": "",
            "university": "",
            "cgpa": null,
            "percentage": null,
            "completionYear": null,
            "major":"",
            "college":"",
            "grade":"",
            }
        ],
        "experience": [
            {
            "company": "",
            "designation": "",
            "role": "",
            "location": { 
                "city": "", 
                "country": "", 
                "zipCode": "" 
            },
            "startDate": "",
            "endDate": "",
            "role": "",
            "projects": [
                {
                "name": "",
                "description": "",
                "url": "",
                "role": "",
                "skillsUsed": []
                }
            ]
            }
        ],
        "awards": [
            {
            "certificate": "",
            "award_name": "",
            "received_on": "",
            "zip_code": "",
            "city": "",
            "country": ""
            }
        ],
        "patents": [
            {
            "number": "",
            "assignee": "",
            "status": "",
            "issued_by": "",
            "validity": ""
            }
        ]
        }

        Ensure the output is a valid JSON object. Double-check the structure and formatting before returning the result.

        Now, extract information from the following resume:

        Resume:
        "${text}"`
    }], "model": process.env.REACT_APP_GROQ_MODAL_PROFILE,
    "response_format": {
      "type": "json_object"
    },
    "stop": null,
    "stream": false,
    "temperature": 0.2,
    "top_p": 1
  }
)

export const groqQuestionQuery = (text) => (
  {
    "max_tokens": 3000,
    "messages": [{
      "role": "system",
      "content": "You are a precise resume data extractor. Extract information and return ONLY valid JSON without any additional text or explanations."
    }, {
      "role": "user", "content": `You are a data extractor. Extract the data from the resume and job description provided for the below fields.

                skill: Two separate lists:
                    resumeSkills: List 3-4 primary skills from the candidate's resume
                    requiredSkills: List 3-4 primary skills from the job description that are most critical for the role
                                
                questions: Generate 5 questions based primarily on the job description requirements:
                    - 1 general introduction question
                    - 4 technical questions specifically focused on the required skills from the job description
                    
                    Question structure should follow this progression:
                    1. One General Introduction Question
                    - Open-ended question to help candidate introduce themselves
                    - Example: "Can you walk us through your professional background?"

                    2. Four Technical Questions Based on Job Description Skills
                    - Focus exclusively on the required skills listed in the job description
                    - Questions should assess proficiency in the specific technologies and competencies mentioned in JD
                    - Progress from fundamental concepts to more complex scenarios
                    - Include specific technical scenarios relevant to the job requirements
                    
                    Question Generation Rules:
                    - Questions 2-5 must directly reference technologies/skills from the job description, not the resume
                    - Focus on assessing the specific technical requirements listed in the job description
                    - Ensure questions align with the seniority level indicated in the job description
                    - Include practical scenarios relevant to the industry/domain mentioned in JD
                                
                lastCompanyName: What is the name of the last company in which the candidate worked? If lastCompanyName is not found return null.
                lastProjectName: What is the name of the last project in which the candidate worked? If lastProjectName is not found return null.

                Note: Please return the response in JSON only and do not say anything else. Below is the JSON format with sample value.
                If you can't find the answer then return null.

                JSON Format:
                {
                "resumeSkills": [],
                "requiredSkills": [],
                "lastCompanyName": "",
                "lastProjectName": "",
                "questions": [
                    {
                    "question": ""
                    },
                    {
                    "question": ""
                    },
                    {
                    "question": ""
                    },
                    {
                    "question": ""
                    },
                    {
                    "question": ""
                    }
                ]
                }

                Resume:
                "${text}"`
    }], "model": process.env.REACT_APP_GROQ_MODAL_QUESTION,
    "response_format": {
      "type": "json_object"
    },
    "stop": null,
    "stream": false,
    "temperature": 0.2,
    "top_p": 1
  }
)

export const normalConfig = {
  headers: {
    'Content-Type': 'application/json',
  }
};

export const groqQueryUrl = "https://api.groq.com/openai/v1/chat/completions"
export const groqConfig = {
  headers: {
    'Authorization': `Bearer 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`
  }
};

export const PROCTOR_CLIENT_ID = "HxFKznaR"; // INSERT YOUR ID HERE!!!!
export const PROCTOR_CLIENT_SECRET = "wPgv898RDXbHPDM"; // INSERT YOUR SECRET HERE!!!!
export const HEYGEN_X_API_KEY = 'OTk2OWZlYzAwNjlmNGZlZGJiMzliMzVkY2JkZDA2MGEtMTczMjUxNzQ4NA==';

export const refreshTokenAPI = async () => {
  try {
    const response = await apiAuth.post("/user-registration", {
      username: localStorage.getItem("user_name").toLowerCase(),
      action: "refreshtoken",
      refresh_token: localStorage.getItem("refresh_token"),
    });
    if (response?.data?.status === 200) {
      localStorage.setItem("token", response?.data?.response?.access_token);
      setTokenInHeader(response?.data?.response?.access_token);
      return response?.data?.response?.access_token;
    } else {
      if (window.location.search) {
        localStorage.setItem("last_path", window.location.pathname + window.location.search);
      } else {
        localStorage.setItem("last_path", window.location.pathname);
      };
      window.location = `/signin`;

    }
    // return response;
  } catch (error) {
    if (window.location.search) {
      localStorage.setItem("last_path", window.location.pathname + window.location.search);
    } else {
      localStorage.setItem("last_path", window.location.pathname);
    };
    window.location = `/signin`;

  }
}

export const techSkill = (setSkillTree, setLoad, load, axios, id, setSubSkill) => {
  const token = localStorage.getItem("token");
  const headers = {
    headers: { Authorization: `Bearer ${token}` },
  };
  let a = [];

  axios.get(`${process.env.REACT_APP_MAIN_API}/skill?page=1&count=50${id ? `&id=${id}` : ""}`,
    headers
  ).then((res1) => {
    let newSkillTree = [];
    res1.data.response?.forEach((parentSkill) => {
      axios.get(`${process.env.REACT_APP_MAIN_API}/subskill?page=1&count=50&parent=${parentSkill.id}`,
        headers
      ).then((res) => {
        let subSkillObj = {
          value: parentSkill.skill + "_" + parentSkill.id,
          label: parentSkill.skill,
          children: [],
        };
        res.data.response?.forEach((subSkill) => {
          axios.get(`${process.env.REACT_APP_MAIN_API}/sub-subskill?page=1&count=50&parent=${subSkill.id}`, headers).then((res) => {
            const subSubSkillArray = res.data.response?.map(
              (subSubSkill) => {
                a.push({
                  value: subSubSkill.sub_subskill + "_" + subSubSkill.id,
                  label: subSubSkill.sub_subskill,
                });
                return {
                  value: subSubSkill.sub_subskill + "_" + subSubSkill.id,
                  label: subSubSkill.sub_subskill,
                };
              }
            );
            subSkillObj = JSON.parse(JSON.stringify(subSkillObj));
            let children_tmp = subSubSkillArray ? JSON.parse(JSON.stringify(subSubSkillArray)) : [];
            subSkillObj.children.push({
              value: subSkill.subskill + "_" + subSkill.id,
              label: subSkill.subskill,
              children: children_tmp,
            });
          }).then(() => {
            newSkillTree.push(JSON.parse(JSON.stringify(subSkillObj)));
            setSkillTree([...JSON.parse(JSON.stringify(newSkillTree))]);

          });
        });
      });
    });
  }).then(() => {
    console.log("done");
    setLoad(true);
  }).catch((error) => {
    console.error(error);
  });
  setSubSkill && setSubSkill(a);
}

export const countryData = (setCountry, axios) => {
  const token = localStorage.getItem("token");
  const headers = {
    headers: { Authorization: `Bearer ${token}` },
  };

  axios.get("https://ipapi.co/json/").then((res1) => {
    if (res1?.data?.country_code === "ID") {
      setCountry({ value: "ID", label: "ID", flag: INDONESIA })
    } else if (res1?.data?.country_code === "IN") {
      setCountry({ value: "IN", label: "IN", flag: INDIA })
    } else if (res1?.data?.country_code === "AU") {
      setCountry({ value: "AU", label: "AU", flag: AUSTRALIA })
    } else if (res1?.data?.country_code === "SG") {
      setCountry({ value: "SG", label: "SG", flag: SINGAPORE })
    } else if (res1?.data?.country_code === "US") {
      setCountry({ value: "US", label: "US", flag: USA })
    } else if (res1?.data?.country_code === "GB") {
      setCountry({ value: "GB", label: "UK", flag: UK })
    } else {
      setCountry({ value: "IN", label: "IN", flag: INDIA })
      // setCountry({ value: res1?.data?.country_code, label: res1?.data?.country_name })
    }

  }).catch((error) => {
    setCountry({ value: "IN", label: "IN", flag: INDIA });
    const statusCode = error?.response?.status;
    if (statusCode === 401) {
      if (window.location.search) {
        localStorage.setItem("last_path", window.location.pathname + window.location.search);
      } else {
        localStorage.setItem("last_path", window.location.pathname);
      }
      window.location = `/signin`;

    }
  });
}
export const currentCountryData = (setCode, axios) => {
  axios.get("https://ipapi.co/json/").then((res1) => {
    if (res1?.data?.country_code === "ID") {
      setCode("id");
    } else if (res1?.data?.country_code === "IN") {
      setCode("in");
    } else if (res1?.data?.country_code === "AU") {
      setCode("au");
    } else if (res1?.data?.country_code === "SG") {
      setCode("sg");
    } else if (res1?.data?.country_code === "US") {
      setCode("us");
    } else if (res1?.data?.country_code === "GB") {
      setCode("gb");
    } else {
      setCode("in");
    }

  }).catch((error) => {

  });
}

export const readFileAsync = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      resolve(event.target.result);
    };
    reader.onerror = (error) => {
      reject(error);
    };

    reader.readAsArrayBuffer(file);
  });
};

export const fileToDataUri = (image, tag) => {
  return new Promise((res) => {
    const reader = new FileReader();
    const { type, name, size } = image;
    reader.addEventListener('load', () => {
      res({
        "tag": tag,
        "filename": name,
        "filetype": type,
        "content": reader.result.split("base64,")[1]
      })
    });
    reader.readAsDataURL(image);
  })
};
export const fileToUriCandidate = (image, tag, id) => {
  return new Promise((res) => {
    const reader = new FileReader();
    const { type, name, size } = image;
    reader.addEventListener('load', () => {
      res({
        "tag": tag,
        "uuid": id,
        "filename": name,
        "filetype": type,
        "content": reader.result.split("base64,")[1]
      })
    });
    reader.readAsDataURL(image);
  })
}

export const dateToIOS = (date) => {
  const currentTime = moment().format('HH:mm:ss');
  const combinedDateTime = moment(moment(date).format('YYYY-MM-DD') + ' ' + currentTime).format('YYYY-MM-DDTHH:mm:ss');
  // console.log("--------", date, "------", combinedDateTime, "----", currentTime);

  return combinedDateTime
}

export const profileLevel = (score) => {
  if (score === 0) {
    return { level: 0, levelText: "BEGINNER" };
  } else if (score >= 1 && score <= 100) {
    return { level: 1, levelText: "BEGINNER" };
  } else if (score >= 101 && score <= 200) {
    return { level: 2, levelText: "BEGINNER" };
  } else if (score >= 201 && score <= 300) {
    return { level: 3, levelText: "INTERMEDIATE" };
  } else if (score >= 301 && score <= 400) {
    return { level: 4, levelText: "INTERMEDIATE" };
  } else if (score >= 401) {
    return { level: 5, levelText: "EXPERT" };
  } else {
    return { level: 5, levelText: "EXPERT" };
  }
};

export const profileLevelImage = (score) => {
  if (score === 0) {
    return LEVEL1;
  } else if (score >= 1 && score <= 100) {
    return LEVEL1;
  } else if (score >= 101 && score <= 200) {
    return LEVEL2;
  } else if (score >= 201 && score <= 300) {
    return LEVEL3;
  } else if (score >= 301 && score <= 400) {
    return LEVEL4;
  } else if (score >= 401) {
    return LEVEL5;
  }
};
export const profileLevelImageText = (score) => {
  if (score === 0) {
    return 'Swing to Success!';
  } else if (score >= 1 && score <= 100) {
    return 'Swing to Success!';
  } else if (score >= 101 && score <= 200) {
    return 'Charge Ahead with Honor!';
  } else if (score >= 201 && score <= 300) {
    return 'Suit Up for Greatness!';
  } else if (score >= 301 && score <= 400) {
    return 'Smash Through Challenges!';
  } else if (score >= 401) {
    return 'Power Up for Victory!';
  }
};

export const allCountryList = (setCountry) => {
  let a = [];
  axios.get("https://countriesnow.space/api/v0.1/countries").then((res1) => {
    if (res1?.data?.data?.length > 0) {
      res1?.data?.data?.map((item, index) => {
        a.push({ _id: index, optValue: item?.country, name: item?.country })
      })
      setCountry(a);
    } else {
      a.push({ _id: 0, optValue: "India", name: "India" })
      setCountry(a);
    }
  }).catch((error) => {
    a.push({ _id: 0, optValue: "India", name: "India" })
    const statusCode = error?.response?.status;
    if (statusCode === 401) {
      if (window.location.search) {
        localStorage.setItem("last_path", window.location.pathname + window.location.search);
      } else {
        localStorage.setItem("last_path", window.location.pathname);
      }
      window.location = `/signin`;

    }
    setCountry(a);
  });

};

export const firstCap = (string) => (string?.charAt(0)?.toUpperCase() + string?.slice(1))

export const candidateRoutes = () => (
  [
    { name: 'schedule_training', route: '/instructor/schedule' },
    { name: 'instructor_training', route: '/instructor-training/:id' },
    // candidate profile
    { name: "update", route: "/update" },
    { name: "about-us", route: "/about-us" },
    { name: "privacy-policy", route: "/privacy-policy" },
    { name: "plans", route: "/plans" },
    { name: "contact-us", route: "/contact-us" },
    { name: "testimonials", route: "/testimonials" },
    { name: "candidate_profile", route: "/profileview/personalInfo" },
    { name: "candidate_payment", route: "/profileview/payment/:id/:subId" },
    { name: "candidate_profile_add", route: "/profileview/personalInfo/add" },
    { name: "candidate_profile_edit", route: "/profileview/personalInfo/edit" },
    { name: "candidate_profile_after", route: "/profileview/personalInfo/after" },
    { name: "candidate_profile_all", route: "/profileview/personalInfo/all" },
    { name: "candidate_profile_profile", route: "/profileview/personalInfo/profile" },
    { name: "candidate_technicalSkills", route: "/profileview/technicalSkills" },
    { name: "candidate_technicalSkills_edit", route: "/profileview/technicalSkills/edit" },
    { name: "candidate_softSkills", route: "/profileview/softSkills" },
    { name: "candidate_softSkills_edit", route: "/profileview/softSkills/edit" },
    { name: "candidate_softSkills_add", route: "/profileview/softSkills/add" },
    { name: "candidate_experience", route: "/profileview/experience" },
    { name: "candidate_experience_add", route: "/profileview/experience/add" },
    { name: "candidate_experience_ask", route: "/profileview/experience/ask" },
    { name: "candidate_experience_edit", route: "/profileview/experience/edit/:id" },
    { name: "candidate_experience_view", route: "/profileview/experience/view/:id" },
    { name: "candidate_experience_add_record", route: "/profileview/experience/add-record" },
    { name: "candidate_awards", route: "/profileview/awards" },
    { name: "candidate_awards_add", route: "/profileview/awards/add" },
    { name: "candidate_awards_edit", route: "/profileview/awards/edit/:id" },
    { name: "candidate_awards_view", route: "/profileview/awards/view/:id" },
    { name: "candidate_awards_add_record", route: "/profileview/awards/add-record" },
    { name: "candidate_patents", route: "/profileview/patents" },
    { name: "candidate_patents_add", route: "/profileview/patents/add" },
    { name: "candidate_patents_edit", route: "/profileview/patents/edit/:id" },
    { name: "candidate_patents_view", route: "/profileview/patents/view/:id" },
    { name: "candidate_patents_add_record", route: "/profileview/patents/add-record" },
    { name: "candidate_education", route: "/profileview/education" },
    { name: "candidate_education_add", route: "/profileview/education/add" },
    { name: "candidate_education_edit", route: "/profileview/education/edit" },
    { name: "candidate_education_edit_id", route: "/profileview/education/edit/:id" },
    { name: "candidate_education_view", route: "/profileview/education/view/:id" },
    { name: "candidate_education_success", route: "/profileview/education/success" },
    { name: "candidate_education_add_record", route: "/profileview/education/add-record" },
    { name: "candidate_sociallinks", route: "/profileview/sociallinks" },
    { name: "candidate_sociallinks_edit", route: "/profileview/sociallinks/edit" },
    { name: "candidate_sociallinks_add", route: "/profileview/sociallinks/add" },
    // mcn
    { name: "mcn_overview", route: "/mcn/overView" },
    { name: "mcn_trainings", route: "/mcn/trainings" },
    { name: "mcn_tests", route: "/mcn/tests" },
    { name: "mcn_interviews", route: "/mcn/interviews" },
    { name: "mcn_projects", route: "/mcn/projects" },
    { name: "mcn_feedback", route: "/mcn/feedback" },
    { name: "mcn_assignments", route: "/mcn/assignments" },
    { name: "mcn_recommendations", route: "/mcn/recommendations" },
    { name: "job_profile", route: "/jobprofile" },
    // interview
    { name: "interview_overview", route: "/interview/overview" },
    { name: "interview_past", route: "/interview/past" },
    { name: "interview_past_details", route: "/interview/past/details/:id" },
    { name: "interview_cancelled", route: "/interview/cancelled" },
    { name: "interview_schedule", route: "/interview/schedule" },
    { name: "interview_start", route: "/interview/start/:id" },
    { name: "interview_start_ai", route: "/interview/start-ai/:id" },
    { name: "interview_call_ai", route: "/interview/call-ai/:id" },
    { name: "interview_call", route: "/interview/call/:id" },
    { name: "interview_feedback", route: "/interview/feedback/:id" },
    // mentor
    { name: "mentor_overview", route: "/mentor/overview" },
    { name: "mentor_past", route: "/mentor/past" },
    { name: "mentor_past_details", route: "/mentor/past/details/:id" },
    { name: "mentor_cancelled", route: "/mentor/cancelled" },
    { name: "mentor_schedule", route: "/mentor/schedule" },
    { name: "mentor_start", route: "/mentor/start/:id" },
    { name: "mentor_call", route: "/mentor/call/:id" },
    { name: "mentor_feedback", route: "/mentor/feedback/:id" },
    // coach
    { name: "coach_overview", route: "/coach/overview" },
    { name: "coach_past", route: "/coach/past" },
    { name: "coach_past_details", route: "/coach/past/details/:id" },
    { name: "coach_cancelled", route: "/coach/cancelled" },
    { name: "coach_schedule", route: "/coach/schedule" },
    { name: "coach_start", route: "/coach/start/:id" },
    { name: "coach_call", route: "/coach/call/:id" },
    { name: "coach_feedback", route: "/coach/feedback/:id" },
    // mock interview
    { name: "mock_interview", route: "/mock_interview" },
    // resume interview
    { name: "resume_interview", route: "/resume_interview" },
    { name: "resume_interview_component", route: "/resume_interview/component" },
    { name: "resume_interview_schedule_resume_interview", route: "/resume_interview/schedule_resume_interview" },
    { name: "resume_interview_instruction", route: "/resume_interview/instruction/:id" },
    { name: "resume_interview_interview", route: "/resume_interview/interview/:id" },
    // search
    { name: "search_trainings", route: "/search/trainings" },
    { name: "search_interviewer", route: "/search/interviewer" },
    { name: "search_mentor", route: "/search/mentor" },
    { name: "search_coach", route: "/search/coach" },
    { name: "search_assignments", route: "/search/assignments" },
    { name: "search_projects", route: "/search/projects" },
    { name: "search_tests", route: "/search/tests" },
    // explore
    { name: "explore_trainings", route: "/explore/trainings" },
    { name: "explore_interviewer", route: "/explore/interviewer" },
    { name: "explore_mentor", route: "/explore/mentor" },
    { name: "explore_coach", route: "/explore/coach" },
    { name: "explore_certification", route: "/explore/certification" },
    { name: "explore_certification_id", route: "/explore/certification/:id" },
    { name: "explore_plan_id", route: "/explore/plan/:id" },
    { name: "explore_assignments", route: "/explore/assignments" },
    { name: "explore_projects", route: "/explore/projects" },
    { name: "explore_videos", route: "/explore/videos" },
    { name: "explore_short_course", route: "/explore/short_course" },
    { name: "explore_tests", route: "/explore/tests" },
    // feedback
    { name: "feedback_overview", route: "/feedback/overview" },
    { name: "feedback_your", route: "/feedback/your" },
    { name: "feedback_your_skill", route: "/feedback/your/:skill" },
    { name: "feedback_give", route: "/feedback/give" },
    { name: "feedback_give_id", route: "/feedback/give/:id" },
    { name: "feedback_ask_feedback", route: "/feedback/your/ask-feedback" },
    // recommendations
    { name: "recommendations_overview", route: "/recommendations/overview" },
    { name: "recommendations_your", route: "/recommendations/your" },
    { name: "recommendations_give", route: "/recommendations/give" },
    { name: "recommendations_give_id", route: "/recommendations/give/:id" },
    { name: "recommendations_ask_recommendations", route: "/recommendations/your/ask-recommendations" },
    // certificate
    { name: "certificate_overview", route: "/certificate/overview" },
    { name: "certificate_overview/:id", route: "/certificate/overview/:id" },
    // connection
    { name: "connection_overview", route: "/connection/overview" },
    { name: "connection_add", route: "/connection/overview/add" },
    { name: "connection_request", route: "/connection/request" },
    // survey
    { name: "survey", route: "/survey" },
    { name: "survey_view_response", route: "/survey/view_response/:id" },
    { name: "survey_choose", route: "/survey/choose" },
    { name: "survey_create_survey", route: "/survey/create_surveys" },
    { name: "survey_create_survey_id", route: "/survey/create_surveys/:id" },
    { name: "survey_share_survey", route: "/survey/share_survey" },
    { name: "survey_share_survey_id", route: "/survey/share_survey/:id" },
    { name: "survey_templates", route: "/survey/templates" },
    { name: "survey_templates_id", route: "/survey/templates/:id" },
    { name: "survey_edit_survey", route: "/survey/edit_survey" },
    { name: "survey_edit_survey_id", route: "/survey/edit_survey/:id" },
    { name: "survey_create_surveys_create_questions", route: "/survey/create_surveys/create_questions" },
    { name: "survey_create_surveys_create_questions_id", route: "/survey/create_surveys/create_questions/:id" },
    { name: "survey_create_surveys_edit_questions_id", route: "/survey/create_surveys/edit_questions/:id" },
    { name: "survey_requested_surveys", route: "/requested_surveys" },
    { name: "survey_requested_surveys_id", route: "/requested_surveys/:id" },
    { name: "take_surveys_id", route: "/take_survey/:id" },
    // token
    { name: "token", route: "/token" },
    // badge
    { name: "badge", route: "/badge" },
    // test
    { name: "test", route: "/test" },
    { name: "test_choose", route: "/test/choose" },
    { name: "attempted_test", route: "/attempted_test" },
    { name: "test_recommended_test", route: "/test/recommended_test" },
    { name: "test_choose_skill", route: "/test/choose_skill" },
    { name: "test_instructions", route: "/test/test_instructions" },
    { name: "test_instructions_id", route: "/test/test_instructions/:id" },
    { name: "test_instructions_id_instanceId", route: "/test/test_instructions/:id/:instanceId" },
    { name: "test_list", route: "/test/test_list" },
    { name: "attempted_test_results", route: "/attempted_test/results" },
    { name: "attempted_test_results_id", route: "/attempted_test/results/:id" },
    { name: "start_skill_test", route: "/start_skill_test" },
    { name: "start_skill_test_id", route: "/start_skill_test/:id" },
    { name: "start_skill_test_instanceId", route: "/start_skill_test/:id/:instanceId" },
    { name: "start_skill_test_review", route: "/start_skill_test/test/review" },
    { name: "start_skill_test_review_id", route: "/start_skill_test/test/review/:id" },
    { name: "start_skill_test_review_instanceId", route: "/start_skill_test/test/review/:instanceId" },
    // training
    { name: "training_overview", route: "/training_overview" },
    { name: "training_overview_trainings", route: "/training_overview/trainings" },
    { name: "training_overview_regular_user", route: "/training_overview/regular_user" },
    { name: "training_overview_choose_training", route: "/training_overview/choose_training" },
    { name: "training_overview_training", route: "/training_overview/training" },
    { name: "training_overview_start", route: "/training_overview/start" },
    { name: "recommended_trainings", route: "/recommended_trainings" },
    { name: "recommended_trainings_training", route: "/recommended_trainings/training" },
    { name: "recommended_trainings_start", route: "/recommended_trainings/start" },
    { name: "recommended_trainings_feedback", route: "/recommended_trainings/feedback" },
    { name: "trainings_feedback", route: "/trainings/feedback/:id/:sectionId/:subSectionId" },
    { name: "trainings_in_progress", route: "/trainings_in_progress" },
    { name: "trainings_in_progress_resume", route: "/trainings_in_progress/resume" },
    { name: "trainings_in_progress_resume_completed", route: "/trainings_in_progress/resume_completed" },
    { name: "completed_trainings", route: "/completed_trainings" },
    { name: "meeting", route: "/meeting" },
    // project
    { name: "projects_overview", route: "/projects_overview" },
    { name: "recommended_projects", route: "/recommended_projects" },
    { name: "recommended_projects_view_project_id", route: "/recommended_projects/view_project/:id" },
    { name: "recommended_projects_view_project_id_instanceId", route: "/recommended_projects/view_project/:id/:instanceId" },
    { name: "recommended_projects_view_project_invite", route: "/recommended_projects/view_project/invite" },
    { name: "recommended_projects_view_project_submit", route: "/recommended_projects/view_project/submit" },
    { name: "recommended_projects_submitted_project_id", route: "/recommended_projects/submitted_project/:id" },
    { name: "my_projects", route: "/my_projects" },
    { name: "my_projects_view_project_id", route: "/my_projects/view_project/:id" },
    { name: "my_projects_view_project_id_instanceId", route: "/my_projects/view_project/:id/:instanceId" },
    { name: "my_projects_view_project_submit_id", route: "/my_projects/view_project/submit/:id" },
    { name: "my_projects_view_project_submit_id_instanceId", route: "/my_projects/view_project/submit/:id/:instanceId" },
    { name: "my_projects_view_project_submit_code_online_id_instanceId", route: "/my_projects/view_project/submit/code-online/:id/:instanceId" },
    { name: "my_projects_view_project_submit_draw_io_id_instanceId", route: "/my_projects/view_project/submit/draw-io/:id/:instanceId" },
    { name: "my_projects_view_project_submit_draw_io_id_instanceId_index", route: "/my_projects/view_project/submit/draw-io/:id/:instanceId/:index" },
    { name: "my_projects_view_project_submit_doucment_id_instanceId", route: "/my_projects/view_project/submit/document/:id/:instanceId" },
    { name: "my_projects_view_project_submit_document_id_instanceId_index", route: "/my_projects/view_project/submit/document/:id/:instanceId/:index" },
    { name: "my_projects_submitted_project_id", route: "/my_projects/submitted_project/:id" },
    { name: "my_projects_past_submitted_project_id", route: "/my_projects/past_submitted_project/:id" },
    { name: "my_projects_submitted_group_project", route: "/my_projects/submitted_group_project" },
    // project
    { name: "assignment_overview", route: "/assignment_overview" },
    { name: "recommended_assignments", route: "/recommended_assignments" },
    { name: "recommended_assignments_view_assignment_id", route: "/recommended_assignments/view_assignment/:id" },
    { name: "recommended_assignments_view_assignment_id_instanceId", route: "/recommended_assignments/view_assignment/:id/:instanceId" },
    { name: "recommended_assignments_view_assignment_invite", route: "/recommended_assignments/view_assignment/invite" },
    { name: "recommended_assignments_view_assignment_submit", route: "/recommended_assignments/view_assignment/submit" },
    { name: "recommended_assignments_submitted_assignment_id", route: "/recommended_assignments/submitted_assignment/:id" },
    { name: "my_assignments", route: "/my_assignments" },
    { name: "my_assignments_view_assignment_id", route: "/my_assignments/view_assignment/:id" },
    { name: "my_assignments_view_assignment_id_instanceId", route: "/my_assignments/view_assignment/:id/:instanceId" },
    { name: "my_assignments_view_assignment_submit_id", route: "/my_assignments/view_assignment/submit/:id" },
    { name: "my_assignments_view_assignment_submit_id_instanceId", route: "/my_assignments/view_assignment/submit/:id/:instanceId" },
    { name: "my_assignments_view_assignment_submit_code_online_id_instanceId", route: "/my_assignments/view_assignment/submit/code-online/:id/:instanceId" },
    { name: "my_assignments_view_assignment_submit_draw_io_id_instanceId", route: "/my_assignments/view_assignment/submit/draw-io/:id/:instanceId" },
    { name: "my_assignments_view_assignment_submit_draw_io_id_instanceId_index", route: "/my_assignments/view_assignment/submit/draw-io/:id/:instanceId/:index" },
    { name: "my_assignments_view_assignment_submit_document_id_instanceId", route: "/my_assignments/view_assignment/submit/document/:id/:instanceId" },
    { name: "my_assignments_view_assignment_submit_document_id_instanceId_index", route: "/my_assignments/view_assignment/submit/document/:id/:instanceId/:index" },
    { name: "my_assignments_submitted_assignment_id", route: "/my_assignments/submitted_assignment/:id" },
    { name: "my_assignments_past_submitted_assignment_id", route: "/my_assignments/past_submitted_assignment/:id" },
    { name: "my_assignments_submitted_group_assignment", route: "/my_assignments/submitted_group_assignment" },
    // suggestion
    { name: "suggestion_overview", route: "/suggestion_overview" },
    { name: "suggested_tests", route: "/suggested_tests" },
    { name: "suggested_trainings", route: "/suggested_trainings" },
    { name: "suggested_inteview", route: "/suggested_inteview" },
    { name: "suggested_coachings", route: "/suggested_coachings" },
    { name: "suggested_mentoring", route: "/suggested_mentoring" },
    { name: "suggested_projects", route: "/suggested_projects" },
    { name: "suggested_assignments", route: "/suggested_assignments" },
    // feedback by experts
    { name: "feedback_by_experts", route: "/feedback_by_experts" },
    { name: "feedback_tests", route: "/feedback_tests" },
    { name: "feedback_trainings", route: "/feedback_trainings" },
    { name: "feedback_inteview", route: "/feedback_inteview" },
    { name: "feedback_coachings", route: "/feedback_coachings" },
    { name: "feedback_mentoring", route: "/feedback_mentoring" },
    { name: "feedback_projects", route: "/feedback_projects" },
    { name: "feedback_assignments", route: "/feedback_assignments" },
    // cep
    { name: "cep_career_goals", route: "/cep_career_goals" },
    { name: "cep_ultimate_goal", route: "/cep_ultimate_goal" },
    { name: "cep_time_commitment", route: "/cep_time_commitment" },
    { name: "cep_test_generation", route: "/cep_test_generation" },
    { name: "cep_test_results", route: "/cep_test_results" },
    { name: "schedule", route: "/schedule" },
    { name: "cep_detailed_results", route: "/cep_detailed_results" },
    { name: "cep_overview", route: "/cep_overview" },
    { name: "cep_overview_details_id", route: "/cep_overview_details/:id" },
    { name: "cep_trainings", route: "/cep_trainings" },
    { name: "cep_trainings_details", route: "/cep_trainings/details" },
    { name: "cep_interview", route: "/cep_interview" },
    { name: "cep_interview_details", route: "/cep_interview/details" },
    { name: "cep_tests", route: "/cep_tests" },
    { name: "cep_tests_details", route: "/cep_tests/details" },
    { name: "cep_mentoring", route: "/cep_mentoring" },
    { name: "cep_mentoring_details", route: "/cep_mentoring/details" },
    { name: "cep_coachings", route: "/cep_coachings" },
    { name: "cep_coachings_details", route: "/cep_coachings/details" },
    { name: "cep_projects", route: "/cep_projects" },
    { name: "cep_projects_details", route: "/cep_projects/details" },
    { name: "cep_assignments", route: "/cep_assignments" },
    { name: "cep_assignments_details", route: "/cep_assignments/details" },
    // job
    { name: "jobs_overview", route: "/jobs_overview" },
    { name: "jobs_overview_job_change", route: "/jobs_overview/job_change" },
    { name: "jobs_overview_relocate", route: "/jobs_overview/relocate" },
    { name: "jobs_overview_notice_period", route: "/jobs_overview/notice_period" },
    { name: "jobs_overview_ctc", route: "/jobs_overview/ctc" },
    { name: "jobs_overview_reason_for_change", route: "/jobs_overview/reason_for_change" },
    { name: "jobs_overview_job_type_1", route: "/jobs_overview/job_type_1" },
    { name: "jobs_overview_job_type_2", route: "/jobs_overview/job_type_2" },
    { name: "jobs_recommended", route: "/jobs_recommended" },
    { name: "jobs_recommended_view_details", route: "/jobs_recommended/view_details" },
    { name: "jobs_recommended_view_details_id", route: "/jobs_recommended/view_details/:id" },
    { name: "jobs_applied", route: "/jobs_applied" },
    { name: "jobs_applied_view_details", route: "/jobs_applied/view_details" },
    { name: "jobs_applied_view_details_id", route: "/jobs_applied/view_details/:id" },
    { name: "jobs_saved", route: "/jobs_saved" },
    { name: "jobs_saved_view_details", route: "/jobs_saved/view_details" },
    { name: "jobs_saved_view_details_id", route: "/jobs_saved/view_details/:id" },
    { name: "jobs_messages", route: "/jobs_messages" },
    { name: "jobs_pending_request", route: "/jobs_pending_request" },
    { name: "jobs_pending_request_id", route: "/jobs_pending_request/:id/:job_id" },
    // calender
    { name: "activity_calendar", route: "/activity_calendar" },
    // dashboard
    { name: "dashboard", route: "/dashboard" },
    // report_issue
    { name: "report_issue", route: "/report_issue" },
  ]
)

// export const professionalRoutes = () => (
//   [
//     // professional profile
//     { name: "professional", route: "/professional" },
//     { name: "professional_personalInfo", route: "/professional/personalInfo" },
//     { name: "professional_personalInfo_edit", route: "/professional/personalInfo/edit" },
//     { name: "professional_personalInfo_add", route: "/professional/personalInfo/add" },
//     { name: "professional_technicalSkills", route: "/professional/technicalSkills" },
//     { name: "professional_technicalSkills_edit", route: "/professional/technicalSkills/edit" },
//     { name: "professional_softSkills", route: "/professional/softSkills" },
//     { name: "professional_softSkills_edit", route: "/professional/softSkills/edit" },
//     { name: "professional_experience", route: "/professional/experience" },
//     { name: "professional_experience_add", route: "/professional/experience/add" },
//     { name: "professional_experience_edit_id", route: "/professional/experience/edit/:id" },
//     { name: "professional_experience_view_id", route: "/professional/experience/view/:id" },
//     { name: "professional_experience_add-record", route: "/professional/experience/add-record" },
//     { name: "professional_timeSlot", route: "/professional/timeSlot" },
//     { name: "professional_timeSlot_edit", route: "/professional/timeSlot/edit" },
//   ]
// )

export const interviewerRoutes = () => (
  [
    { name: 'schedule_training', route: '/instructor/schedule' },
    // professional profile
    { name: "update", route: "/update" },
    { name: "about-us", route: "/about-us" },
    { name: "privacy-policy", route: "/privacy-policy" },
    { name: "plans", route: "/plans" },
    { name: "contact-us", route: "/contact-us" },
    { name: "testimonials", route: "/testimonials" },
    { name: "professional", route: "/professional" },
    { name: "professional_personalInfo", route: "/professional/personalInfo" },
    { name: "professional_personalInfo_edit", route: "/professional/personalInfo/edit" },
    { name: "professional_personalInfo_add", route: "/professional/personalInfo/add" },
    { name: "professional_technicalSkills", route: "/professional/technicalSkills" },
    { name: "professional_technicalSkills_edit", route: "/professional/technicalSkills/edit" },
    { name: "professional_softSkills", route: "/professional/softSkills" },
    { name: "professional_softSkills_edit", route: "/professional/softSkills/edit" },
    { name: "professional_experience", route: "/professional/experience" },
    { name: "professional_experience_add", route: "/professional/experience/add" },
    { name: "professional_experience_edit_id", route: "/professional/experience/edit/:id" },
    { name: "professional_experience_view_id", route: "/professional/experience/view/:id" },
    { name: "professional_experience_add-record", route: "/professional/experience/add-record" },
    { name: "professional_token", route: "/professional/token" },
    { name: "professional_token_edit", route: "/professional/token/edit" },
    { name: "professional_timeSlot", route: "/professional/timeSlot" },
    { name: "professional_timeSlot_edit", route: "/professional/timeSlot/edit" },
    // interview
    { name: "pro_interview_question_bank", route: "/pro/interview/question-bank" },
    { name: "pro_interview_question_bank_add", route: "/pro/interview/question-bank/add" },
    { name: "pro_interview_question_bank_update", route: "/pro/interview/question-bank/edit/:id" },
    { name: "pro_interview_pending", route: "/pro/interview/pending" },
    { name: "pro_interview_cancelled", route: "/pro/interview/cancelled" },
    { name: "pro_interview_upcoming", route: "/pro/interview/upcoming" },
    { name: "pro_interview_past", route: "/pro/interview/past" },
    { name: "pro_interview_past_details", route: "/pro/interview/past/details/:id" },
    { name: "pro_interview_cep", route: "/pro/interview/cep" },
    { name: "pro_interview_cep_id", route: "/pro/interview/cep/:id" },
    // token
    { name: "token", route: "/token" },

    { name: "interview_start", route: "/interview/start/:id" },
    { name: "interview_call", route: "/interview/call/:id" },
    { name: "interview_feedback", route: "/interview/feedback/:id" },
  ]
)
export const mentorRoutes = () => (
  [
    { name: 'schedule_training', route: '/instructor/schedule' },
    // professional profile
    { name: "update", route: "/update" },
    { name: "about-us", route: "/about-us" },
    { name: "privacy-policy", route: "/privacy-policy" },
    { name: "plans", route: "/plans" },
    { name: "contact-us", route: "/contact-us" },
    { name: "testimonials", route: "/testimonials" },
    { name: "professional", route: "/professional" },
    { name: "professional_personalInfo", route: "/professional/personalInfo" },
    { name: "professional_personalInfo_edit", route: "/professional/personalInfo/edit" },
    { name: "professional_personalInfo_add", route: "/professional/personalInfo/add" },
    { name: "professional_technicalSkills", route: "/professional/technicalSkills" },
    { name: "professional_technicalSkills_edit", route: "/professional/technicalSkills/edit" },
    { name: "professional_softSkills", route: "/professional/softSkills" },
    { name: "professional_softSkills_edit", route: "/professional/softSkills/edit" },
    { name: "professional_experience", route: "/professional/experience" },
    { name: "professional_experience_add", route: "/professional/experience/add" },
    { name: "professional_experience_edit_id", route: "/professional/experience/edit/:id" },
    { name: "professional_experience_view_id", route: "/professional/experience/view/:id" },
    { name: "professional_experience_add-record", route: "/professional/experience/add-record" },
    { name: "professional_token", route: "/professional/token" },
    { name: "professional_token_edit", route: "/professional/token/edit" },
    { name: "professional_timeSlot", route: "/professional/timeSlot" },
    { name: "professional_timeSlot_edit", route: "/professional/timeSlot/edit" },
    // mentor
    { name: "pro_mentor_pending", route: "/pro/mentor/pending" },
    { name: "pro_mentor_cancelled", route: "/pro/mentor/cancelled" },
    { name: "pro_mentor_upcoming", route: "/pro/mentor/upcoming" },
    { name: "pro_mentor_past", route: "/pro/mentor/past" },
    { name: "pro_mentor_past_details", route: "/pro/mentor/past/details/:id" },
    { name: "pro_mentor_cep", route: "/pro/mentor/cep" },
    { name: "pro_mentor_cep_id", route: "/pro/mentor/cep/:id" },
    // token
    { name: "token", route: "/token" },
    { name: "mentor_start", route: "/mentor/start/:id" },
    { name: "mentor_call", route: "/mentor/call/:id" },
    { name: "mentor_feedback", route: "/mentor/feedback/:id" },
  ]
)
export const coachRoutes = () => (
  [
    { name: 'schedule_training', route: '/instructor/schedule' },
    // professional profile
    { name: "update", route: "/update" },
    { name: "about-us", route: "/about-us" },
    { name: "privacy-policy", route: "/privacy-policy" },
    { name: "plans", route: "/plans" },
    { name: "contact-us", route: "/contact-us" },
    { name: "testimonials", route: "/testimonials" },
    { name: "professional", route: "/professional" },
    { name: "professional_personalInfo", route: "/professional/personalInfo" },
    { name: "professional_personalInfo_edit", route: "/professional/personalInfo/edit" },
    { name: "professional_personalInfo_add", route: "/professional/personalInfo/add" },
    { name: "professional_technicalSkills", route: "/professional/technicalSkills" },
    { name: "professional_technicalSkills_edit", route: "/professional/technicalSkills/edit" },
    { name: "professional_softSkills", route: "/professional/softSkills" },
    { name: "professional_softSkills_edit", route: "/professional/softSkills/edit" },
    { name: "professional_experience", route: "/professional/experience" },
    { name: "professional_experience_add", route: "/professional/experience/add" },
    { name: "professional_experience_edit_id", route: "/professional/experience/edit/:id" },
    { name: "professional_experience_view_id", route: "/professional/experience/view/:id" },
    { name: "professional_experience_add-record", route: "/professional/experience/add-record" },
    { name: "professional_token", route: "/professional/token" },
    { name: "professional_token_edit", route: "/professional/token/edit" },
    { name: "professional_timeSlot", route: "/professional/timeSlot" },
    { name: "professional_timeSlot_edit", route: "/professional/timeSlot/edit" },
    // coach
    { name: "pro_coach_pending", route: "/pro/coach/pending" },
    { name: "pro_coach_cancelled", route: "/pro/coach/cancelled" },
    { name: "pro_coach_upcoming", route: "/pro/coach/upcoming" },
    { name: "pro_coach_past", route: "/pro/coach/past" },
    { name: "pro_coach_past_details", route: "/pro/coach/past/details/:id" },
    { name: "pro_coach_cep", route: "/pro/coach/cep" },
    { name: "pro_coach_cep_id", route: "/pro/coach/cep/:id" },
    // token
    { name: "token", route: "/token" },
    { name: "coach_start", route: "/coach/start/:id" },
    { name: "coach_call", route: "/coach/call/:id" },
    { name: "coach_feedback", route: "/coach/feedback/:id" },
  ]
)
export const coordinatorRoutes = () => (
  [
    { name: 'schedule_training', route: '/instructor/schedule' },
    // professional profile
    { name: "update", route: "/update" },
    { name: "about-us", route: "/about-us" },
    { name: "privacy-policy", route: "/privacy-policy" },
    { name: "plans", route: "/plans" },
    { name: "contact-us", route: "/contact-us" },
    { name: "testimonials", route: "/testimonials" },
    { name: "professional", route: "/professional" },
    { name: "professional_tenant_profile", route: "/professional/personalInfo" },
    { name: "professional_tenant_profile_edit", route: "/professional/personalInfo/edit" },
    { name: "professional_tenant_profile_add", route: "/professional/personalInfo/add" },
    { name: "professional_activity", route: "/professional/activity" },
  ]
)
export const recruiterRoutes = () => (
  [
    { name: 'schedule_training', route: '/instructor/schedule' },
    // professional profile
    { name: "update", route: "/update" },
    { name: "about-us", route: "/about-us" },
    { name: "privacy-policy", route: "/privacy-policy" },
    { name: "plans", route: "/plans" },
    { name: "contact-us", route: "/contact-us" },
    { name: "testimonials", route: "/testimonials" },
    { name: "professional", route: "/professional" },
    { name: "professional_personalInfo", route: "/professional/personalInfo" },
    { name: "professional_personalInfo_edit", route: "/professional/personalInfo/edit" },
    { name: "professional_personalInfo_add", route: "/professional/personalInfo/add" },
    { name: "professional_technicalSkills", route: "/professional/technicalSkills" },
    { name: "professional_technicalSkills_edit", route: "/professional/technicalSkills/edit" },
    { name: "professional_softSkills", route: "/professional/softSkills" },
    { name: "professional_softSkills_edit", route: "/professional/softSkills/edit" },
    { name: "professional_experience", route: "/professional/experience" },
    { name: "professional_experience_add", route: "/professional/experience/add" },
    { name: "professional_experience_edit_id", route: "/professional/experience/edit/:id" },
    { name: "professional_experience_view_id", route: "/professional/experience/view/:id" },
    { name: "professional_experience_add-record", route: "/professional/experience/add-record" },
    { name: "professional_token", route: "/professional/token" },
    { name: "professional_token_edit", route: "/professional/token/edit" },
    { name: "professional_timeSlot", route: "/professional/timeSlot" },
    { name: "professional_timeSlot_edit", route: "/professional/timeSlot/edit" },
    // token
    { name: "token", route: "/token" },
    // recruiter
    { name: "create_job", route: "/create_job" },
    { name: "update_job", route: "/update_job/:id" },
    { name: "create_job_salary_expectations", route: "/create_job/salary_expectations" },
    { name: "create_job_set_skill", route: "/create_job/set_skill" },
    { name: "create_job_set_domain", route: "/create_job/set_domain" },
    { name: "create_job_set_role", route: "/create_job/set_role" },
    { name: "create_job_set_soft_skills", route: "/create_job/set_soft_skills" },
    { name: "create_job_set_degree", route: "/create_job/set_degree" },
    { name: "create_job_set_responsibilities", route: "/create_job/set_responsibilities" },
    { name: "create_job_job_description", route: "/create_job/job_description" },
    { name: "create_job_job_details", route: "/create_job/job_details" },
    { name: "create_job_about_company", route: "/create_job/about_company" },
    { name: "create_job_activity", route: "/create_job/job_activity" },
    { name: "my_jobs", route: "/my_jobs" },
    { name: "my_jobs_view_job_id", route: "/my_jobs/view_job/:id" },
    { name: "match_candidate", route: "/match_candidate/:id" },
    { name: "match_candidate_id", route: "/match_candidate/candidate/:id" },
    { name: "match_candidate_user_activity_id", route: "/match_candidate/user_activity/:id" },
    { name: "match_candidate_exam_activity_id", route: "/match_candidate/exam_activity/:id/:job_id" },
    { name: "match_candidate_exam_activity_project_id", route: "/match_candidate/exam_activity/project/:id" },
    { name: "match_candidate_exam_activity_assignment_id", route: "/match_candidate/exam_activity/assignment/:id" },
    { name: "match_candidate_exam_activity_test_id", route: "/match_candidate/exam_activity/test/:id" },
    { name: "match_candidate_exam_activity_interview_id", route: "/match_candidate/exam_activity/interview/:id" },
    { name: "match_candidate_exam_activity_mentor_id", route: "/match_candidate/exam_activity/mentor/:id" },
    { name: "match_candidate_exam_activity_coach_id", route: "/match_candidate/exam_activity/coach/:id" },
    { name: "match_candidate_schedule_id", route: "/match_candidate/schedule/:id/:job_id" },
  ]
)
