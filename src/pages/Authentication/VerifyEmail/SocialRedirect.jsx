import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Loader } from "../../../components";
import { navPaths } from "../../../constants/paths";
import { googleSignInAPI, updateUserActivationTimeAPI } from "../../../services/slices/authSlice";
import { getCEPActions } from "../../../services/slices/cepSlice";
import { postPersonalInfo } from "../../../services/slices/personalInfoSlice";
import { setTokenInHeader } from "../../../utils/utils";
import "./VerifyPhone.styles.scss";

const SocialRedirect = () => {

  const urlParams = new URLSearchParams(window.location.search);
  const code = urlParams.get("code");

  useEffect(() => {
    if (code) {
      const codeVerifier = localStorage.getItem("code_verifier");

      exchangeCodeForTokens(code, codeVerifier);
    }
  }, [code])

  const last_path = localStorage.getItem("last_path");
  const navigate = useNavigate();
  const dispatch = useDispatch();



  const submit = (payload) => {
    if (localStorage.getItem("tenant_id")) {
      payload.tenant_id = localStorage.getItem("tenant_id");
    } else {
      payload.tenant_id = "COMMAHCTA";
    }
    if (localStorage.getItem("role")) {
      payload.role = localStorage.getItem("role");
    }
    if (localStorage.getItem("invitation_code")) {
      payload.invitation_code = localStorage.getItem("invitation_code");
    }
    dispatch(googleSignInAPI(payload)).then((res) => {
      if (res?.data?.status === 200) {
        localStorage.removeItem("invitation_code");
        localStorage.setItem("token", res?.data?.data?.google_token);
        localStorage.setItem("refresh_token", res?.data?.data?.refresh_token);
        localStorage.setItem("email", res?.data?.data?.email);
        localStorage.setItem("user_id", res?.data?.data?.user_id);
        localStorage.setItem("user_name", res?.data?.data?.user_name);
        localStorage.setItem("user_type", res?.data?.data?.user_type || "candidate");
        if (res?.data?.data?.tenant_id) {
          localStorage.setItem("tenant_id", res?.data?.data?.tenant_id);
        }
        if (res?.data?.data?.role) {
          localStorage.setItem("role", res?.data?.data?.role);
        }
        setTokenInHeader(res?.data?.data?.google_token)
        dispatch(updateUserActivationTimeAPI({ "activity": "sign_in" }))
        afterSignINOtherRedirection({ userType: res?.data?.data?.user_type || "candidate" })
      } else {
        toast.error(res?.message);
      }
    })
  }

  const afterSignINOtherRedirection = ({ userType }) => {
    if (userType === "candidate") {
      if (last_path) {
        navigate(last_path);
        localStorage.removeItem("last_path");
      } else {
        dispatch(postPersonalInfo()).then((res) => {
          let data = res?.payload?.response;
          if (data?.personal_details) {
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
          } else {
            navigate(navPaths.PERSONAL_INFO_EDIT);
          }
        });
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

  async function exchangeCodeForTokens(code, codeVerifier) {
    const clientId = process.env.REACT_APP_CLIENT_ID;
    const clientSecret = process.env.REACT_APP_CLIENT_SECRET;
    const redirectUri = `${window.location.origin}/social-redirect`;
    const tokenEndpoint = `${process.env.REACT_APP_DOMAIN}/oauth2/token`; // Replace

    const payload = new URLSearchParams();
    payload.append("grant_type", "authorization_code");
    payload.append("client_id", clientId);
    payload.append("client_secret", clientSecret); // Optional for public clients
    payload.append("redirect_uri", redirectUri);
    payload.append("code", code);
    payload.append("code_verifier", codeVerifier);

    try {
      const response = await fetch(tokenEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: payload,
      });

      if (!response.ok) {
        throw new Error(`Token request failed: ${response.statusText}`);
      }

      const data = await response.json();
      const userInfo = parseJwt(data.id_token);

      submit({
        "email": userInfo?.email,
        "username": userInfo?.[`cognito:username`],
        "user_type": localStorage.getItem("user_type") === "undefined" ? 'candidate' : (localStorage.getItem("user_type") || 'candidate'),
        "google_access_token": data?.access_token,
        "refresh_token": data?.refresh_token,
        "aws_cognito_sub": userInfo?.sub
      })
    } catch (error) {
      console.error("Error exchanging code for tokens:", error);
    }
  }

  // Helper function to decode JWT
  const parseJwt = (token) => {
    try {
      return JSON.parse(atob(token.split(".")[1]));
    } catch (e) {
      return null;
    }
  };

  return (
    <>
      <Loader />
      {/* <VerifyEmailModal/> */}
    </>
  );
};

export default SocialRedirect;
