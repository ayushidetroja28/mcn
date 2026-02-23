import { Form, Formik } from "formik";
import moment from "moment";
import React, { useState } from "react";
import * as Icon from "react-feather";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { ButtonComponent } from "../../../components";
import {
  scheduleInterviewAPI
} from "../../../services/slices/sessionSlice";
import { dateToIOS } from "../../../utils/utils";
import {
  aiInterviewValidation,
  interviewCEPValidation,
  interviewValidation
} from "../../../validations/Validations";
import ChooseDateTime from "./Steps/ChooseDateTime";
import ChooseInterviewer from "./Steps/ChooseInterviewer";
import ChooseSkill from "./Steps/ChooseSkill";
import ScheduleConfirmModal from "./Steps/Modal/ScheduleConfirmModal";
import ScheduleSuccessModal from "./Steps/Modal/ScheduleSuccessModal";
import SubjectDescription from "./Steps/SubjectDescription";
import TypeOfInterview from "./Steps/TypeOfInterview";
import TypeOfInterviewer from "./Steps/TypeOfInterviewer";
const { v4: uuidv4 } = require("uuid");

const ScheduleStepForm = ({ cepPlanID, values, data, skillTree, id }) => {
  const [step, setStep] = useState(0);
  const [modalShow, setModalShow] = useState(false);
  const [modalSuccessShow, setModalSuccessShow] = useState(false);
  const [finalValues, setValues] = useState();
  const [date, setDate] = useState();
  const [token, setToken] = useState();
  const [aiInterview, setAIInterview] = useState(false);
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { getTokenTransactionsData } = useSelector((state) => state.token);

  const { getInterviewByIDData } = useSelector(
    (state) => state.session
  );
  const handleOpenScheduleSuccess = (e) => {
    setToken(e.token);
    setValues(e);
    setDate(moment(e?.interview_date).format('YYYY-MM-DD'))
    setModalShow(true);
  };

  const onClickStartAIInterview = (values) => {
    if (getTokenTransactionsData?.tokens_remaining > 0) {
      const meeting_id = uuidv4();
      let payload = {};
      payload.subject = values.subject;
      payload.description = values.description;
      payload.skills_and_level = values.skills_and_level;
      payload.requested_time_slots = {
        "slot1": moment().format("hh:mm a") + " - " + moment().add(30, 'minutes').format("hh:mm a")
      };
      payload.meeting_id = meeting_id;
      payload.interview_date = moment().format('YYYY-MM-DDTHH:mm:ss');
      payload.interviewer_id = 411;
      payload.interview_type = "ai_interview";
      dispatch(
        scheduleInterviewAPI({ path: data?.api_main_route, data: payload })
      ).then((res) => {
        console.log("----res-------", res);

        if (res?.data?.statusCode === 200) {
          navigate('/interview/start-ai/' + res?.data?.response?.instance_id)
          // setModalShow(false);
          // setModalSuccessShow(true);
        } else {
          res?.data?.response && toast.error(res?.data?.response);
          res?.data?.error && toast.error(res?.data?.error);
        }
      });
    } else {
      toast.error("You have not enough token.")
    }
  }

  const onClickYes = () => {
    if (getTokenTransactionsData?.tokens_remaining > 0) {
      let time_slot = {};
      const meeting_id = uuidv4();
      let payload = {};
      if (finalValues?.interview_type === "ai_interview") {
        payload.subject = finalValues.subject;
        payload.description = finalValues.description;
        payload.skills_and_level = finalValues.skills_and_level;
        payload.requested_time_slots = {
          "slot1": moment(new Date()).format("hh:mm a") + " - " + moment(new Date()).add(30, 'minutes').format("hh:mm a")
        };
        payload.meeting_id = meeting_id;
        payload.interview_date = dateToIOS(finalValues?.interview_date);
        payload.interviewer_id = finalValues.interviewer_id;
        payload.interview_type = "ai_interview";
      } else {
        finalValues.requested_time_slots.map((item, index) => {
          time_slot[`slot${index + 1}`] = item;
        });
        payload.subject = finalValues.subject;
        payload.description = finalValues.description;
        payload.skills_and_level = finalValues.skills_and_level;
        payload.requested_time_slots = time_slot;
        payload.meeting_id = meeting_id;
        if (getInterviewByIDData?.cep_plan_id) {
          payload.cep_plan_id = getInterviewByIDData?.cep_plan_id
        }
        console.log("---finalValues?.interview_date)----", finalValues?.interview_date);
        console.log("---fios----", dateToIOS(finalValues?.interview_date));

        if (data.type === "interview") {
          payload.interview_date = dateToIOS(finalValues?.interview_date);
          payload.interviewer_id = finalValues.interviewer_id;
          payload.interview_type = "normal";
        } else if (data.type === "mentor") {
          payload.mentoring_date = dateToIOS(finalValues?.interview_date);
          payload.mentor_id = finalValues.interviewer_id;
        } else if (data.type === "coach") {
          payload.coaching_date = dateToIOS(finalValues?.interview_date);
          payload.coach_id = finalValues.interviewer_id;
        }
        if (id) {
          payload.id = id;
        }
      }
      console.log("----payload----", payload);

      dispatch(
        scheduleInterviewAPI({ path: data?.api_main_route, data: payload })
      ).then((res) => {
        if (res?.data?.statusCode === 200) {
          setModalShow(false);
          setModalSuccessShow(true);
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
    { header: `${data?.session} Subject & Description` },
    { header: "Hey, pick the type of challenge for today" },
    { header: "Choose your skill" },
    { header: `${data?.choose}` },
    { header: `Choose Date & time for ${data?.session}` },
  ];
  const stepArrayCEP = [
    { header: `${data?.session} Subject & Description` },
    { header: "Hey, pick the type of challenge for today" },
    { header: `${data?.choose}` },
    { header: `Choose Date & time for ${data?.session}` },
  ];

  const stepArray1 = [
    { header: `${data?.session} Subject & Description` },
    { header: "Hey, which type of interview are you prefred?" },
    { header: "Hey, pick the type of challenge for today" },
    { header: "Choose your skill" },
    { header: `${data?.choose}` },
    { header: `Choose Date & time for ${data?.session}` },
  ];
  const currentValidationSchema = cepPlanID ? interviewCEPValidation[step] :
    (data?.type === "interview"
      ? aiInterviewValidation[step]
      : interviewValidation[step])
  const isLastStep = cepPlanID ? step === stepArrayCEP?.length - 1 : (data?.type === "interview"
    ? step === stepArray1.length - 1
    : step === stepArray.length - 1)

  async function submitForm(values, actions) {
    handleOpenScheduleSuccess(values);

    actions.setSubmitting(false);
  }

  function handleSubmit(values, actions) {
    if (values?.interview_type === "ai_interview") {
      setAIInterview(true);
    }
    if (isLastStep) {
      submitForm(values, actions);
      return false;
    } else {
      if (step === 3 && aiInterview) {
        onClickStartAIInterview(values);
      } else {
        setStep(step + 1);
        actions.setTouched({});
        actions.setSubmitting(false);
      }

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
        return <TypeOfInterview {...props} />;
      case 2:
        return <ChooseSkill {...props} />;
      case 3:
        return <ChooseInterviewer {...props} />;
      case 4:
        return <ChooseDateTime {...props} />;
    }
  };

  const renderStepContentCEP = (step, props) => {
    switch (step) {
      case 0:
        return <SubjectDescription {...props} />;
      case 1:
        return <TypeOfInterview {...props} />;
      case 2:
        return <ChooseInterviewer {...props} />;
      case 3:
        return <ChooseDateTime {...props} />;
    }
  };

  const airenderStepContent = (step, props) => {
    switch (step) {
      case 0:
        return <SubjectDescription {...props} />;
      case 1:
        return <TypeOfInterviewer {...props} />;
      case 2:
        return <TypeOfInterview {...props} />;
      case 3:
        return <ChooseSkill {...props} />;
      case 4:
        return <ChooseInterviewer {...props} />;
      case 5:
        return <ChooseDateTime {...props} />;
    }
  };

  return (
    <>
      <div className="pt-2 px-4 profile-add-div">
        {
          <div className="step-text">
            {cepPlanID ? `STEP ${step + 1}/4` : (data?.type === "interview"
              ? `STEP ${step + 1}/6`
              : `STEP ${step + 1}/5`)}
          </div>
        }
        <div className="step-header">
          {cepPlanID ? stepArrayCEP[step].header : (data?.type === "interview"
            ? stepArray1[step].header
            : stepArray[step].header)}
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
                  data,
                  skillTree,
                };

                return (
                  <Form>
                    {cepPlanID ? renderStepContentCEP(step, props) : (data?.type === "interview"
                      ? airenderStepContent(step, props)
                      : renderStepContent(step, props))}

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
                                    ? `${data?.schedule_btn_name}`
                                    : ((step === 3 && aiInterview) ? 'START AI INTERVIEW' : 'NEXT')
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
        token={token}
        data={data}
      />
      {date && (
        <ScheduleSuccessModal
          show={modalSuccessShow}
          date={date}
          data={data}
          token={token}
          designation={finalValues?.designation}
          onHide={() => setModalShow(false)}
        />
      )}
    </>
  );
};

export default ScheduleStepForm;
