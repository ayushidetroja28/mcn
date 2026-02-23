import { Form, Formik } from "formik";
import moment from 'moment';
import React, { useState } from "react";
import * as Icon from "react-feather";
import { useDispatch } from "react-redux";
import { useLocation } from "react-router-dom";
import { ButtonComponent, Loader } from "../../../../components";
import { scheduleInterviewAPI } from "../../../../services/slices/sessionSlice";
import { cepInterviewValidation } from "../../../../validations/Validations";
import ChooseDateTime from "./Steps/ChooseDateTime";
import ChooseInterviewer from "./Steps/ChooseInterviewer";
import ScheduleConfirmModal from "./Steps/Modal/ScheduleConfirmModal";
import ScheduleSuccessModal from "./Steps/Modal/ScheduleSuccessModal";
import { useSelector } from "react-redux";
import { format } from "date-fns";
import { dateToIOS } from "../../../../utils/utils";
const { v4: uuidv4 } = require('uuid');

const ScheduleStepForm = ({ values, techSkill }) => {
  const [step, setStep] = useState(0);
  const [modalShow, setModalShow] = useState(false);
  const [modalSuccessShow, setModalSuccessShow] = useState(false);
  const [finalValues, setValues] = useState();
  const dispatch = useDispatch();
  const [token, setToken] = useState();
  const { cep_plan_id } = useSelector((state) => state.cep);
  const { loading } = useSelector((state) => state.session);
  const [date, setDate] = useState();


  const handleOpenScheduleSuccess = (e) => {
    setToken(e.token);
    setValues(e);
    setDate(moment(e?.interview_date).format('YYYY-MM-DD'));
    setModalShow(true);
  };

  const onClickYes = () => {
    let time_slot = {};
    const meeting_id = uuidv4();
    finalValues.requested_time_slots.map((item, index) => { time_slot[`slot${index + 1}`] = item })
    let data = {};
    data.subject = "CEP Interview";
    data.description = "CEP Description";
    data.interview_date = dateToIOS(finalValues?.interview_date);;
    data.interviewer_id = finalValues.interviewer_id;
    data.interview_type = "normal";
    data.meeting_id = meeting_id;
    data.skills_and_level = techSkill;
    data.requested_time_slots = time_slot;
    data.cep_interview = true;
    data.cep_plan_id = cep_plan_id;

    dispatch(scheduleInterviewAPI({ path: "/interview-requests", data: data })).then((res) => {
      if (res?.data?.statusCode === 200) {
        setModalShow(false);
        setModalSuccessShow(true);
      }
    });
  }

  const stepArray = [
    { "header": `Select Interviewer` },
    { "header": `Choose Date & time for Session` },
  ]

  const currentValidationSchema = cepInterviewValidation[step];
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
    setStep(step - 1);
  }

  const renderStepContent = (step, props) => {
    switch (step) {
      case 0:
        return <ChooseInterviewer {...props} />;
      case 1:
        return <ChooseDateTime {...props} />;
    }
  };

  return (
    <>
      <div className='pt-2 px-4 profile-add-div'>
        {loading && <Loader />}
        <div className='step-text'>STEP {step + 1}/2</div>
        <div className='step-header'>{stepArray[step].header}</div>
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
                  techSkill,
                };

                return (
                  <Form>
                    {renderStepContent(step, props)}

                    <div className="schedule-bottom" style={{ marginBottom: "8rem" }}>
                      <div className="fixed-bottom">
                        <div className="pb-2 px-5">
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
                                name={isLastStep ? `SCHEDULE` : "NEXT"}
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

      <ScheduleConfirmModal
        show={modalShow}
        token={token}
        onHide={() => setModalShow(false)}
        onClickYes={onClickYes}
      />
      {date && <ScheduleSuccessModal
        show={modalSuccessShow}
        date={date}
        token={token}
        designation={finalValues?.designation}
        onHide={() => setModalShow(false)}
      />}
    </>
  )
};

export default ScheduleStepForm;
