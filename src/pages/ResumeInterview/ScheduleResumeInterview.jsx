import { Form, Formik } from "formik";
import { default as React, useState } from 'react';
import * as Icon from "react-feather";
import { ButtonComponent, Loader } from '../../components';
import { interviewValidation } from '../../validations/Validations';
import { scheduleInterviewAPI } from "../../services/slices/sessionSlice";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import ChooseDate from "./ScheduleStep/ChooseDate";
import ThankYouModal from "./Modal/ThankYouModal";

const ScheduleResumeInterview = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [modalSuccessShow, setModalSuccessShow] = useState(false);
    const currentValidationSchema = interviewValidation[4];
    const { loading } = useSelector((state) => state.session);

    async function submitForm(values, actions) {

        dispatch(
            scheduleInterviewAPI({ path: "/interview-requests", data: values })
        ).then((res) => {
            if (res?.data?.statusCode === 200) {
                localStorage.removeItem("resumeInterview");
                localStorage.removeItem("resumeEmail");
                setModalSuccessShow(true);
            } else {
                res?.data?.response && toast.error(res?.data?.response);
            }
        });
        actions.setSubmitting(false);
    }

    function handleSubmit(values, actions) {
        submitForm(values, actions);
        return false;
    }


    const renderStepContent = (step, props) => {
        switch (step) {
            case 0:
                return <ChooseDate {...props} />;
        }
    };

    const submit = () => {
        navigate("/interview/overview");
    }

    return (
        <div className="pt-2 px-4 profile-add-div">
            {loading && <Loader />}
            {modalSuccessShow && <ThankYouModal modal={modalSuccessShow} setModal={setModalSuccessShow} submit={submit} />}
            <div className="step-text">
                {`STEP 1/1`}
            </div>
            <div className="step-header">
                {'Choose Date for schedule resume interview'}
            </div>
            <div className="py-4 schedule-interview-form-container">
                <div className="exp-addedit-div">
                    <Formik
                        initialValues={{
                            subject: "Resume Interview",
                            description: "Resume Interview",
                            interview_date: "",
                            requested_time_slots: [],
                            "interview_type": "resume_evaluation",
                            "email": localStorage.getItem("email"),
                            interviewer_id: 411
                        }}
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
                                    {renderStepContent(0, props)}

                                    <div className="schedule-resume-bottom">
                                        <div className="fixed-bottom">
                                            <div className="py-3">
                                                <hr className="w-100 my-4" />
                                                <div className="d-flex justify-content-between send-request-btn">
                                                    <div className="">

                                                        <ButtonComponent
                                                            disabled={isSubmitting}
                                                            type="submit"
                                                            className={`rounded-1 px-3 py-2 enable ms-4`}
                                                            name={`SCHEDULE INTERVIEW`}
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
    )
}

export default ScheduleResumeInterview