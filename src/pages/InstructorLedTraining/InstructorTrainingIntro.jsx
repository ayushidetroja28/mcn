import { Form, Formik } from "formik";
import { useEffect, useState } from "react";
import { Modal } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { ButtonComponent, Input } from "../../components";
import { getMeetingOperationIDAPI, postParticipantInviteAPI } from "../../services/slices/meetingOpSlice";
import { resumeValidation } from "../../validations/Validations";

const InstructorTrainingIntro = () => {
    const dispatch = useDispatch();
    const { id } = useParams();
    const [modal, setModal] = useState(false);

    useEffect(() => {
        dispatch(getMeetingOperationIDAPI({ params: `?meeting_id=${id}` }));
    }, [])

    const { getMeetingOperationIDData } = useSelector((state) => state.meetingOperation);

    const clickOnRegister = (values) => {
        console.log("-------dddd---", values);

        dispatch(postParticipantInviteAPI({
            "meeting_id": id,
            "email": values?.email,
            "scheduled_time": getMeetingOperationIDData?.scheduled_time,
            "duration": getMeetingOperationIDData?.duration,
            "join_link": window.location.origin + `/instructor/room/${window.btoa(JSON.stringify({ id: id, code: getMeetingOperationIDData?.roles?.find(i => i?.role === "guest")?.code, email: values?.email }))}`
        })).then((res) => {
            setModal(false);
            if (res?.data?.status === 200) {
                toast.success("Invitation sent successfully!")
            }
            // console.log("--------res---------", res);

        })
    }

    const EmailAskingModal = (props) => {

        return (
            <Modal {...props} className="interview-modal" centered size="md">

                <Modal.Body className="pb-3 px-sm-3 thank-you-modal give-feedback">
                    <div className='d-flex justify-content-center'>
                        <p style={{ fontSize: "20px", fontWeight: "bold", color: "#7ed321" }}>
                            Email
                        </p>
                    </div>
                    <div className="text-start modal-description">
                        <span>{`Please provide your Email address`}</span>
                    </div>

                    <Formik
                        initialValues={{
                            email: "",
                        }}
                        validationSchema={resumeValidation}
                        validateOnMount
                        enableReinitialize
                        onSubmit={(values) => {
                            clickOnRegister(values);
                        }}
                    >
                        {(formik) => {
                            const { handleChange, handleSubmit, values, errors, touched } =
                                formik;

                            const props = {
                                values,
                                errors,
                                touched,
                            };

                            return (
                                <Form noValidate onSubmit={handleSubmit} className='mt-5 resume'>
                                    <Input
                                        control="input"
                                        type="email"
                                        name="email"
                                        label="Email"
                                        value={values.email}
                                        onChange={handleChange}
                                        {...props}
                                    />

                                    <ButtonComponent
                                        className="auth-submit-btn"
                                        type="submit"
                                        name="Submit"
                                        size="lg"
                                        btnWidth="100%"
                                    />
                                </Form>
                            );
                        }}
                    </Formik>



                </Modal.Body>
            </Modal>
        );
    };

    function formatMeetingTime(meetingTime, durationMinutes) {
        // Parse the meeting time string into a Date object
        const startDate = new Date(meetingTime);

        // Calculate the end time by adding duration in minutes
        const endDate = new Date(startDate.getTime() + durationMinutes * 60000);

        // Format the date
        const optionsDate = { year: 'numeric', month: 'long', day: '2-digit' };
        const formattedDate = startDate.toLocaleDateString('en-US', optionsDate)
            .replace(/(\d+),/, '$1'); // Remove comma after day

        // Format the start and end times
        const optionsTime = { hour: '2-digit', minute: '2-digit', hour12: true };
        const formattedStartTime = startDate.toLocaleTimeString('en-US', optionsTime).replace(' ', '');
        const formattedEndTime = endDate.toLocaleTimeString('en-US', optionsTime).replace(' ', '');

        // Construct the HTML string
        return [formattedDate, formattedStartTime, formattedEndTime];
    }

    // Example usage
    const meetingTime = "2025-09-10 04:15:00";
    const duration = 15;
    console.log(formatMeetingTime(meetingTime, duration));
    return (
        <div className=' justify-content-center align-items-center d-flex flex-column'>
            {modal && <EmailAskingModal show={modal} />}

            <h1 className="my-4">Live Session: {getMeetingOperationIDData?.topic}</h1>
            <p><strong>Date:</strong> {formatMeetingTime(getMeetingOperationIDData?.scheduled_time, getMeetingOperationIDData?.duration)?.[0]} | <strong>Time: </strong> {formatMeetingTime(getMeetingOperationIDData?.scheduled_time, getMeetingOperationIDData?.duration)?.[1]} – {formatMeetingTime(getMeetingOperationIDData?.scheduled_time, getMeetingOperationIDData?.duration)?.[2]}</p>


            <hr className="my-4 w-100" />
            <div className="container">
                <section className="details">
                    <h2>Session Overview</h2>
                    <p>
                        Join us for an insightful live session on <strong>Generative AI</strong>, where we will break down the concepts, applications, and implications of this powerful technology.
                        Whether you're a student, professional, or AI enthusiast, this session will help you understand how Generative AI is shaping the future.
                    </p>
                </section>

                <section className="agenda">
                    <h2>Agenda & Topics</h2>
                    <ul>
                        <li>Introduction to Generative AI</li>
                        <li>How Generative Models Work (LLMs, GANs, Diffusion Models)</li>
                        <li>Applications in Industry (Art, Text, Code, Design, Video)</li>
                        <li>Ethics and Responsible AI Practices</li>
                        <li>Hands-on Use Cases & Live Demos</li>
                        <li>Q&A and Open Discussion</li>
                    </ul>
                </section>

                <section className="audience">
                    <h2>Who Should Attend?</h2>
                    <ul>
                        <li>Students curious about Artificial Intelligence</li>
                        <li>Developers and Data Scientists exploring AI</li>
                        <li>Business professionals seeking AI-driven innovation</li>
                        <li>Anyone interested in the future of technology</li>
                    </ul>
                </section>

                <div className="cta d-flex justify-content-center align-items-center">
                    <div>
                        <ButtonComponent
                            // type="submit"
                            name={"Register Now"}
                            // size="sm"
                            btnWidth={"100%"}
                            onClick={() => setModal(true)}
                        />

                    </div>
                </div>
            </div>
            <hr className="my-3 w-100" />
            <footer>
                &copy; 2025 Live Tech Learning. All rights reserved.
            </footer>
        </div>
    )
}

export default InstructorTrainingIntro