import React, { useState } from "react";
import { Form, Formik } from "formik";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import {
  AuthLayout,
  ButtonComponent,
  Input,
  PageTitle,
} from "../../../components";

import { resetValues } from "../../../constants/InitialValues";
import { resetValidation } from "../../../validations/Validations";

import resetImg from "../../../assets/images/resetPassword_img.png";
import showPwdImg from "../../../assets/svg/show-password.svg";
import hidePwdImg from "../../../assets/svg/hide-password.svg";
import "./ResetPassword.scss";
import { resetPasswordAPI } from "../../../services/slices/authSlice";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { navPaths } from "../../../constants/paths";


const ResetPassword = () => {
  const [isShowPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();

  const navigate = useNavigate();
  const userType = localStorage.getItem("user_type")

  const handleSubmit = (values) => {
    // console.log("resetPassword", resetPassword);
    // console.log("newPassword", newPassword);

    const payload = {
      "action": "reset",
      "token": localStorage.getItem("token"),
      "old_password": values?.old_password,
      "new_password": values?.new_password
    }
    dispatch(resetPasswordAPI(payload)).then((res) => {
      if (res?.data?.status === 200) {
        toast.success(res?.data?.message);
        navigate("/");
        // if (userType === "candidate") {
        //   navigate(navPaths.PERSONAL_INFO_MAIN);
        // } else if (userType === "interviewer" || userType === "mentor" || userType === "coach") {
        //   navigate(navPaths.PROFESSIONAL_PERSONAL_INFO_MAIN);
        // }
      }
    })

  };

  return (
    <AuthLayout
      img={resetImg}
      topText={`Already have an account?`}
      buttonText="SIGN IN"
      url={`/signin`}
    >
      <br />
      <br />
      <br />
      <PageTitle title="Reset Password" />
      <div className="lets-reset">Let’s reset your password</div>

      <br />
      <Formik
        initialValues={resetValues}
        validationSchema={resetValidation}
        validateOnMount
        enableReinitialize
        onSubmit={(values) => {
          handleSubmit(values);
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
              <div className="password-div">
                <Input
                  type={isShowPassword ? "text" : "password"}
                  name="old_password"
                  label="Old Password"
                  value={values.old_password}
                  onChange={handleChange}
                  {...props}
                />
                <img
                  title={isShowPassword ? "Hide password" : "Show password"}
                  src={isShowPassword ? hidePwdImg : showPwdImg}
                  onClick={() => setShowPassword((prevState) => !prevState)}
                />
              </div>
              <div className="password-div">
                <Input
                  type={isShowPassword ? "text" : "password"}
                  name="new_password"
                  label="New Password"
                  value={values.new_password}
                  onChange={handleChange}
                  {...props}
                />
                <img
                  title={isShowPassword ? "Hide password" : "Show password"}
                  src={isShowPassword ? hidePwdImg : showPwdImg}
                  onClick={() => setShowPassword((prevState) => !prevState)}
                />
              </div>

              <ButtonComponent
                className="auth-submit-btn"
                name="SUBMIT"
                size="lg"
                btnWidth="100%"
                onClick={handleSubmit}
              />
            </Form>
          );
        }}
      </Formik>
    </AuthLayout>
  );
};

export default ResetPassword;
