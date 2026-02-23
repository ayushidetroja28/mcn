import { Form, Formik } from "formik";
import React, { useState, useEffect } from "react";
import { Link, Navigate, useLocation, useNavigate, useParams } from "react-router-dom";

import {
  AuthLayout,
  ButtonComponent,
  ErrorMessageDisplay,
  Input,
  Loader,
  PageTitle,
  SocialIcons
} from "../../../components";

import { signUpValues } from "../../../constants/InitialValues";
import { signUpValidation } from "../../../validations/Validations";

import { apiAuth } from "../../../axiosCommon";
import { apiUrl } from "../../../constants/apiUrl";
import { imageURL } from "../../../constants/imageUrl";
import { navPaths } from "../../../constants/paths";

import { firstCap } from "../../../utils/utils";
import "./SignUp.styles.scss";
import { toast } from "react-toastify";
import { addTermsConditionAPI, getTermsConditionAPI } from "../../../services/slices/authSlice";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import TermsModal from "../../../components/Modal/TermsModal";

const SignUp = () => {
  const allowedTypes = ['candidate', 'mentor', 'coach', 'interviewer', 'recruiter', 'tenant_co_ordinator'];
  const { type } = useParams();

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isShowPassword, setShowPassword] = useState(false);
  const [userType, setUserType] = useState(type ? type : localStorage.getItem("user_type"));
  const [email, setEmail] = useState("");
  const [termData, setTermData] = useState("");
  const [modal, setModal] = useState(false);
  const [connectionCode, setConnectionCode] = useState("");
  const [tenantID, setTenantID] = useState("");
  const [role, setRole] = useState(null);
  const { termsConditionData, loading } = useSelector((state) => state.auth)

  const navigate = useNavigate();

  const location = useLocation()
  const searchParams = new URLSearchParams(location.search);
  const [ipAddress, setIPAddress] = useState('');
  const dispatch = useDispatch();

  useEffect(() => {
    if (type) {
      if (!allowedTypes.includes(type)) {
        navigate("/not-found");
      }
    } else {
      setUserType(localStorage.getItem("user_type"))
    }
  }, [type])

  useEffect(() => {
    if (location.search.includes("type=")) {
      const params = {};
      for (const [key, value] of searchParams.entries()) {
        params[key] = value;
      }
      let code = params?.code?.replaceAll("code=", "");
      let email = params?.e?.replaceAll("e=", "");
      setConnectionCode(code);
      setEmail(decodeURIComponent(email));
      signUpValues.email = email;
      setUserType("candidate");
    }
  }, [location])

  useEffect(() => {
    //signup future url for signup with tenant and role
    if (location.search.includes("tenant_id=")) {
      const params = {};
      for (const [key, value] of searchParams.entries()) {
        params[key] = value;
      }

      let tenant_id = params?.tenant_id?.replaceAll("tenant_id=", "");
      setTenantID(tenant_id);
      setRole(params?.role?.replaceAll("role=", "") || null);
    }
  }, [location])

  console.log("--------tenant_id------", tenantID)
  console.log("--------connectionCode------", connectionCode)

  useEffect(() => {
    if (localStorage.getItem("resumeEmail")) {
      setEmail(localStorage.getItem("resumeEmail"))
      signUpValues.email = localStorage.getItem("resumeEmail");
    }
  }, [])

  const updateSignup = async (values) => {
    setErrorMessage("");
    setIsLoading(true);
    const payload = {
      action: "signup",
      username: values.name,
      email: values.email,
      password: values.password,
      user_type: userType,
    };

    if (connectionCode) {
      payload.invitation_code = connectionCode;
    }
    if (tenantID) {
      payload.tenant_id = tenantID;
    } else {
      payload.tenant_id = "COMMAHCTA";
    }
    if (role) {
      payload.role = role;
    }

    try {
      const response = await apiAuth.post(apiUrl.AUTH_API, payload);
      const data = response?.data;
      if (data?.status === 200) {
        localStorage.setItem("token", data?.access_token);
        localStorage.setItem("email", values.email);
        localStorage.setItem("user_name", values.name);
        if (userType) {
          localStorage.setItem("user_type", userType);
        }
        setIsLoading(false);
        toast.success(response?.data?.message)
        // navigate(navPaths.ADD_NUMBER);
        navigate(navPaths.EMAIL_VERIFICATION);
      } else {
        setIsLoading(false);
        setErrorMessage(data?.msg?.response?.Error?.Message || data?.message || "Error from api");
      }
    } catch (error) {
      setIsLoading(false);
      setErrorMessage(error?.response?.data?.msg || error?.response?.data?.message);
      toast.error(error?.response?.data?.msg || error?.response?.data?.message);
    }
  }

  const handleSignUp = async (values) => {
    if (values.check === true) {
      if (userType) {
        if (userType === "tenant_co_ordinator") {
          if (role) {
            updateSignup(values);
          } else {
            toast.error("Without a Tenant ID and Role, you can't sign up!")
            navigate("/");
          }
        } else {
          updateSignup(values);
        }

      } else {
        toast.error("Signup as a Candidate or other relevant role.")
        navigate("/");
      }
    } else {
      toast.error("Please read Terms of Service and privacy policy!")
    }

  };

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
    termData.setFieldValue('check', true);
    setModal(false);
  }

  return (
    <>
      {(isLoading || loading) && <Loader />}
      {modal && <TermsModal modal={modal} setModal={setModal} termData={termData} clickONAccept={clickONAccept} />}
      <div className="sign-up-main">
        <AuthLayout
          img={imageURL.signUpImg}
          topText={`Already have an account?`}
          buttonText="SIGN IN"
          url={`/signin`}
        >
          <PageTitle id={`signup_as_${firstCap(userType)}`} title={`Sign Up as ${userType === "tenant_co_ordinator" ? "Tenant Coordinator" : firstCap(userType)}`} />
          <br />
          <Formik
            initialValues={signUpValues}
            validationSchema={signUpValidation}
            validateOnMount
            enableReinitialize
            onSubmit={(values) => {
              handleSignUp(values);
            }}
          >
            {(formik) => {
              const { setFieldValue, handleChange, handleSubmit, values, errors, touched } =
                formik;

              const props = {
                values,
                errors,
                touched,
              };

              return (
                <Form noValidate onSubmit={handleSubmit}>
                  <Input
                    type="text"
                    name="name"
                    label="User Name"
                    value={values.name}
                    onChange={handleChange}
                    {...props}
                  />
                  {email ? <Input
                    disabled
                    type="text"
                    name="email"
                    label="Email"
                    value={email}
                    onChange={handleChange}
                    {...props}
                  /> : <Input
                    type="text"
                    name="email"
                    label="Email"
                    value={values.email}
                    onChange={handleChange}
                    {...props}
                  />}

                  <div className="password-div">
                    <Input
                      type={isShowPassword ? "text" : "password"}
                      name="password"
                      label="Password"
                      value={values.password}
                      onChange={handleChange}
                      {...props}
                    />
                    <img
                      title={isShowPassword ? "Hide password" : "Show password"}
                      src={
                        isShowPassword
                          ? imageURL.hidePwdImg
                          : imageURL.showPwdImg
                      }
                      onClick={() => setShowPassword((prevState) => !prevState)}
                    />
                  </div>
                  <div className="d-flex">
                    <input type="checkbox" id="check" name="check" checked={values.check}
                      onChange={(e) => setFieldValue("check", true)}
                    // onChange={(e) => {
                    //   values.name ? dispatch(addTermsConditionAPI({
                    //     "tc_version": termsConditionData?.version_id || '',
                    //     "ip_address": ipAddress,
                    //     "username": values.name,
                    //     "user_type": localStorage.getItem('user_type')
                    //   })).then((res) => {
                    //     if (res?.data?.status === 200) {
                    //       setFieldValue("check", true);
                    //     }
                    //   }) : toast.error('First Enter User Name!')
                    // }} 
                    />
                    <div onClick={() => values.name ? (
                      setTermData(({ user_name: values.name, type: 'signup', version: termsConditionData?.version_id, ipAddress: ipAddress, terms: termsConditionData?.terms, setFieldValue: setFieldValue })), setModal(true)
                    ) : toast.error('First Enter User Name!')} id="signup_terms" className="terms-serive cursor-pointer">
                      Terms of Service&nbsp;
                      <span>and</span>&nbsp; Privacy Policy
                    </div>

                  </div>
                  <ErrorMessageDisplay errorMessage={errorMessage} id="signup_error" />
                  <ButtonComponent
                    id="signup_btn"
                    className="auth-submit-btn"
                    type="submit"
                    name="CREATE MY ACCOUNT"
                    size="lg"
                    btnWidth="100%"
                  />
                </Form>
              );
            }}
          </Formik>
          <SocialIcons role={role} tenantID={tenantID} userType={userType || localStorage.getItem("user_type")} connectionCode={connectionCode} />
          {/* <SocialIcons /> */}
        </AuthLayout>
      </div>
    </>
  );
};

export default SignUp;
