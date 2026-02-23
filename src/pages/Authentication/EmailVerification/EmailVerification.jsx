import React, { useState } from "react";
import { Form, Formik } from "formik";
import { AuthLayout, ButtonComponent, Loader, PageTitle } from "../../../components";
import EmailVerificationImg from "../../../assets/images/email_verification_img.png";
import "./EmailVerification.scss";
import { useNavigate } from "react-router";
import { navPaths } from "../../../constants/paths";
import { useDispatch } from "react-redux";
import { resendAPI } from "../../../services/slices/authSlice";
import { toast } from "react-toastify";
import Countdown from "react-countdown";
import { useSelector } from "react-redux";

const EmailVerification = () => {

  const [buttonDisable, setButtonDisable] = useState(true);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { loading } = useSelector((state) => state.auth)

  const handleSubmitData = () => {
    dispatch(resendAPI({
      "action": "resend",
      "username": localStorage.getItem("user_name")
    })).then((res) => {
      if (res?.data?.status === 200) {
        setButtonDisable(true);
        toast.success(res?.data?.message);
      } else {
        setButtonDisable(true);
        toast.error(res?.data?.msg || res?.data?.message);
      }
    })
  }

  return (
    <>
      {loading && <Loader />}
      <AuthLayout
        img={EmailVerificationImg}
        topText={`Already have an account?`}
        buttonText="SIGN IN"
        url={`/signin`}
      >
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <PageTitle
          title={`We sent an email to ${localStorage.getItem("email")}
        Check your inbox to activate your account.`}
        />
        <br />
        <Formik
          // initialValues={Values}
          // validationSchema={changeEmailValidation}
          validateOnMount
          enableReinitialize
          onSubmit={(values) => {
            // dispatch(resendAPI({
            //   "action": "resend",
            //   "username": localStorage.getItem("user_name")
            // })).then((res) => console.log("-----res--------", res))
            // handleSubmit(values);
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
                <ButtonComponent
                  disabled={buttonDisable}
                  className="auth-submit-btn mb-2"
                  name="RESEND EMAIL"
                  size="lg"
                  btnWidth="100%"
                  onClick={handleSubmitData}
                />
                <div className="d-flex justify-content-between">
                  <a href="#" className="change-email" onClick={() => navigate(navPaths.CHANGE_MAIL)}>
                    Change the email address associated with this account
                  </a>
                  {buttonDisable && <Countdown autoStart={true} date={Date.now() + 10000} onComplete={() => setButtonDisable(false)}>
                  </Countdown>}
                </div>
              </Form>
            );
          }}
        </Formik>
      </AuthLayout>
    </>
  );
};

export default EmailVerification;
