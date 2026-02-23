import React, { useEffect, useState } from "react";
import {
  requiredTokenValidation
} from "../../../validations/Validations";
import "react-datepicker/dist/react-datepicker.css";
import * as Icon from "react-feather";
import { Card, CardBody, CardTitle, Col, Nav, NavItem, NavLink, Row } from "reactstrap";
import { ButtonComponent } from "../../../components";
import { AiFillCloseCircle } from "react-icons/ai";
import { useDispatch } from "react-redux";
import { Form, Formik } from "formik";
import RequiredTokenPer from "./Steps/RequiredTokenPer";
import BankDetails from "./Steps/BankDetails";

const RequiredTokenEdit = ({ values, handleSlotEdit }) => {

  const [step, setStep] = useState(0);
  const dispatch = useDispatch();

  const stepArray = [
    { "header": "Required Token", "sub_header": "Filling your required token and as per minutes and token rate." },
    { "header": "Bank Details", "sub_header": "Fill your bank details" },
  ]
  const currentValidationSchema = requiredTokenValidation[step];
  const isLastStep = step === stepArray.length - 1;

  async function submitForm(values, actions) {
    handleSlotEdit(values);
    actions.setSubmitting(false);
  }

  function handleSubmit(values, actions) {
    if (isLastStep) {
      submitForm(values, actions);
      return false;
    } else {
      setStep(step + 1);
      actions.setTouched({});
      actions.setSubmitting(false);
    }
  }

  function handleBack() {
    setStep(step - 1);
  }

  const renderStepContent = (step, props) => {
    switch (step) {
      case 0:
        return <RequiredTokenPer {...props} />;
      case 1:
        return <BankDetails {...props} />;
    }
  };

  return (
    <>
      <div className='pt-4 px-4 profile-add-div'>
        <div className='step-text'>STEP {step + 1}/2</div>
        <div className='step-header'>{stepArray[step].header}</div>
        <div className='step-sub-header mt-1'>{stepArray[step].sub_header}</div>
        <div className='py-4'>
          <div className="exp-addedit-div">
            <Formik
              initialValues={values}
              validationSchema={currentValidationSchema}
              validateOnMount
              enableReinitialize
              onSubmit={handleSubmit}
            >
              {(formik) => {
                const { handleChange, values, errors, touched, isSubmitting, setFieldValue } =
                  formik;

                const isError = (name) => {
                  return errors[name] && touched[name]
                    ? "error-border"
                    : "valid-border";
                };

                const props = {
                  values,
                  errors,
                  touched,
                  handleChange,
                  isError,
                  setFieldValue,
                };

                return (
                  <Form>
                    {renderStepContent(step, props)}

                    <div className="profile-bottom">
                      <div className="fixed-bottom">
                        <div className="py-3 px-5">
                          <hr className="w-100 my-4" />
                          <div className="d-flex justify-content-between send-request-btn">
                            <div className="">
                              {step !== 0 && (
                                <ButtonComponent
                                  name="BACK"
                                  onClick={handleBack}
                                  variant="outline-primary"
                                  iconBack={<Icon.ArrowLeft className="ficon me-2" size={16} />}
                                />
                              )}

                              <ButtonComponent
                                disabled={isSubmitting}
                                type="submit"
                                className={`rounded-1 px-3 py-2 enable ms-4`}
                                name={isLastStep ? "SUBMIT" : "NEXT"}
                                iconFront={<Icon.ArrowRight className="ficon ms-5" size={16} />}
                              />

                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Form>
                );
              }}
            </Formik>
          </div>
        </div>
      </div>
    </>
  );
};

export default RequiredTokenEdit;
