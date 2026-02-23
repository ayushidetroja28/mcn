import { Form, Formik } from "formik";
import React, { useEffect, useState } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { useNavigate } from "react-router-dom";
import {
  AuthLayout,
  ButtonComponent,
  ErrorMessageDisplay,
  Loader,
  PageTitle
} from "../../../components";

import { addNumberValidation } from "../../../validations/Validations";

import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { imageURL } from "../../../constants/imageUrl";
import { navPaths } from "../../../constants/paths";
import { updateAttributeAPI } from "../../../services/slices/authSlice";
import "./AddNumber.scss";
import axios from "axios";
import { currentCountryData } from "../../../utils/utils";

const AddNumber = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [code, setCode] = useState(localStorage.getItem("country_code"));

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleAddNumber = async (values) => {
    setErrorMessage("");
    setIsLoading(true);

    const payload = {
      phone_number: values.number,
      token: localStorage.getItem("token"),
      country_code: localStorage.getItem("country_code"),
      action: "add_or_update_user_attribute",
    };

    dispatch(updateAttributeAPI(payload)).then((res) => {
      if (res?.data?.success === 200) {
        toast.success(res?.data?.msg);
        setIsLoading(false);
        navigate(navPaths.VERIFY_PHONE);
      } else {
        setIsLoading(false);
        setErrorMessage(res?.data?.msg);
        toast.error(res?.data?.msg);
      }
    })

    // const response = await apiRegister.post(apiUrl.AUTH_API, payload);
    // const data = response.data;

    // if (data.success === 200) {
    //   setIsLoading(false);
    //   navigate(navPaths.VERIFY_PHONE);
    // } else {
    //   setIsLoading(false);
    //   setErrorMessage(data.msg);
    // }
  };

  useEffect(() => {
    if (!localStorage.getItem("country_code")) {
      currentCountryData(setCode, axios);
    }
  }, [])



  const getNumber = () => {
    if (localStorage.getItem("phone_number")) {
      if (localStorage.getItem("phone_number").startsWith("+")) {
        return localStorage.getItem("phone_number");
      } else {
        if (localStorage.getItem("country_code")) {
          if (localStorage.getItem("country_code") === "in") {
            return "+91" + localStorage.getItem("phone_number")
          } else if (localStorage.getItem("country_code") === "id") {
            return "+62" + localStorage.getItem("phone_number")
          } else if (localStorage.getItem("country_code") === "au") {
            return "+61" + localStorage.getItem("phone_number")
          } else if (localStorage.getItem("country_code") === "sg") {
            return "+65" + localStorage.getItem("phone_number")
          } else if (localStorage.getItem("country_code") === "us") {
            return "+1" + localStorage.getItem("phone_number")
          } else if (localStorage.getItem("country_code") === "gb") {
            return "+44" + localStorage.getItem("phone_number")
          } else {
            return "+91" + localStorage.getItem("phone_number")
          }
        } else {
          return "+91" + localStorage.getItem("phone_number")
        }
      }
    } else {
      return "";
    }
  }

  console.log("--------getNumber------", getNumber());


  return (
    <>
      {isLoading && <Loader />}
      <AuthLayout
        img={imageURL.addNumberImg}
        topText={`Already have an account?`}
        buttonText="SIGN IN"
        url={`/signin`}
      >
        <br />
        <br />
        <br />
        <br />
        <PageTitle title="Add your Phone Number" />
        <h6 className="lets-reset">We'll need to verify your phone number</h6>
        <br />
        <br />
        <Formik
          initialValues={{
            number: getNumber(),
          }}
          validationSchema={addNumberValidation}
          validateOnMount
          enableReinitialize
          onSubmit={(values) => {
            handleAddNumber(values);
          }}
        >
          {(formik) => {
            const { handleChange, handleSubmit, values, errors, touched, setFieldValue } =
              formik;

            const props = {
              values,
              errors,
              touched,
            };

            console.log("-------values-------", values);


            return (
              <Form noValidate onSubmit={handleSubmit}>
                <div className="mb-5">
                  <PhoneInput
                    countryCodeEditable={false}
                    // disableDropdown
                    country={code}
                    className="marginBottom"
                    value={values.number}
                    onChange={(e, phone) => {
                      setFieldValue("number", "+" + e);
                      localStorage.setItem("country_code", phone.countryCode)
                    }}
                  />
                  {/* <Input
                    className="ms-2"
                    control="input"
                    type="number"
                    name="number"
                    label="Phone Number"
                    value={values.number}
                    onChange={handleChange}
                    {...props}
                  /> */}
                  <ErrorMessageDisplay errorMessage={errors?.number} />
                </div>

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

export default AddNumber;
