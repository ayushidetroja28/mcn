import { Form, Formik } from "formik";
import React, { useState } from "react";
import { patentValidation } from "../../../validations/Validations";

import * as Icon from "react-feather";
import { ButtonComponent } from "../../../components";

import PatentIssue from "./steps/PatentIssue";
import PatentNumber from "./steps/PatentNumber";
import PatentStatus from "./steps/PatentStatus";
import { CoinCounter } from "../../../assets";
import { useNavigate } from "react-router-dom";

const renderStepContent = (step, props) => {
  switch (step) {
    case 0:
      return <PatentNumber {...props} />;
    case 1:
      return <PatentStatus {...props} />;
    case 2:
      return <PatentIssue {...props} />;
  }
};

const PatentsEdit = ({ handlePatentsRecordSave, values }) => {
  const [step, setStep] = useState(0);
  const navigate = useNavigate();
  const stepArray = [
    { "header": "Patent Details" },
    { "header": "Patent Details" },
    { "header": "Patent Details" },
  ]
  const currentValidationSchema = patentValidation[step];
  const isLastStep = step === stepArray.length - 1;

  async function submitForm(values, actions) {
    handlePatentsRecordSave(values, isLastStep, step);
    actions.setSubmitting(false);
  }

  function handleSubmit(values, actions) {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 500);
    if (isLastStep) {
      submitForm(values, actions);
      return false;
    } else {
      submitForm(values, actions);
      setStep(step + 1);
      actions.setTouched({});
      actions.setSubmitting(false);
    }
  }

  function handleBack() {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 500);
    setStep(step - 1);
  }

  return (
    <>
      {step === 0 && <div className="profile-top box-left-right-padding">
        <div className="d-flex justify-content-start pb-2 pe-4">

          <div className="rounded-2 shadow-sm bg-white d-flex">
            <div className='my-auto px-2'>
              <span className="d-flex justify-content-start align-items-start text-nowrap">
                <span className="">Earn </span><span className="feedback-count mx-1">100 coins</span>
              </span>
              <span className=''>by adding Social Links</span>
            </div>
            <img className="ms-5 me-3" src={CoinCounter} height={90} alt="" style={{ marginTop: "-16px" }} />
          </div>
        </div>
      </div>}
      <div className="pt-4 box-left-right-padding profile-add-div ">
        <div className='step-text' id={`profile_patent_step`}>STEP {step + 1}/3</div>
        <div className='step-header' id={`profile_patent_header`}>{stepArray[step]?.header}</div>
        <div className='py-4'>
          <div className="awards-addedit-div">
            <Formik
              initialValues={values}
              validationSchema={currentValidationSchema}
              validateOnMount
              enableReinitialize
              onSubmit={handleSubmit}
            >
              {(formik) => {
                const { handleChange, values, errors, touched, isSubmitting } =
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
                };

                return (
                  <Form>
                    {renderStepContent(step, props)}

                    <div className="profile-bottom">
                      <div className="fixed-bottom">
                        <div className="py-3 px-5">
                          <hr className="w-100 my-4" />
                          <div className="d-flex justify-content-between send-request-btn">
                            <div className="d-flex flex-wrap gap-2">
                              {step !== 0 && (
                                <ButtonComponent
                                  id={`profile_patent_back_btn`}
                                  name="BACK"
                                  onClick={handleBack}
                                  variant="outline-primary"
                                  iconBack={<Icon.ArrowLeft className="ficon me-2" size={16} />}
                                />
                              )}

                              <ButtonComponent
                                disabled={isSubmitting}
                                type="submit"
                                className={`rounded-1 enable`}
                                id={`profile_patent_${isLastStep ? "NEXT" : "NEXT"}_btn`}
                                name={isLastStep ? "NEXT" : "NEXT"}
                                iconFront={<Icon.ArrowRight className="ficon ms-4" size={16} />}
                              />

                            </div>
                          </div>
                          <div className="step-next-section-btn">
                            <ButtonComponent
                              id={`profile_next_btn`}
                              className={`rounded-1 enable mt-2`}
                              name={"NEXT SECTION"}
                              iconFront={<Icon.ArrowRight className="ficon ms-3" size={16} />}
                              onClick={() => navigate("/profileview/education")}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="mobile-step-next-section-btn">
                      <div className="profile-next-bottom">
                        <div className="fixed-bottom">
                          <div className="sub-div-next-bottom">
                            <ButtonComponent
                              id={`profile_next_btn`}
                              className={`rounded-1 enable mt-4`}
                              name={"NEXT SECTION"}
                              iconFront={<Icon.ArrowRight className="ficon ms-3" size={16} />}
                              onClick={() => navigate("/profileview/education")}
                            />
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

export default PatentsEdit;
