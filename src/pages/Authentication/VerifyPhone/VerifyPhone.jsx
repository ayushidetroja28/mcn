import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import OtpInput from "react-otp-input";

import {
  AuthLayout,
  ButtonComponent,
  ErrorMessageDisplay,
  Loader,
  PageTitle,
} from "../../../components";

import { navPaths } from "../../../constants/paths";
import { imageURL } from "../../../constants/imageUrl";
import { apiAuth } from "../../../axiosCommon";
import { apiUrl } from "../../../constants/apiUrl";
import "./VerifyPhone.styles.scss";
import { useDispatch } from "react-redux";
import { resendAPI, verifyPhoneAPI } from "../../../services/slices/authSlice";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import Countdown from "react-countdown";
import { postPersonalInfo } from "../../../services/slices/personalInfoSlice";
import { getCEPActions } from "../../../services/slices/cepSlice";

const VerifyPhone = () => {
  const [buttonDisable, setButtonDisable] = useState(true);

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [otp, setOtp] = useState("");
  const userType = localStorage.getItem("user_type");
  const last_path = localStorage.getItem("last_path");

  const { loading } = useSelector((state) => state.auth)


  const navigate = useNavigate();
  const dispatch = useDispatch();

  const resendClick = () => {
    dispatch(resendAPI({
      "action": "resend",
      "username": localStorage.getItem("user_name")
    })).then((res) => {
      if (res?.data?.status === 200) {
        setButtonDisable(true);
        toast.success(res?.data?.message);
      }
    })
  }

  const handleVerifyNumber = async (values) => {
    setErrorMessage("");
    setIsLoading(true);

    const payload = {
      attribute: "phone_number",
      token: localStorage.getItem("token"),
      action: "verify",
      code: otp,
    };


    dispatch(verifyPhoneAPI(payload)).then((res) => {
      if (res?.data?.success === 200) {
        toast.success(res?.data?.msg);
        setIsLoading(false);
        // localStorage.setItem("token", "");
        if (localStorage.getItem("invitation_type") === "connections_request") {
          navigate("/connection/request");
          localStorage.removeItem("invitation_type");
        } else if (localStorage.getItem("invitation_type") === "survey") {
          navigate("/requested_surveys");
          localStorage.removeItem("invitation_type");
        } else if (localStorage.getItem("invitation_type") === "feedback") {
          navigate("/feedback/give");
          localStorage.removeItem("invitation_type");
        } else if (localStorage.getItem("invitation_type") === "recommendation") {
          navigate("/recommendations/give");
          localStorage.removeItem("invitation_type");
        } else if (localStorage.getItem("invitation_type") === "job_invite") {
          navigate("/jobs_pending_request");
          localStorage.removeItem("invitation_type");
        } else if (localStorage.getItem("invitation_type") === "mock_interview") {
          navigate("/mock_interview");
          localStorage.removeItem("invitation_type");

        } else if (localStorage.getItem("invitation_type") === "test_invite") {
          let id = localStorage.getItem("extra_data") ? JSON.parse(localStorage.getItem("extra_data"))?.test_id : 1
          navigate("/test/test_instructions/" + id);
          localStorage.removeItem("invitation_type");
          localStorage.removeItem("extra_data");
        } else {
          if (userType === "candidate") {
            if (localStorage.getItem("resumeInterview")) {
              navigate("/resume_interview/instruction/" + localStorage.getItem("resumeInterview"));
              localStorage.removeItem("resumeInterview");
              localStorage.removeItem("resumeEmail");
            } else {
              if (last_path) {
                navigate(last_path);
                localStorage.removeItem("last_path");
              } else {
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
            }
          } else if (userType === "interviewer" || userType === "mentor" || userType === "coach" || userType === "recruiter" || userType === "tenant_co_ordinator") {
            if (last_path) {
              navigate(last_path);
              localStorage.removeItem("last_path");
            } else {
              navigate(navPaths.PROFESSIONAL_PERSONAL_INFO_MAIN);
            }
          }
        }
      } else {
        setIsLoading(false);
        setErrorMessage(res?.data?.msg);
      }
    })

    // const response = await apiAuth.post(apiUrl.AUTH_API, payload);
    // const data = response.data;

    // if (data.success === 200) {
    //   alert("phone_number is verified successfully.");
    //   setIsLoading(false);
    //   localStorage.setItem("token", "");
    //   navigate(navPaths.SIGN_IN);
    // } else {
    //   setIsLoading(false);
    //   setErrorMessage(data.msg);
    // }
  };

  const renderer = ({ hours, minutes, seconds, completed }) => {
    if (!completed) {
      // Render a completed state
      return <span>{minutes}:{seconds}</span>;
    }
  };

  return (
    <>
      {isLoading && <Loader />}
      {loading && <Loader />}
      <AuthLayout
        img={imageURL.verifyPhoneImg}
        topText={`Already have an account?`}
        buttonText="SIGN IN"
        url={`/signin`}
      >
        <br />
        <br />
        <br />
        <br />
        <div className="otp-div">
          <PageTitle title="Verify Phone Number" />
          <p className="lets-reset"> 6 digit otp has been sent to you on your phone number</p>
          <br />
          <OtpInput
            value={otp}
            onChange={setOtp}
            numInputs={6}
            inputType="number"
            renderInput={(props) => <input {...props} />}
          />
          <ErrorMessageDisplay errorMessage={errorMessage} />
          <ButtonComponent
            className="auth-submit-btn"
            type="submit"
            name="VERIFY"
            size="lg"
            btnWidth="100%"
            onClick={handleVerifyNumber}
            disabled={otp === "" || (otp && otp.length < 6)}
          />
          <div className="d-flex justify-content-between">
            {buttonDisable ? <Countdown autoStart={true} date={Date.now() + 30000} onComplete={() => setButtonDisable(false)}>
            </Countdown> : <a href="#" className="change-email" onClick={() => resendClick()}>
              Resend?
            </a>}

            <a href="#" className="change-email" onClick={() => navigate(navPaths.ADD_NUMBER)}>
              Change the phone number?
            </a>
          </div>
        </div>
      </AuthLayout>
    </>
  );
};

export default VerifyPhone;
