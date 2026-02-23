import { Form, Formik } from "formik";
import { useState } from "react";
import { Modal } from "react-bootstrap";
import * as Icon from "react-feather";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Button } from "reactstrap";
import { Emoji } from "../../../assets";
import { ButtonComponent, Loader } from "../../../components";
import {
  scheduleInterviewAPI
} from "../../../services/slices/sessionSlice";
import {
  instuctorTrainingValidation
} from "../../../validations/Validations";
import SubjectDescription from "./Steps/SubjectDescription";
import { generateManagementTokenAPI, postMeetingOperationAPI } from "../../../services/slices/meetingOpSlice";
const { v4: uuidv4 } = require("uuid");

const ScheduleStepForm = ({ values }) => {
  const [step, setStep] = useState(0);
  const [modalSuccessShow, setModalSuccessShow] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loading, setIsLoading] = useState(false);
  const { getTokenTransactionsData } = useSelector((state) => state.token);

  const onClickYes = async (values) => {
    if (getTokenTransactionsData?.tokens_remaining > 0) {
      const meeting_id = uuidv4();
      let payload = {};

      payload.topic = values.topic;
      payload.scheduled_time = values.scheduled_time + " " + values.start_time;
      // payload.start_time = values.start_time;
      payload.join_link = "hxvhgadhbhbjmbxjmjbcbcjb";
      payload.duration = values.duration;
      payload.participants = values.participants;
      payload.meeting_id = meeting_id;
      payload.instructor_email = values.email;
      console.log("----payload----", payload);
      const roomPayload = {
        "name": values.topic,
        "description": values.topic,
        "template_id": "69254973033903926e62ba76",
        "large_room": true,
        "size": 20000
      }

      createRoom({ roomPayload: roomPayload, payload: payload, meeting_id: meeting_id, email: values.email })



    } else {
      toast.error("You have not enough token.")
    }
  };


  const createRoom = async ({ roomPayload, payload, meeting_id, email }) => {
    dispatch(generateManagementTokenAPI()).then(async (res) => {
      if (res?.data?.statusCode === 200) {
        const token = res?.data?.response?.management_token;
        const response = await fetch(`https://api.100ms.live/v2/rooms`, {
          method: 'POST', headers: { Authorization: `Bearer ${token}` },
          body: JSON.stringify(roomPayload)
        });
        if (response.status === 200) {
          const data1 = await response.json();
          const response2 = await fetch(`https://api.100ms.live/v2/room-codes/room/${data1?.id}`, {
            method: 'POST', headers: { Authorization: `Bearer ${token}` }
          });
          if (response2.status === 200) {
            const data = await response2.json();
            console.log("-------response2-------", data);

            if (data?.data?.length > 0) {
              payload.roles = data?.data;
              payload.join_link = window.location.origin + `/instructor/room/${window.btoa(JSON.stringify({ id: meeting_id, code: data?.data?.find(i => i?.role === "host")?.code, email: email }))}`;
              let people = [];
              people.push({ email: email, join_link: window.location.origin + `/instructor/room/${window.btoa(JSON.stringify({ id: meeting_id, code: data?.data?.find(i => i?.role === "host")?.code, email: email }))}` })
              payload.participants?.map((item) => {
                people.push({ email: item, join_link: window.location.origin + `/instructor/room/${window.btoa(JSON.stringify({ id: meeting_id, code: data?.data?.find(i => i?.role === "guest")?.code, email: item }))}` })
              })
              payload.participants = people;
              dispatch(postMeetingOperationAPI(payload)).then((res) => {
                console.log("----res----", res);
                if (res?.data?.status === 200) {
                  setModalSuccessShow(true);
                  setIsLoading(false);
                  toast.success(res?.data?.message);
                } else {
                  res?.data?.response && toast.error(res?.data?.response);
                  res?.data?.error && toast.error(res?.data?.error);
                }
              });
            }
            return data;
          }

        }
      }
    })
  }

  const stepArray = [
    { header: `Instructor Meeting Information` },
  ];

  const currentValidationSchema = instuctorTrainingValidation[step];
  const isLastStep = step === stepArray.length - 1;

  async function submitForm(values, actions) {
    setIsLoading(true);
    onClickYes(values);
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
    }
  };

  const ScheduleSuccessModal = (props) => {

    const clickNext = () => {
      setModalSuccessShow(false);
      navigate("/instructor/overview");
    }

    return (
      <Modal {...props} className="interview-modal" centered size="md">
        <Modal.Header>
          <div
            style={{ marginTop: "-70px" }}
            className="d-flex justify-content-center"
          >
            <img src={Emoji} height={80} width={80} alt="" />
          </div>
          <Modal.Title id="contained-modal-title-vcenter">
            {" "}
            <p style={{ fontSize: "20px", fontWeight: "bold", color: "#7ed321" }}>
              Training Schedule Successfully
            </p>
          </Modal.Title>
        </Modal.Header>

        <div>
          <p>
            Your Training Schedule successfully.
          </p>
        </div>
        <Modal.Footer>
          <Button color="primary" className="btn" variant="primary" onClick={() => clickNext()}>
            HURRAY!
          </Button>
        </Modal.Footer>
      </Modal>
    );
  };

  return (
    <>
      {loading && <Loader />}
      {modalSuccessShow && <ScheduleSuccessModal show={modalSuccessShow} />}
      <div className=" px-4 profile-add-div" style={{ marginBottom: "4rem" }}>
        {
          <div className="step-text">
            {`STEP ${step + 1}/1`}
          </div>
        }
        <div className='d-flex justify-content-between'>
          <div className="step-header">
            {stepArray[step].header}
          </div>

        </div>
        <div className="py-3 schedule-interview-form-container">
          <div className="">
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

                // console.log("-----vvvvvv-------", values);
                // console.log("-----errors-------", errors);

                return (
                  <Form>
                    <div>
                      {renderStepContent(step, props)}

                    </div>

                    <div className="schedule-bottom">
                      <div className="fixed-bottom">
                        <div className="py-3">
                          <hr className="w-100 mb-4" />
                          <div className="d-flex justify-content-between send-request-btn">
                            <div className="">


                              <ButtonComponent
                                disabled={isSubmitting}
                                type="submit"
                                className={`rounded-1 px-3 py-2 enable ms-4`}
                                name={'SCHEDULE MEEETING'}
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
    </>
  );
};

export default ScheduleStepForm;
