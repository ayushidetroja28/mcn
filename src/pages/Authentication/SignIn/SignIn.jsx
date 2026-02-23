import { Form, Formik } from "formik";
import React, { useEffect, useState } from "react";
import { Link, Navigate, useLocation, useNavigate, useParams } from "react-router-dom";

import {
  AuthLayout,
  ButtonComponent,
  ErrorMessageDisplay,
  Input,
  Loader,
  PageTitle
} from "../../../components";

import { signInValues } from "../../../constants/InitialValues";
import { signInValidation } from "../../../validations/Validations";

import moment from "moment";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { apiAuth, apiUserProfile } from "../../../axiosCommon";
import TermsModal from "../../../components/Modal/TermsModal";
import SocialIcons from "../../../components/SocialIcons/SocialIcons";
import { apiUrl } from "../../../constants/apiUrl";
import { imageURL } from "../../../constants/imageUrl";
import { navPaths } from "../../../constants/paths";
import { getTermsConditionAPI, updateUserActivationTimeAPI } from "../../../services/slices/authSlice";
import { getCEPActions } from "../../../services/slices/cepSlice";
import { postPersonalInfo } from "../../../services/slices/personalInfoSlice";
import { scheduleInterviewAPI } from "../../../services/slices/sessionSlice";
import { firstCap, setTokenInHeader } from "../../../utils/utils";
import "./SignIn.styles.scss";
const { v4: uuidv4 } = require("uuid");

const SignIn = () => {
  const allowedTypes = ['candidate', 'mentor', 'coach', 'interviewer', 'recruiter', 'tenant_co_ordinator'];
  const { type } = useParams();


  const location = useLocation();
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isShowPassword, setShowPassword] = useState(false);
  // const [userType, setUserType] = useState(type ? type : localStorage.getItem("user_type"));
  const last_path = localStorage.getItem("last_path");
  const { termsConditionData, loading } = useSelector((state) => state.auth)
  const [ipAddress, setIPAddress] = useState('');
  const [termData, setTermData] = useState("");
  const [modal, setModal] = useState(false);
  const [signINResponse, setSignINResponse] = useState();

  const navigate = useNavigate();

  // useEffect(() => {
  //   if (type) {
  //     if (!allowedTypes.includes(type)) {
  //       navigate("/not-found");
  //     }
  //   } else {
  //     setUserType(localStorage.getItem("user_type"))
  //   }
  // }, [type])

  useEffect(() => {
    fetch('https://api.ipify.org?format=json')
      .then(response => response.json())
      .then(data => setIPAddress(data.ip))
      .catch(error => console.log(error))
  }, []);

  useEffect(() => {
    dispatch(getTermsConditionAPI());
  }, [])

  const clickONAccept = () => {
    setModal(false);
    setIsLoading(true);
    afterSignINOtherRedirection({ data: signINResponse });
  }

  const userSkill = (resumeSoftskill) => {
    let a = [];
    if (resumeSoftskill?.length > 0) {
      resumeSoftskill?.map((item) => {
        a.push({ name: item, level: "", experence: "" });
      })
    }
    return a?.length === 0 ? null : a;
  }

  const softSkill = (resumeSoftskill) => {
    let a = "";
    if (resumeSoftskill?.length > 0) {
      a = resumeSoftskill.join(", ")
    }
    return a?.length === 0 ? null : a.toString();
  }

  const updateProfile = async (token, resume, is_new, main_data) => {
    const data = JSON.parse(resume);
    let education = [];
    let awards = [];
    let patents = [];
    let experience = [];
    let userSkills = [];
    let softskills = "";

    let personal_details = null;
    if (data?.personalInfo) {
      personal_details = {
        "name": {
          "first_name": data?.personalInfo?.name?.split(" ")?.[0] || "",
          "last_name": data?.personalInfo?.name?.split(" ")?.[1] || "",
          "sex": data?.personalInfo?.gender || "",
          "title": data?.personalInfo?.title || "",
          "total_experience": (data?.personalInfo?.totalExperienceYears === "null" || data?.personalInfo?.totalExperienceYears === null) ? "" : data?.personalInfo?.totalExperienceYears || ""
        },
        // "address": {
        //   "zip_code": data?.personalInfo?.location?.zipCode || "",
        //   "city": data?.personalInfo?.location?.place || "",
        //   "country": data?.personalInfo?.location?.country || ""
        // }
      }
      if (data?.technicalSkills) {
        userSkills = userSkill(data?.technicalSkills)
      }
      if (data?.personalInfo?.contact) {
        localStorage.setItem("phone_number", String(data?.personalInfo?.contact).trim());
      }
    }

    if (data?.softSkills) {
      softskills = softSkill(data?.softSkills)
    }
    data?.awards?.map((item) => {
      awards.push({
        award_id: uuidv4(),
        award_add_type: "ENTER_MANUALLY",
        award_name: (item?.award_name === "null" || item?.award_name === null) ? '' : item?.award_name,
        received_on: (item?.received_on === "null" || item?.received_on === null) ? '' : (moment(item?.received_on).format('MMM yyyy') === 'Invalid date' ? '' : moment(item?.received_on).format('MMM yyyy')),
        zip_code: (item?.zip_code === "null" || item?.zip_code === null) ? '' : item?.zip_code,
        city: (item?.city === "null" || item?.city === null) ? '' : item?.city,
        country: (item?.country === "null" || item?.country === null) ? '' : item?.country,
      })
    })
    data?.patents?.map((item) => {
      patents.push({
        patent_id: uuidv4(),
        patent_no: (item?.number === "null" || item?.number === null) ? '' : item?.number,
        validity: (item?.validity === "null" || item?.validity === null) ? '' : (moment(item?.validity).format('MMM yyyy') === 'Invalid date' ? '' : moment(item?.validity).format('MMM yyyy')),
        assignee: (item?.assignee === "null" || item?.assignee === null) ? '' : item?.assignee,
        status: (item?.status === "null" || item?.status === null) ? '' : item?.status,
        issued_by: (item?.issued_by === "null" || item?.issued_by === null) ? '' : item?.issued_by,
      })
    })
    data?.education?.map((item) => {
      education.push({
        education_id: uuidv4(),
        result_type: item?.cgpa ? "GPA" : "Percentage",
        gpa: (item?.cgpa === "null" || item?.cgpa === null) ? 0 : (item?.percentage === "null" || item?.percentage === null) ? 0 : (item?.cgpa || item?.percentage || 0),
        completion_year: (item?.completionYear === "null" || item?.completionYear === null) ? "" : item?.completionYear,
        university: "Other University",
        degree: "Other Degree",
        otherUniversity: (item?.university === "null" || item?.university === null) ? "" : item?.university,
        otherDegree: (item?.degree === "null" || item?.degree === null) ? "" : item?.degree,
        major: (item?.major === "null" || item?.major === null) ? "" : item?.major,
        college: (item?.college === "null" || item?.college === null) ? "" : item?.college,
        grade: (item?.grade === "null" || item?.grade === null) ? "" : item?.grade,
      })
    })
    data?.experience?.map((item) => {
      let project = [];
      item?.projects?.map((p) => {
        project.push({
          title: (p?.name === "null" || p?.name === null) ? "" : (p?.name || ""),
          summary: (p?.description === "null" || p?.description === null) ? "" : (p?.description || ""),
          desc: (p?.description === "null" || p?.description === null) ? "" : (p?.description || ""),
          project_url: (p?.url === "null" || p?.url === null) ? "" : (p?.url || ""),
          role: (p?.role === "null" || p?.role === null) ? "" : (p?.role || ""),
        })
      })

      experience.push({
        "exp_id": uuidv4(),
        "company_name": (item?.company === "null" || item?.company === null) ? null : (item?.company || ""),
        "start_date": moment(createDateFromString(item?.startDate)).format("YYYY/MM/DD"),
        "end_date": (item?.endDate) === "Present" ? moment(new Date()).format("YYYY/MM/DD") : (item?.endDate) === "Current" ? moment(new Date()).format("YYYY/MM/DD") : (item?.endDate) === "Till Date" ? moment(new Date()).format("YYYY/MM/DD") : moment(createDateFromString(item?.endDate)).format("YYYY/MM/DD"),
        "designation": (item?.designation === "null" || item?.designation === null) ? null : (item?.designation || ""),
        "is_current_company": item?.endDate === "Present" ? 1 : item?.endDate === "Current" ? 1 : item?.endDate === "Till Date" ? 1 : 0,
        "role": (item?.role === "null" || item?.role === null) ? null : (item?.role || ""),
        "city": (item?.location?.city === "null" || item?.location?.city === null) ? "" : (item?.location?.city || ""),
        "country": (item?.location?.country === "null" || item?.location?.country === null) ? "" : (item?.location?.country || ""),
        "zip_code": (item?.location?.zipCode === "null" || item?.location?.zipCode === null) ? "" : (item?.location?.zipCode || ""),
        "projects": project,
      })
    })
    const payload = {
      educational_details: education,
      experience_details: {
        work_details: experience,
      },
      technical_skills: {
        user_skills: userSkill(data?.technicalSkill),
      },
      achievements: {
        awards: awards,
        patents: patents,
      },
      technical_skills: {
        skill: [],
        skill_experience: [],
        user_skills: userSkills,
      },
      softskills: softskills,
      personal_details: personal_details,
    };

    try {
      const res = await apiUserProfile.post(apiUrl.USER_PROFILE, payload, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data1 = res?.data;

      if (data1.statusCode === 200) {
        dispatch(
          scheduleInterviewAPI({
            path: "/interview-requests", data: {
              subject: "Resume Interview",
              description: "Resume Interview",
              interview_date: moment().format('YYYY-MM-DDTHH:mm:ss'),
              requested_time_slots: {
                "slot1": moment().format("hh:mm a") + " - " + moment().add(30, 'minutes').format("hh:mm a")
              },
              "interview_type": "resume_evaluation",
              "email": localStorage.getItem("email"),
              interviewer_id: 411
            }
          })
        ).then((scheduleRes) => {
          if (scheduleRes?.data?.statusCode === 200) {
            setIsLoading(false);
            // if (is_new === true) {
            //   localStorage.setItem("phone_number", String(main_data?.phone_number).trim() || "");
            //   navigate(navPaths.ADD_NUMBER);
            //   localStorage.setItem("resumeInterview", scheduleRes?.data?.response?.instance_id)
            // } else {
            navigate("/resume_interview/instruction/" + scheduleRes?.data?.response?.instance_id);
            // }
          } else {
            setIsLoading(false);
            scheduleRes?.data?.response && toast.error(scheduleRes?.data?.response);
          }
        });

      } else {
        setIsLoading(false);
        toast.error(data1?.msg || "Error from lambda function!")
      }
    } catch (error) {
      setIsLoading(false);
      toast.error("Error from lambda function!")
    }
  }

  const afterSignINOtherRedirection = ({ data }) => {
    const apiUserType = data?.user_type || "candidate";
    if (data?.invitation?.invitation_type) {
      // if (data?.is_new === true) {
      //   localStorage.setItem("phone_number", String(data?.phone_number).trim() || "");
      //   localStorage.setItem("invitation_type", data?.invitation?.invitation_type);
      //   data?.invitation?.extra_data && localStorage.setItem("extra_data", data?.invitation?.extra_data);
      //   setIsLoading(false);
      //   navigate(navPaths.ADD_NUMBER);
      // } else {
      localStorage.setItem("phone_number", String(data?.phone_number).trim() || "");
      if (data?.invitation?.invitation_type === "connections_request") {
        navigate("/connection/request");
      } else if (data?.invitation?.invitation_type === "survey") {
        navigate("/requested_surveys");
      } else if (data?.invitation?.invitation_type === "feedback") {
        navigate("/feedback/give");
      } else if (data?.invitation?.invitation_type === "recommendation") {
        navigate("/recommendations/give");
      } else if (data?.invitation?.invitation_type === "job_invite") {
        navigate("/jobs_pending_request");
      } else if (data?.invitation?.invitation_type === "mock_interview") {
        navigate("/mock_interview");
      } else if (data?.invitation?.invitation_type === "test_invite") {
        let id = data?.invitation?.extra_data ? JSON.parse(data?.invitation?.extra_data)?.test_id : 1
        navigate("/test/test_instructions/" + id);
      } else if (data?.invitation?.invitation_type === "sign_up" || data?.invitation?.invitation_type === "premium_plan_signup") {
        if (last_path) {
          setIsLoading(false);
          navigate(last_path);
          localStorage.removeItem("last_path");
        } else {
          candidateRedirectBasedOnProfile();
        }
      }
      // }
    } else {
      if (data?.resume_data === null || data?.resume_data?.details === '{}') {
        // if (data?.is_new === true) {
        //   localStorage.setItem("phone_number", String(data?.phone_number).trim());
        //   setIsLoading(false);
        //   navigate(navPaths.ADD_NUMBER);
        // } else {
        if (apiUserType === "candidate") {
          if (last_path) {
            setIsLoading(false);
            navigate(last_path);
            localStorage.removeItem("last_path");
          } else {
            candidateRedirectBasedOnProfile();
          }
        } else if (apiUserType === "interviewer" || apiUserType === "mentor" || apiUserType === "coach" || apiUserType === "recruiter" || apiUserType === "tenant_co_ordinator") {
          setIsLoading(false);
          if (last_path) {
            navigate(last_path);
            localStorage.removeItem("last_path");
          } else {
            navigate(navPaths.PROFESSIONAL_PERSONAL_INFO_MAIN);
          }
        }
        // }
      } else {
        if (apiUserType === "candidate") {
          updateProfile(data?.access_token, data?.resume_data?.details, data?.is_new, data);
        } else if (apiUserType === "interviewer" || apiUserType === "mentor" || apiUserType === "coach" || apiUserType === "recruiter" || apiUserType === "tenant_co_ordinator") {
          // if (data?.is_new === true) {
          //   localStorage.setItem("phone_number", String(data?.phone_number).trim());
          //   setIsLoading(false);
          //   navigate(navPaths.ADD_NUMBER);
          // } else {
          setIsLoading(false);
          if (last_path) {
            navigate(last_path);
            localStorage.removeItem("last_path");
          } else {
            navigate(navPaths.PROFESSIONAL_PERSONAL_INFO_MAIN);
          }
          // }
        }
      }
    }
  }

  const handleSignIn = async (values) => {
    setErrorMessage("");
    setIsLoading(true);

    const payload = {
      action: "signin",
      username: values.email,
      password: values.password,
      // user_type: userType,
    };

    try {
      const response = await apiAuth.post(apiUrl.AUTH_API, payload);
      const data = response.data;
      if (data.status === 200) {
        localStorage.setItem("token", data.access_token);
        localStorage.setItem("refresh_token", data.refresh_token);
        localStorage.setItem("email", data.email);
        localStorage.setItem("user_id", data.user_id);
        localStorage.setItem("user_name", data.user_name);
        localStorage.setItem("user_type", data?.user_type || "candidate");
        if (data?.tenant_id) {
          localStorage.setItem("tenant_id", data?.tenant_id);
        }
        if (data?.role) {
          localStorage.setItem("role", data?.role);
        }

        setTokenInHeader(data.access_token)
        dispatch(updateUserActivationTimeAPI({ "activity": "sign_in" }));
        if (data?.tc_version === termsConditionData?.version_id) {
          afterSignINOtherRedirection({ data: data })
        } else {
          setIsLoading(false);
          setSignINResponse(data);
          setTermData({ user_name: values.email, type: 'signin', version: termsConditionData?.version_id, ipAddress: ipAddress, terms: termsConditionData?.terms });
          setModal(true);
        }
      } else {
        setIsLoading(false);
        setErrorMessage(data?.msg || data?.message);
        toast.error(data?.msg || data?.message)
      }
    } catch (error) {
      setIsLoading(false);
      setErrorMessage(error?.response?.data?.msg || error?.response?.data?.message);
      toast.error(error?.response?.data?.msg || error?.response?.data?.message);
    }
    // if (userType) {
    // } else {
    //   toast.error("Signin as a Candidate or other relevant role.")
    //   navigate("/");
    // }

  };

  const candidateRedirectBasedOnProfile = () => {
    dispatch(postPersonalInfo()).then((res) => {
      setIsLoading(false);
      let data = res?.payload?.response;
      if (data?.personal_details?.first_name === "") {
        navigate(navPaths.PERSONAL_INFO_EDIT);
      } else {
        dispatch(getCEPActions()).then((response) => {
          let status = response.data.response;
          if (status?.onboarded === "pending") {
            if (data?.softskills?.softskills === null || data?.technical_skills?.skill === null) {
              navigate(`/profileview/personalInfo/after`);
            } else {
              navigate(`/profileview/personalInfo/all`);
            }
          } else if (status?.onboarded === "done") {
            navigate(`/cep_overview_details/${status?.cep_plan_id}`);
          }
        })
      }
    });
  }

  function createDateFromString(dateStr) {
    // Check if dateStr is in the format "MM/YYYY"
    if (/^\d{2}\/\d{4}$/.test(dateStr)) {
      // Prepend "01/" to indicate the first day of the month
      dateStr = `01/${dateStr}`;
    } else if (/^[A-Za-z]+ \d{4}$/.test(dateStr)) {
      // If the format is "Month YYYY", no changes are needed
      // JavaScript should be able to parse this directly
      // Optionally, you can prepend "01 " to set it to the first of the month
      dateStr = `01 ${dateStr}`;
    }
    // Attempt to create a Date object with the modified string
    let date = new Date(dateStr);

    // Check if the date is valid
    if (isNaN(date.getTime())) {
      return 'Invalid Date';
    } else {
      return date;
    }
  }

  return (
    <>
      {isLoading && <Loader />}
      {modal && <TermsModal modal={modal} setModal={setModal} termData={termData} clickONAccept={clickONAccept} />}
      <AuthLayout
        img={imageURL.signInImg}
        topText={`Don't have an account yet?`}
        buttonText="SIGN UP"
        url={`/signup/${localStorage.getItem("user_type")}`}
      >
        <br />
        <br />
        <PageTitle id={`signin_`} title={`Sign In`} />
        <br />

        <Formik
          initialValues={signInValues}
          validationSchema={signInValidation}
          validateOnMount
          enableReinitialize
          onSubmit={(values) => {
            handleSignIn(values);
          }}
        >
          {(formik) => {
            const { handleChange, handleSubmit, values, errors, touched } =
              formik;

            const props = {
              values,
              errors,
              touched,
            };

            return (
              <Form noValidate onSubmit={handleSubmit}>
                <Input
                  control="input"
                  type="text"
                  name="email"
                  label="Email or Phone or Username"
                  value={values.email}
                  onChange={handleChange}
                  {...props}
                />

                <div className="password-div">
                  <Input
                    control="input"
                    type={isShowPassword ? "text" : "password"}
                    name="password"
                    label="Password"
                    value={values.password}
                    onChange={handleChange}
                    {...props}
                  />

                  <img
                    src={
                      isShowPassword ? imageURL.hidePwdImg : imageURL.showPwdImg
                    }
                    onClick={() => setShowPassword((prevState) => !prevState)}
                  />
                </div>
                <Link id="signin_forgot_pwd" to={navPaths.FORGOT_PASSWORD} className="forgot-link">
                  I forgot my password
                </Link>
                <ErrorMessageDisplay errorMessage={errorMessage} id="signin_error" />
                <br />
                <ButtonComponent
                  id="signin_btn"
                  className="auth-submit-btn"
                  type="submit"
                  name="SIGN IN"
                  size="lg"
                  btnWidth="100%"
                />
                <br />
                {/* <SocialIcons /> */}
              </Form>
            );
          }}
        </Formik>
        <SocialIcons />
      </AuthLayout>
    </>
  );
};

export default SignIn;
