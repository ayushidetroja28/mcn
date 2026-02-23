import { Form, Formik } from "formik";
import React, { useEffect, useState } from "react";
import * as Icon from "react-feather";
import { ButtonComponent } from "../../../components";
import { educationValidation } from "../../../validations/Validations";
import Grade from "./Steps/Grade";
import PercentageGpa from "./Steps/PercentageGpa";
import RoleCourse from "./Steps/RoleCourse";
import UniversityCollege from "./Steps/UniversityCollege";
import { useDispatch } from "react-redux";
import { degreeAPI, majorAPI } from "../../../services/slices/authSlice";
import { useNavigate } from "react-router-dom";

const steps = ["step1", "step2", "step3", "step4"];

const renderStepContent = (step, props) => {
  switch (step) {
    case 0:
      return <RoleCourse {...props} />;
    case 1:
      return <UniversityCollege {...props} />;
    case 2:
      return <PercentageGpa {...props} />;
    case 3:
      return <Grade {...props} />;
    default:
      return false;
  }
};


const EducationEdit = ({ handleEducationRecordSave, values }) => {
  const [step, setStep] = useState(0);
  const navigate = useNavigate();

  const stepArray = [
    { "header": "Your education details", "sub_header": "Filling your educational details will make your profile more discoverable." },
    { "header": "Your education details", "sub_header": "Filling your educational details will make your profile more discoverable." },
    { "header": "Your education details", "sub_header": "Filling your educational details will make your profile more discoverable." },
    { "header": "Your education details", "sub_header": "Filling your educational details will make your profile more discoverable." },
  ]

  const currentValidationSchema = educationValidation[step];
  const isLastStep = step === stepArray.length - 1;

  async function submitForm(values, actions) {
    handleEducationRecordSave(values, isLastStep, step);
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
      <div className="pt-4 box-left-right-padding education-addedit-div">
        <div className='step-text' id={`profile_education_step`}>STEP {step + 1}/4</div>
        <div className='step-header' id={`profile_education_header`}>{stepArray[step]?.header}</div>
        <div className='step-sub-header mt-1' id={`profile_education_subheader`}>{stepArray[step]?.sub_header}</div>
        <div className='py-4'>
          <Formik
            initialValues={values}
            validationSchema={currentValidationSchema}
            validateOnMount
            enableReinitialize
            onSubmit={handleSubmit}
          >
            {(formik) => {
              const {
                setFieldValue,
                handleChange,
                handleSubmit,
                values,
                errors,
                touched,
                isSubmitting,
              } = formik;


              const isError = (name) => {
                return errors[name] && touched[name]
                  ? "error-border"
                  : "valid-border";
              };


              const props = {
                values,
                errors,
                touched,
                isError,
                handleChange,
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
                          <div className="d-flex flex-wrap gap-2">
                            {step !== 0 && (
                              <ButtonComponent
                                id={`profile_education_back_btn`}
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
                              id={`profile_education_next_btn`}
                              name={isLastStep ? "NEXT" : "NEXT"}
                              iconFront={<Icon.ArrowRight className="ficon ms-4" size={16} />}
                            />

                          </div>
                        </div>
                        <div className="step-next-section-btn">
                          <ButtonComponent
                            id={`profile_next_btn`}
                            className={`rounded-1 px-3 py-2 enable mt-2`}
                            name={"NEXT SECTION"}
                            iconFront={<Icon.ArrowRight className="ficon ms-3" size={16} />}
                            onClick={() => navigate("/profileview/sociallinks")}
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
                            className={`rounded-1 px-3 py-2 enable mt-4`}
                            name={"NEXT SECTION"}
                            iconFront={<Icon.ArrowRight className="ficon ms-3" size={16} />}
                            onClick={() => navigate("/profileview/sociallinks")}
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
    </>
  );
};

export default EducationEdit;
