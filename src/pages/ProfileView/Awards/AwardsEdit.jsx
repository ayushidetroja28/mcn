import { Form, Formik } from "formik";
import React, { useState } from "react";
import { awardValidation } from "../../../validations/Validations";

import * as Icon from "react-feather";
import { ButtonComponent, Loader } from "../../../components";

import AwardDetails from "./steps/AwardDetails";
import AwardReceive from "./steps/AwardReceive";
import AwardTrophy from "./steps/AwardTrophy";
import AwardType from "./steps/AwardType";
import { CoinCounter } from "../../../assets";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { imageUploadApi } from "../../../services/slices/profileSlice";
import { useRef } from "react";
import { fileToUriCandidate } from "../../../utils/utils";
import { getTokenForTaskApi } from "../../../services/slices/tokenSlice";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const renderStepContent = (step, props) => {
  switch (step) {
    case 0:
      return <AwardType {...props} />;
    case 1:
      return <AwardDetails {...props} />;
    case 2:
      return <AwardReceive {...props} />;
    case 3:
      return <AwardTrophy {...props} />;
  }
};

const AwardsEdit = ({ handleAwardsRecordSave, values }) => {
  const [step, setStep] = useState(0);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((state) => state.profile);

  const stepArray = [
    { "header": "Award Details", "sub_header": "Choose what is preferable for you" },
    { "header": "Award Details", "sub_header": "Upload your certificate. The system will automatically scan the details. Please upload only files in PNG, JPG, or JPEG format." },
    { "header": "Where did you receive the award?", "sub_header": "" },
    { "header": "Upload trophy pictures", "sub_header": "Pictures clicked while receiving the award, Please upload only png, jpg or jpeg file." },
  ]
  const currentValidationSchema = awardValidation[step];
  const isLastStep = step === stepArray.length - 1;

  const resource = useRef(false);

  async function submitForm(values, actions) {
    const newImagesPromises = []
    if (typeof values?.certificate === "object") {
      newImagesPromises.push(fileToUriCandidate(values?.certificate, "candidate-awards", String(localStorage.getItem("user_id"))))
      values.certificate = "";
    }
    let b = [];
    for (let i = 0; i < values?.trophies?.length; i++) {
      if (typeof values?.trophies[i] === "object") {
        resource.current = true;
        newImagesPromises.push(fileToUriCandidate(values?.trophies[i], "candidate-awards", String(localStorage.getItem("user_id"))))
      } else {
        b.push(values?.trophies[i]);
      }
    }
    values.trophies = b;

    const newImages = await Promise.all(newImagesPromises);
    if (newImages?.length > 0) {
      dispatch(imageUploadApi({ "uploads": newImages })).then((res) => {
        if (res.status === 200) {
          const images = res.data.payload;
          if (resource.current && !values?.certificate) {
            let a = [...images];
            a.splice(0, 1);
            values.trophies = [...a, ...values?.trophies];
          }
          if (resource.current && values?.certificate) {
            let a = [...images];
            values.trophies = [...a, ...values?.trophies];
          }
          if (!values?.certificate) {
            values.certificate = images?.[0];
          }
          handleAwardsRecordSave(values, isLastStep, step);
          actions.setSubmitting(false);
        }
      })
    } else {
      handleAwardsRecordSave(values, isLastStep, step);
      actions.setSubmitting(false);
    }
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

  const [token, setToken] = useState(0);

  useEffect(() => {
    dispatch(getTokenForTaskApi({ "task": "profile_add_sociallinks" })).then((res) => setToken(res?.data?.response?.token_credits || 0))
  }, [])

  return (
    <>
      {loading && <Loader />}
      {step === 0 && <div className="profile-top box-left-right-padding">
        <div className="d-flex justify-content-start pb-2 pe-4">

          <div className="rounded-2 shadow-sm bg-white d-flex">
            <div className='my-auto px-2'>
              <span className="d-flex justify-content-start align-items-start text-nowrap">
                <span className="">Earn </span><span className="feedback-count mx-1" id={`profile_award_token_count`}>{token} coins</span>
              </span>
              <span className=''>by adding Social Links</span>
            </div>
            <img className="ms-2 me-3" src={CoinCounter} height={90} alt="" style={{ marginTop: "-16px" }} />
          </div>
        </div>
      </div>}
      <div className="pt-4 box-left-right-padding profile-add-div ">
        <div className='step-text' id={`profile_award_step`}>STEP {step + 1}/4</div>
        <div className='step-header' id={`profile_award_header`}>{stepArray[step]?.header}</div>
        <div className='step-sub-header mt-1' id={`profile_award_sub_header`}>{stepArray[step]?.sub_header}</div>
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
                  addressValidation: true,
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
                                  id={`profile_award_back_btn`}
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
                                id={`profile_award_next_btn`}
                                name={isLastStep ? "NEXT" : "NEXT"}
                                iconFront={<Icon.ArrowRight className="ficon ms-5" size={16} />}
                              />

                            </div>
                          </div>
                          <div className="step-next-section-btn">
                            <ButtonComponent
                              id={`profile_next_btn`}
                              className={`rounded-1 px-3 py-2 enable mt-2`}
                              name={"NEXT SECTION"}
                              iconFront={<Icon.ArrowRight className="ficon ms-3" size={16} />}
                              onClick={() => navigate("/profileview/patents")}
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
                              onClick={() => navigate("/profileview/patents")}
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

export default AwardsEdit;
