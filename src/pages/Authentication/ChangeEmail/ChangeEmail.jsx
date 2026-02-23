import React from "react";
import { Form, Formik } from "formik";

import {
  AuthLayout,
  ButtonComponent,
  Input,
  PageTitle,
} from "../../../components";

import { changeEmailValues } from "../../../constants/InitialValues";
import { changeEmailValidation } from "../../../validations/Validations";

import ChangeEmailImg from "../../../assets/images/change_email_img.png";
import "./ChangeEmail.scss";

const ChangeEmail = () => {
  const handleClickEmail = () => {
    alert("Email Successfully Changed");
  };
  return (
    <AuthLayout
      img={ChangeEmailImg}
      topText={`Already have an account?`}
      buttonText="SIGN IN"
      url={`/signin`}

    >
      <br />
      <br />
      <br />
      <PageTitle
        title="Change the email address associated
       with this account"
      />
      <br />
      <Formik
        initialValues={changeEmailValues}
        validationSchema={changeEmailValidation}
        validateOnMount
        enableReinitialize
        onSubmit={(values) => {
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
              <Input
                type="text"
                name="email"
                label="Type your current email"
                value={values.email}
                onChange={handleChange}
                {...props}
              />
              <Input
                type="text"
                name="email"
                label="New email"
                value={values.email}
                onChange={handleChange}
                {...props}
              />
              <div className="d-flex justify-content-between pad-0">
                <ButtonComponent
                  outline
                  className="auth-submit-btn btn-outline-primary"
                  name="CANCEL"
                  size="lg"
                  btnWidth="40%"
                // onClick={handleSubmit}
                />
                <ButtonComponent
                  className="auth-submit-btn ms-4"
                  name="CHANGE EMAIL"
                  size="lg"
                  btnWidth="60%"
                  onClick={handleClickEmail}
                />
              </div>
            </Form>
          );
        }}
      </Formik>
    </AuthLayout>
  );
};

export default ChangeEmail;
