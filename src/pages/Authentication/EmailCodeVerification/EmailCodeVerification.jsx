import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Form, Formik } from "formik";
import OtpInput from "react-otp-input";
import { apiAuth } from "../../../axiosCommon";
import { navPaths } from "../../../constants/paths";
import {
  AuthLayout,
  ButtonComponent,
  ErrorMessageDisplay,
  Input,
  Loader,
  PageTitle,
} from "../../../components";
import { emailCodeVerificationValues } from "../../../constants/InitialValues";
import { emailCodeVerificationValidation } from "../../../validations/Validations";
import { imageURL } from "../../../constants/imageUrl";
import { apiUrl } from "../../../constants/apiUrl";
import "./EmailCodeVerification.scss";
import { toast } from "react-toastify";

const EmailCodeVerification = ({ props }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [isShowPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState("");

  const navigate = useNavigate();

  const handleVerifyCode = async (values) => {
    setErrorMessage("");
    setIsLoading(true);

    const payload = {
      username: localStorage.getItem("email"),
      action: "confirm_forgot",
      password: values.password,
      code: otp,
    };

    try {
      const response = await apiAuth.post(apiUrl.AUTH_API, payload);
      if (response?.data?.status === 200) {
        toast.success(response?.data?.message)
        setIsLoading(false);
        navigate(`/signin`);
      } else {
        setIsLoading(false);
        setErrorMessage("OTP verification failed");
      }
    } catch (error) {
      setIsLoading(false);
      setErrorMessage(error?.response?.data?.msg || error?.response?.data?.message);
      toast.error(error?.response?.data?.msg || error?.response?.data?.message);
    }
  };

  return (
    <>
      {isLoading && <Loader />}
      <AuthLayout
        img={imageURL.verifyPhoneImg}
        topText={`Already have an account?`}
        buttonText="SIGN IN"
        url={`/signin`}

      >
        <div className="">
          <br />
          <br />
          <br />
          <br />
          <PageTitle title="Verify Email Code" />
          <p className="lets-reset">6 digit OTP has been sent to you on your register email</p>
          <br />
          <br />

          <Formik
            initialValues={emailCodeVerificationValues}
            validationSchema={emailCodeVerificationValidation}
            validateOnMount
            enableReinitialize
            onSubmit={(values) => {
              handleVerifyCode(values);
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
                  <div className="otp-div">
                    <OtpInput
                      value={otp}
                      onChange={setOtp}
                      numInputs={6}
                      inputType="number"
                      renderInput={(props) => <input {...props} />}
                    />
                  </div>

                  <div className="password-div mt-4">
                    <Input
                      type={isShowPassword ? "text" : "password"}
                      name="password"
                      label="New Password"
                      value={values.password}
                      onChange={handleChange}
                      {...props}
                    />

                    <img
                      src={
                        isShowPassword
                          ? imageURL.hidePwdImg
                          : imageURL.showPwdImg
                      }
                      onClick={() => setShowPassword((prevState) => !prevState)}
                    />
                  </div>
                  <div className="password-div">
                    <Input
                      type={isShowPassword ? "text" : "password"}
                      name="confirmPassword"
                      label="Confirm New Password"
                      value={values.confirmpassword}
                      onChange={handleChange}
                      {...props}
                    />
                    <img
                      src={
                        isShowPassword
                          ? imageURL.hidePwdImg
                          : imageURL.showPwdImg
                      }
                      onClick={() => setShowPassword((prevState) => !prevState)}
                    />
                  </div>

                  <ErrorMessageDisplay errorMessage={errorMessage} />

                  <ButtonComponent
                    className="auth-submit-btn"
                    type="submit"
                    name="VERIFY"
                    size="lg"
                    btnWidth="100%"
                    disabled={otp === "" || (otp && otp.length < 6)}
                  />
                </Form>
              );
            }}
          </Formik>
        </div>
      </AuthLayout>
    </>
  );
};

export default EmailCodeVerification;
