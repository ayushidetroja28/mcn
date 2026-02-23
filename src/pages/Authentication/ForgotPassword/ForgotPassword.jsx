import React, { useState } from "react";
import { Form, Formik } from "formik";
import { useNavigate } from "react-router-dom";
import { navPaths } from "../../../constants/paths";
import { apiAuth } from "../../../axiosCommon";
import {
  AuthLayout,
  ButtonComponent,
  ErrorMessageDisplay,
  Input,
  Loader,
  PageTitle,
} from "../../../components";
import { forgotValues } from "../../../constants/InitialValues";
import { forgotValidation } from "../../../validations/Validations";
import ForgotPasswordImg from "../../../assets/images/forgot_password_img.png";
import "./ForgotPassword.scss";
import { apiUrl } from "../../../constants/apiUrl";
import { toast } from "react-toastify";

const ForgotPassword = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (values) => {
    setErrorMessage(""); //Empty error message
    setIsLoading(true); // loader will display when click on submit, it will display until loader false

    // payload, which pass to API in post methods
    const payload = {
      action: "forgot",
      username: values.email,
    };

    try {
      // API call
      const response = await apiAuth.post(apiUrl.AUTH_API, payload);

      // Handling success and error based on response
      if (response?.data?.status === 200) {
        setIsLoading(false); //loader will off
        localStorage.setItem("email", values.email);
        toast.success(response?.data?.message)
        navigate(navPaths.EMAIL_CODE_VERIFICATION);
        // if (response?.data?.response?.email_verified === false) {
        //   toast.error("Please verify your email address.")
        // } else {
        //   toast.success(response?.data?.message)
        //   navigate(navPaths.EMAIL_CODE_VERIFICATION);
        // }
      } else {
        setIsLoading(false); //loader will off
        setErrorMessage(response?.data?.msg);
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
        img={ForgotPasswordImg}
        topText={`Already have an account?`}
        buttonText="SIGN IN"
        url={`/signin`}
      >
        <br />
        <br />
        <br />
        <br />
        <PageTitle title="Forgot Password" />
        <div className="lets-reset">Let’s reset your password</div>
        <br />
        <Formik
          initialValues={forgotValues}
          validationSchema={forgotValidation}
          validateOnMount
          enableReinitialize
          onSubmit={(values) => {
            handleLogin(values);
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
                  type="text"
                  name="email"
                  label="Email"
                  value={values.email}
                  onChange={handleChange}
                  {...props}
                />
                <ErrorMessageDisplay errorMessage={errorMessage} />
                <ButtonComponent
                  className="auth-submit-btn"
                  type="submit"
                  name="SUBMIT"
                  size="lg"
                  btnWidth="100%"
                />
              </Form>
            );
          }}
        </Formik>
      </AuthLayout>
    </>
  );
};

export default ForgotPassword;
