import { Form, Formik } from "formik";
import React, { useEffect, useRef, useState } from "react";
import {
  experienceValidation
} from "../../../validations/Validations";
import WorkExperience from "./Steps/WorkExperience";

import * as Icon from "react-feather";
import { ButtonComponent, Loader } from "../../../components";
import JobProfile from "./Steps/JobProfile";
import ProjectDescrption from "./Steps/ProjectDescrption";
import ProjectDetails from "./Steps/ProjectDetails";
import ProjectThumbnails from "./Steps/ProjectThumbnails";
import SkillsUsed from "./Steps/SkillsUsed";
import WorkDuration from "./Steps/WorkDuration";
import { AskFeedbackGirl, JobActive, Project } from "../../../assets";
import { fileToUriCandidate } from "../../../utils/utils";
import { useDispatch } from "react-redux";
import { imageUploadApi } from '../../../services/slices/profileSlice'
import { useSelector } from "react-redux";
import Address from "../PersonalInfo/PersonalInfoAdd/Steps/Address";
import AwardReceive from "../Awards/steps/AwardReceive";
import { useNavigate } from "react-router-dom";
import _ from "lodash";

const ExperienceEdit = ({ skillTree, handleExperienceRecordSave, values }) => {
  const [step, setStep] = useState(0);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((state) => state.profile);


  const stepArray = [
    { "header": "Work Experience", "sub_header": "Filling your work experience will make your profile more discoverable." },
    { "header": "Company Address", "sub_header": "Let's fill in details of your job location." },
    { "header": "Work Duration", "sub_header": "How long have you been working in this organisation?" },
    { "header": "Project Detail", "sub_header": "Filling your project details will show the variation of work you were involved in." },
    { "header": "Project Detail", "sub_header": "Filling your project details will show the variation of work you were involved in." },
    { "header": "Upload Project Thumbnails", "sub_header": "You can add 3 screenshots of your project, Please upload only png, jpg or jpeg file." },
    { "header": "Project Role", "sub_header": "This will let us focus on your career goal" },
    { "header": "Skills used", "sub_header": "Let’s showcase your technical capablities & strengths." },
  ]
  const currentValidationSchema = experienceValidation[step];
  const isLastStep = step === stepArray.length - 1;

  const payloadThumbnail = useRef([]);

  async function submitForm(values, actions) {
    const newImagesPromises = [];

    let b = [];
    for (let i = 0; i < values?.thumbnail?.length; i++) {
      if (typeof values?.thumbnail[i] === "object") {
        newImagesPromises.push(fileToUriCandidate(values?.thumbnail[i], "candidate-projects", String(localStorage.getItem("user_id"))))
      } else {
        b.push(values?.thumbnail[i]);
      }
    }
    payloadThumbnail.current = b;
    const newImages = await Promise.all(newImagesPromises);
    if (newImages?.length > 0) {
      dispatch(imageUploadApi({ "uploads": newImages })).then((res) => {
        if (res.status === 200) {
          const images = res.data.payload;
          payloadThumbnail.current = [...images, ...payloadThumbnail.current];
          values.thumbnail = payloadThumbnail.current;
          handleExperienceRecordSave(values, isLastStep, step);
          actions.setSubmitting(false);
        }
      })
    } else {
      handleExperienceRecordSave(values, isLastStep, step);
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

  const renderStepContent = (step, props) => {
    switch (step) {
      case 0:
        return <WorkExperience {...props} />;
      case 1:
        return <AwardReceive {...props} />;
      case 2:
        return <WorkDuration {...props} />;
      case 3:
        return <ProjectDetails {...props} />;
      case 4:
        return <ProjectDescrption {...props} />;
      case 5:
        return <ProjectThumbnails {...props} />;
      case 6:
        return <JobProfile {...props} />;
      case 7:
        return <SkillsUsed {...props} />;
    }
  };

  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    if (skillTree) {
      let skills = JSON.parse(JSON.stringify(skillTree));
      let rev = skills.reverse();
      let data = _.uniqBy(rev, function (e) {
        return e.value;
      });
      setFiltered(data);
    }
  }, [skillTree]);

  return (
    <>
      <div className='pt-4 box-left-right-padding profile-add-div'>
        {loading && <Loader />}
        <div className='step-text' id="profile_experience_setp">STEP {step + 1}/8</div>
        <div className='step-header' id="profile_experience_header">{stepArray[step].header}</div>
        <div className='step-sub-header mt-1' id="profile_experience_sub_header">{stepArray[step].sub_header}</div>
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
                  filtered,
                  addressValidation: false,
                };
                console.log("----values----", values);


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
                                  id="profile_experience_back_btn"
                                  name="BACK"
                                  onClick={handleBack}
                                  variant="outline-primary"
                                  iconBack={<Icon.ArrowLeft className="ficon me-2" size={16} />}
                                />
                              )}

                              <ButtonComponent
                                disabled={isSubmitting}
                                id={`profile_experience_${isLastStep ? "NEXT" : "NEXT"}_btn`}
                                type="submit"
                                className={`rounded-1 enable`}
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
                              onClick={() => navigate("/profileview/awards")}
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
                              onClick={() => navigate("/profileview/awards")}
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

      {step === 0 ? <div className="girl-bottom" >
        <div className="fixed-bottom">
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
      </div> : step === 3 ? <div className="girl-bottom" >
        <div className="fixed-bottom">
          <div className='position-relative'>
            <div className='d-flex justify-content-end'>
              <img className="me-3" src={AskFeedbackGirl} height={110} alt="" />
            </div>
            <div className="d-flex justify-content-end pb-2 pe-4 position-absolute pop-up">
              <div className="rounded-2 shadow-sm bg-white d-flex flex-column px-2 py-3">
                <div className="d-flex justify-content-center mb-1">
                  <img className="" src={Project} height={16} alt="" />
                </div>
                <div className=" text-center">
                  Project detail shows your attention to detail and multitasking skills
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> : step === 4 ? <div className="girl-bottom" >
        <div className="fixed-bottom">
          <div className='position-relative'>
            <div className='d-flex justify-content-end'>
              <img className="me-3" src={AskFeedbackGirl} height={110} alt="" />
            </div>
            <div className="d-flex justify-content-end pb-2 pe-4 position-absolute pop-up">
              <div className="rounded-2 shadow-sm bg-white d-flex flex-column px-2 py-3">

                <div className=" text-center">
                  Adding project URL will help recruiter discover your projects in details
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
