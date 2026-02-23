import { Form, Formik } from "formik";
import moment from "moment";
import React, { useState } from "react";
import * as Icon from "react-feather";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { ButtonComponent } from "../../../components";
import { dateToIOS } from "../../../utils/utils";
import {
  interviewRecruiterValidation
} from "../../../validations/Validations";
import ChooseDateTime from "./Steps/ChooseDateTime";
import ChooseInterviewer from "./Steps/ChooseInterviewer";
import ScheduleConfirmModal from "./Steps/Modal/ScheduleConfirmModal";
import SubjectDescription from "./Steps/SubjectDescription";
import { scheduleInterviewAPI } from "../../../services/slices/sessionSlice";
import TypeOfInterviewer from "./Steps/TypeOfInterviewer";
const { v4: uuidv4 } = require("uuid");

const ScheduleStepForm = ({ values }) => {
  const [step, setStep] = useState(0);
  const [modalShow, setModalShow] = useState(false);
  const [finalValues, setValues] = useState();
  const [date, setDate] = useState();
  const [token, setToken] = useState();
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id, job_id } = useParams();
  const { getTokenTransactionsData } = useSelector((state) => state.token);

  const handleOpenScheduleSuccess = (e) => {
    setToken(e.token);
    setValues(e);
    setDate(moment(e?.interview_date).format('YYYY-MM-DD'))
    setModalShow(true);
  };

  const onClickYes = () => {
    if (getTokenTransactionsData?.tokens_remaining > 0) {
      let time_slot = {};
      const meeting_id = uuidv4();
      let payload = {};
      finalValues.requested_time_slots.map((item, index) => {
        time_slot[`slot${index + 1}`] = item;
      });
      payload.subject = finalValues.subject;
      payload.description = finalValues.description;
      payload.skills_and_level = finalValues.skills_and_level;
      payload.requested_time_slots = time_slot;
      payload.meeting_id = meeting_id;
      payload.interview_date = dateToIOS(finalValues?.interview_date);
      payload.interviewer_id = finalValues.interviewer_id;
      payload.interview_type = finalValues.interview_type;
      payload.job = { candidate_id: id, job_id: job_id }

      dispatch(
        scheduleInterviewAPI({ path: '/interview-requests', data: payload })
      ).then((res) => {
        if (res?.data?.statusCode === 200) {
          setModalShow(false);
          toast.success('Interview schedule successfully!');
          navigate('/match_candidate/' + job_id);
          // setModalSuccessShow(true);
        } else {
          res?.data?.response && toast.error(res?.data?.response);
          res?.data?.error && toast.error(res?.data?.error);
        }
      });
    } else {
      toast.error("You have not enough token.")
    }
  };

  const stepArray = [
    { header: `Interview Subject & Description` },
    { header: "Hey, pick the type of challenge for today" },
    { header: `Choose Interviewer` },
    { header: `Choose Date & time for Interview` },
  ];

  const currentValidationSchema = interviewRecruiterValidation[step]
  const isLastStep = step === stepArray?.length - 1;

  async function submitForm(values, actions) {
    handleOpenScheduleSuccess(values);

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
        return <SubjectDescription {...props} />;
      case 1:
        return <TypeOfInterviewer {...props} />;
      case 2:
        return <ChooseInterviewer {...props} />;
      case 3:
        return <ChooseDateTime {...props} />;
    }
  };


  return (
    <>
      <div className="pt-2 px-4 profile-add-div">
        {
          <div className="step-text">
            {`STEP ${step + 1}/4`}
          </div>
        }
        <div className="step-header">
          {stepArray[step].header}
        </div>
        <div className="py-4 schedule-interview-form-container">
          <div className="exp-addedit-div">
            <Formik
              initialValues={values}
              validationSchema={currentValidationSchema}
              validateOnMount
              enableReinitialize
              onSubmit={handleSubmit}
            >
              {(formik) => {
                const {
                  handleChange,
                  values,
                  errors,
                  touched,
                  isSubmitting,
                  setFieldValue,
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
                  handleChange,
                  isError,
                  setFieldValue,
                };

                return (
                  <Form>
                    {renderStepContent(step, props)}

                    <div className="schedule-bottom">
                      <div className="fixed-bottom">
                        <div className="py-3">
                          <hr className="w-100 my-4" />
                          <div className="d-flex justify-content-between send-request-btn">
                            <div className="">
                              {step !== 0 && (
                                <ButtonComponent
                                  name="BACK"
                                  onClick={handleBack}
                                  variant="outline-primary"
                                  iconBack={
                                    <Icon.ArrowLeft
                                      className="ficon me-2"
                                      size={16}
                                    />
                                  }
                                />
                              )}

                              <ButtonComponent
                                disabled={isSubmitting}
                                type="submit"
                                className={`rounded-1 px-3 py-2 enable ms-4`}
                                name={
                                  isLastStep
                                    ? `SCHEDULE INTERVIEW`
                                    : ('NEXT')
                                }
                                iconFront={
                                  <Icon.ArrowRight
                                    className="ficon ms-5"
                                    size={16}
                                  />
                                }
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

      <ScheduleConfirmModal
        show={modalShow}
        onHide={() => setModalShow(false)}
        onClickYes={onClickYes}
      />

    </>
  );
};

export default ScheduleStepForm;
