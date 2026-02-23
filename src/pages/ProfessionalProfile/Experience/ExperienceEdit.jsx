import { Form, Formik } from "formik";
import React, { useState } from "react";
import {
  proExperienceValidation
} from "../../../validations/Validations";
import WorkExperience from "./Steps/WorkExperience";

import * as Icon from "react-feather";
import { useDispatch } from "react-redux";
import { AskFeedbackGirl, JobActive } from "../../../assets";
import { ButtonComponent } from "../../../components";
import WorkDuration from "./Steps/WorkDuration";

const ExperienceEdit = ({ handleExperienceRecordSave, values }) => {
  const [step, setStep] = useState(0);
  const dispatch = useDispatch();

  const stepArray = [
    { "header": "Work Experience", "sub_header": "Filling your work experience will make your profile more discoverable." },
    { "header": "Work Duration", "sub_header": "How long have you been working in this organisation?" },
  ]
  const currentValidationSchema = proExperienceValidation[step];
  const isLastStep = step === stepArray.length - 1;

  async function submitForm(values, actions) {
    handleExperienceRecordSave(values);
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
        return <WorkExperience {...props} />;
      case 1:
        return <WorkDuration {...props} />;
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
                                name={isLastStep ? "NEXT" : "NEXT"}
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

      {step === 0 ? <div className="girl-bottom" >
        <div className="fixed-bottom" style={{ marginRight: `${350}px` }}>
          <div className='position-relative'>
            <div className='d-flex justify-content-end'>
              <img className="me-3" src={AskFeedbackGirl} height={110} alt="" />
            </div>
            <div className="d-flex justify-content-end pb-2 pe-4 position-absolute pop-up">
              <div className="rounded-2 shadow-sm bg-white d-flex flex-column px-2 py-3">
                <div className="d-flex justify-content-center mb-1">
                  <img className="" src={JobActive} height={16} alt="" />
                </div>
                <div className=" text-center">
                  Work experience will give your employability a boost and
                  helps to get a good job.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> : <></>}
    </>
  );
};

export default ExperienceEdit;
