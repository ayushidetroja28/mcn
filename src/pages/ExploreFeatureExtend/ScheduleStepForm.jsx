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
import { Button } from "react-bootstrap";
import { Modal } from "reactstrap";
const { v4: uuidv4 } = require("uuid");

const ScheduleStepForm = (props) => {
  const [step, setStep] = useState(0);
  const [modalShow, setModalShow] = useState(false);
  const [modalSuccessShow, setModalSuccessShow] = useState(false);
  const [finalValues, setValues] = useState();
  const [token, setToken] = useState();
  const location = useLocation();
  const dispatch = useDispatch();
  const skillTree = props.value?.skill;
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
        interviewer_id: props.value.interviewer_id,
        interview_date: "",
        token: props.value.token || 0,
        requested_time_slots: [],
        time_slots: props.value.time_slots,
        designation: props.value.designation
      })
    }
  }, [])


  const onClickYes = () => {
    if (getTokenTransactionsData?.tokens_remaining > 0) {
      let time_slot = {};
      const meeting_id = uuidv4();
      let payload = {};
      let interview_name = `${props.data.type === "interview" ? `Interview` : props.data.type === "mentor" ? 'Mentor session' : props.data.type === "coach" ? 'Coach session' : 'Interview'} for`;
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
      if (props.data.type === "interview") {
        payload.interview_date = dateToIOS(finalValues?.interview_date);
        payload.interviewer_id = finalValues.interviewer_id;
      } else if (props.data.type === "mentor") {
        payload.mentoring_date = dateToIOS(finalValues?.interview_date);
        payload.mentor_id = finalValues.interviewer_id;
      } else if (props.data.type === "coach") {
        payload.coaching_date = dateToIOS(finalValues?.interview_date);
        payload.coach_id = finalValues.interviewer_id;
      }

      dispatch(
        scheduleInterviewAPI({ path: props.data?.api_main_route, data: payload })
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
    { header: `Choose Date & time for ${props.data?.session}` },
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
      props.setModule(false);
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
      <Modal isOpen={props.show}
        toggle={() => {
          props.setModule(!props.show);
        }}
        className="modal-dialog-centered modal-lg">
        <div className="py-3 px-4 profile-add-div">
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

                  const props1 = {
                    values,
                    errors,
                    touched,
                    handleChange,
                    isError,
                    setFieldValue,
                    skillTree,
                    props,
                  };

                  return (
                    <Form>
                      <div className=" overflow-y-scroll">
                        {renderStepContent(step, props1)}
                      </div>

                      <div className="schedule-bottom">
                        <div className="">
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
                                      ? `${props.data?.schedule_btn_name}`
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
          data={props.data}
        />
        {date && (
          <ScheduleSuccessModal
            show={modalSuccessShow}
            date={date}
            data={props.data}
            token={token}
            designation={finalValues?.designation}
            onHide={() => setModalShow(false)}
          />
        )}
        <div className="d-flex justify-content-end">
          <Button
            className="btn"
            variant="primary"
            onClick={() => props.setModule(false)}
          >
            CLOSE
          </Button>
        </div>

      </Modal>
    </>
  );
};

export default ScheduleStepForm;
