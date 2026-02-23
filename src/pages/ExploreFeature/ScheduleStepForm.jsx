import { Form, Formik } from "formik";
import React, { useEffect, useState } from "react";
import * as Icon from "react-feather";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { ButtonComponent, Loader } from "../../components";
import {
  searchInterviewValidation
} from "../../validations/Validations";
import ChooseDateTime from "../Sessions/ScheduleInterview/Steps/ChooseDateTime";
import ChooseSkill from "../Sessions/ScheduleInterview/Steps/ChooseSkill";
import ScheduleConfirmModal from "../Sessions/ScheduleInterview/Steps/Modal/ScheduleConfirmModal";
import ScheduleSuccessModal from "../Sessions/ScheduleInterview/Steps/Modal/ScheduleSuccessModal";
import { dateToIOS, firstCap } from "../../utils/utils";
import { scheduleInterviewAPI } from "../../services/slices/sessionSlice";
import { format } from "date-fns";
import moment from "moment";
const { v4: uuidv4 } = require("uuid");

const ScheduleStepForm = ({ setModule, data, value }) => {
  const [step, setStep] = useState(0);
  const [modalShow, setModalShow] = useState(false);
  const [modalSuccessShow, setModalSuccessShow] = useState(false);
  const [finalValues, setValues] = useState();
  const [token, setToken] = useState();
  const location = useLocation();
  const dispatch = useDispatch();
  const skillTree = value?.skill;
  const [mainValue, setMainValue] = useState({});
  const { getTokenTransactionsData } = useSelector((state) => state.token);
  const { loading } = useSelector((state) => state.session)
  const [date, setDate] = useState();

  const handleOpenScheduleSuccess = (e) => {
    setToken(e.token);
    setValues(e);
    setDate(moment(e?.interview_date).format('YYYY-MM-DD'));
    setModalShow(true);
  };

  useEffect(() => {
    if (Object.keys(mainValue)?.length === 0) {
      setMainValue({
        subject: "Interview",
        description: "",
        skills_and_level: [],
        interviewer_id: value.interviewer_id,
        interview_date: "",
        token: value.token || 0,
        requested_time_slots: [],
        time_slots: value.time_slots,
        designation: value.designation
      })
    }
  }, [])


  const onClickYes = () => {
    if (getTokenTransactionsData?.tokens_remaining > 0) {
      let time_slot = {};
      const meeting_id = uuidv4();
      let payload = {};
      let interview_name = `${data.type === "interview" ? `Interview` : data.type === "mentor" ? 'Mentor session' : data.type === "coach" ? 'Coach session' : 'Interview'} for`;
      finalValues.skills_and_level?.map((item, index) => {
        if (index === 0) {
          interview_name = interview_name + " " + firstCap(item?.name)
        } else if (finalValues.skills_and_level?.length - 1 === index) {
          interview_name = interview_name + " and " + firstCap(item?.name)
        } else {
          interview_name = interview_name + ", " + firstCap(item?.name)
        }
      })
      finalValues.requested_time_slots.map((item, index) => {
        time_slot[`slot${index + 1}`] = item;
      });
      payload.subject = interview_name;
      payload.description = interview_name;
      payload.skills_and_level = finalValues.skills_and_level;
      payload.requested_time_slots = time_slot;
      payload.meeting_id = meeting_id;
      if (data.type === "interview") {
        payload.interview_date = dateToIOS(finalValues?.interview_date);
        payload.interviewer_id = finalValues.interviewer_id;
      } else if (data.type === "mentor") {
        payload.mentoring_date = dateToIOS(finalValues?.interview_date);
        payload.mentor_id = finalValues.interviewer_id;
      } else if (data.type === "coach") {
        payload.coaching_date = dateToIOS(finalValues?.interview_date);
        payload.coach_id = finalValues.interviewer_id;
      }

      dispatch(
        scheduleInterviewAPI({ path: data?.api_main_route, data: payload })
      ).then((res) => {
        if (res?.data?.statusCode === 200) {
          setModalShow(false);
          setModalSuccessShow(true);
        } else {
          res?.data?.response && toast.error(res?.data?.response);
        }
      });
    } else {
      toast.error("You have not enough token.")
    }
  };

  const stepArray = [
    { header: "Choose your skill" },
    { header: `Choose Date & time for ${data?.session}` },
  ];

  const currentValidationSchema = searchInterviewValidation[step];
  const isLastStep = step === stepArray.length - 1;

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
    if (step === 0) {
      setModule("list");
    } else {
      setStep(step - 1);
    }
  }

  const renderStepContent = (step, props) => {
    switch (step) {
      case 0:
        return <ChooseSkill {...props} />;
      case 1:
        return <ChooseDateTime {...props} />;
    }
  };

  return (
    <>
      {loading && <Loader />}
      <div className="pt-2 px-4 profile-add-div">
        {
          <div className="step-text">
            {`STEP ${step + 1}/2`}
          </div>
        }
        <div className="step-header">
          {stepArray[step].header}
        </div>
        <div className="py-4 schedule-interview-form-container">
          <div className="exp-addedit-div">
            {Object.keys(mainValue)?.length > 0 && <Formik
              initialValues={mainValue}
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
                    {renderStepContent(step, props)}

                    <div className="schedule-bottom">
                      <div className="fixed-bottom">
                        <div className="py-3">
                          <hr className="w-100 my-4" />
                          <div className="d-flex justify-content-between send-request-btn">
                            <div className="">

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


                              <ButtonComponent
                                disabled={isSubmitting}
                                type="submit"
                                className={`rounded-1 px-3 py-2 enable ms-4`}
                                name={
                                  isLastStep
                                    ? `${data?.schedule_btn_name}`
                                    : "NEXT"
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
            </Formik>}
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
