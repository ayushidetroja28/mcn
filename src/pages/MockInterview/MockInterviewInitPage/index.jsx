import { useState } from 'react';
import { useDispatch } from 'react-redux';
import FooterContent from '../../LandingPage/FooterContent';
import MainHeaderLinks from '../../LandingPage/MainHeaderLinks';
import SignupSigninDropdown from '../../LandingPage/SignupSigninDropdown';
import './index.scss';
import * as Icon from "react-feather";
import PhoneInput from 'react-phone-input-2';
import { Col, Modal, ModalBody, Row } from 'reactstrap';
import { CloseIcon } from '../../../assets';
import { ButtonComponent, Loader } from '../../../components';
import { inviteApi } from '../../../services/slices/connectionSlice';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const MockInterviewInitPage = () => {
    const [value, setValue] = useState(null);
    const [modal, setModal] = useState(false);
    const [modal2, setModal2] = useState(false);
    const dispatch = useDispatch();
    const [email, setEmail] = useState("");
    const [first_name, setFirstName] = useState("");
    const [last_name, setLastName] = useState("");
    const navigate = useNavigate();
    const { loading } = useSelector((state) => state.connection)
    function isValidEmail(email) {
        return /\S+@\S+\.\S+/.test(email);
    }

    const invite = (
        <Modal
            isOpen={modal}
            toggle={() => {
                setModal(!modal);
            }}
            className="modal-dialog-centered modal-lg"
        >
            <ModalBody className="p-0 invite-modal">
                <div className="d-flex justify-content-between px-3 pt-4">
                    <div className="modal-name">Personal Details</div>
                    <img
                        className="cursor-pointer"
                        src={CloseIcon}
                        height={24}
                        width={24}
                        alt=""
                        onClick={() => {
                            setModal(false);
                            setEmail("");
                        }}
                    />
                </div>

                <hr className="my-3" />

                <Row className="px-3 pb-4 d-flex feedback">
                    <Col md='6'>
                        <div className="email-label">First name</div>
                        <div className="email p-2">
                            <input
                                style={{ width: "100%" }}
                                id='first_name'
                                value={first_name}
                                placeholder="First name"
                                type="text"
                                className="ms-2 "
                                onChange={(e) => setFirstName(e.target.value)}
                            />
                        </div>
                    </Col>
                    <Col md='6' className="">
                        <div className="email-label">Last name</div>
                        <div className="email p-2">
                            <input
                                style={{ width: "100%" }}
                                id='last_name'
                                value={last_name}
                                placeholder="Last name"
                                type="text"
                                className="ms-2 "
                                onChange={(e) => setLastName(e.target.value)}
                            />
                        </div>
                    </Col>
                </Row>
                <div className="px-3 pb-4">
                    <Row className="d-flex">
                        <Col md='6'>
                            <div className="email-label">Email</div>
                            <div className="email p-2">
                                <input
                                    style={{ width: "100%" }}
                                    id='email'
                                    value={email}
                                    placeholder="Email"
                                    type="email"
                                    className="ms-2 "
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </Col>


                    </Row>
                </div>


                <hr className="my-3" />
                <div className="m-3 d-flex justify-content-end">
                    <div className="send-invite-btn">
                        <ButtonComponent
                            onClick={() => {
                                setModal(false);
                                handleInvite();
                            }}
                            className={isValidEmail(email) ? "enable" : "disable"}
                            disabled={(!isValidEmail(email) || !first_name || !last_name)}
                            name="PROCEED TO MOCK INTERVIEW"
                        />
                    </div>
                </div>
            </ModalBody>
        </Modal>
    );

    const handleInvite = () => {
        dispatch(inviteApi({
            "email": email,
            "first_name": first_name,
            "last_name": last_name,
            "invitation_for": "mock_interview",
        })).then((res) => {
            if (res?.data?.statusCode === 200) {
                setModal(false);
                setModal2(true);
            }
        });
    }

    const afterModal = (
        <Modal
            isOpen={modal2}
            backdrop={true}
            className="modal-dialog-centered modal-md thank-you-modal"
            style={{ maxWidth: "500px" }}
        >
            <div className="d-flex justify-content-end">
                <img
                    className="cursor-pointer"
                    src={CloseIcon}
                    height={24}
                    width={24}
                    alt=""
                    onClick={() => navigate('/')}
                />
            </div>
            {/* <ModalHeader>
                            </ModalHeader> */}
            <ModalBody className="pb-3 px-sm-3 thank-you-modal give-feedback">
                <div className='d-flex justify-content-center'>
                    <p style={{ fontSize: "20px", fontWeight: "bold", color: "#7ed321" }}>
                        Thank you for joining our platform
                    </p>
                </div>
                <div className="text-center modal-description mb-2">
                    <span>{`Welcome to our learning platform! We're glad to have you on board.`}</span>
                </div>
                <div style={{ backgroundColor: "#e3f2fd", border: "1px solid #0867ec", borderRadius: "4px", padding: "16px", fontSize: "12px" }}>
                    <div className='d-flex justify-content-center fw-bold mb-2'>
                        <div style={{ borderRadius: "50%", backgroundColor: "#0867ec", padding: "10px 12px" }} >
                            <Icon.Mail className="ficon my-auto" size={16} color="#FFFFFF" />
                        </div>
                    </div>
                    <div className='d-flex justify-content-center fw-bold mb-1' style={{ color: "#0867ec", fontSize: "14px" }}>
                        Check Your Email
                    </div>
                    <span style={{ color: "#666666" }}>{`We've sent a signup link to your registered email address. Please follow the link sent on email to complete the account setup.`}</span>
                </div>
                <div className='mt-3' style={{ backgroundColor: "#fff3cd", border: "1px solid #9e812d", color: "#9e812d", borderRadius: "4px", padding: "8px", fontSize: "12px" }}>
                    <div className='d-flex justify-content-center fw-bold mb-1'>
                        <Icon.AlertTriangle className="ficon my-auto me-1" size={16} color="#9e812d" />
                        Important
                    </div>
                    <span>{`Please use only the signup link sent to your email. Direct signup on the platform will not activate your credits access properly.`}</span>
                </div>

                {/* <div className='mt-3 cursor-pointer' style={{ color: "#ff0000", borderRadius: "4px", padding: "8px", fontSize: "12px" }} onClick={() => clickOnNotReceive()}>
                            <span>{`Did not receive the signup URL ?`}</span>
                        </div> */}

            </ModalBody >
        </Modal >
    )

    return (
        <div>
            {loading && <Loader />}
            {modal && invite}
            {modal2 && afterModal}
            <div className='landing-page'>

                <div className="main position-fixed top-0 top-bar" style={{ background: "#FFFFFF" }}>

                    <div className="logWrapper">
                        <span className="myCareerNext cursor-pointer" onClick={() => {
                            window.location = window.location.origin;
                        }}>
                            <span className="my-text text-primary">my</span>
                            <span className="career-text text-warning">CareerNext</span>
                        </span>
                    </div>

                    <MainHeaderLinks />
                    <SignupSigninDropdown setValue={setValue} value={value} />
                </div>
            </div>
            <div className='padding-top-responsive'>

                <div className='mock-init-page'>

                    <section className="hero">
                        <div className="container">
                            <h1>AI-Powered Mock Interview Practice</h1>
                            <p className='text-white'>Experience realistic interview scenarios with our intelligent AI interviewer. Get personalized feedback, improve your responses, and boost your confidence before the real interview.</p>
                            <a className="cta-button" onClick={() => setModal(true)}>Start Your Practice Interview</a>
                        </div>
                    </section>

                    <section className="video-section">
                        <div className="container">
                            <h2>See How It Works</h2>
                            <p>Watch our demo to understand the complete mock interview experience</p>
                            <div className="video-wrapper">
                                <div className="video-placeholder">

                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="features">
                        <div className="container">
                            <h2>Powerful Features for Interview Success</h2>
                            <div className="features-grid">
                                <div className="feature-card">
                                    <div className="feature-icon">🎥</div>
                                    <h3>Real-Time Video Interview</h3>
                                    <p>Practice with live video and audio feedback. See yourself and the AI interviewer just like a real interview setting with webcam and microphone enabled.</p>
                                </div>
                                <div className="feature-card">
                                    <div className="feature-icon">🤖</div>
                                    <h3>AI-Powered Interviewer</h3>
                                    <p>Our intelligent agent asks relevant questions based on your resume and selected job role, with dynamic follow-up questions based on your responses.</p>
                                </div>
                                <div className="feature-card">
                                    <div className="feature-icon">📄</div>
                                    <h3>Resume-Based Questions</h3>
                                    <p>Upload your resume and get personalized questions tailored to your experience, skills, and the specific job role you're preparing for.</p>
                                </div>
                                <div className="feature-card">
                                    <div className="feature-icon">📊</div>
                                    <h3>Detailed Feedback & Analysis</h3>
                                    <p>Receive comprehensive feedback on your performance including communication skills, content quality, body language, and areas for improvement.</p>
                                </div>
                                <div className="feature-card">
                                    <div className="feature-icon">🎬</div>
                                    <h3>Interview Recording</h3>
                                    <p>Get access to your complete interview recording to review your performance, identify weak points, and track your progress over time.</p>
                                </div>
                                <div className="feature-card">
                                    <div className="feature-icon">💼</div>
                                    <h3>Multiple Job Roles</h3>
                                    <p>Practice for various positions across different industries. Select your target role and get industry-specific interview questions.</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="how-it-works">
                        <div className="container">
                            <h2>How It Works</h2>
                            <div className="steps">
                                <div className="step">
                                    <div className="step-number">1</div>
                                    <div className="step-content">
                                        <h3>Upload Your Resume</h3>
                                        <p>Start by uploading your current resume. Our AI will analyze your background, skills, and experience to prepare relevant questions.</p>
                                    </div>
                                </div>
                                <div className="step">
                                    <div className="step-number">2</div>
                                    <div className="step-content">
                                        <h3>Select Your Job Role</h3>
                                        <p>Choose the job position you're preparing for. This helps our AI tailor questions specific to that role and industry.</p>
                                    </div>
                                </div>
                                <div className="step">
                                    <div className="step-number">3</div>
                                    <div className="step-content">
                                        <h3>Enable Camera & Microphone</h3>
                                        <p>Grant access to your webcam and microphone. You'll see both yourself and the AI interviewer on screen during the interview.</p>
                                    </div>
                                </div>
                                <div className="step">
                                    <div className="step-number">4</div>
                                    <div className="step-content">
                                        <h3>Participate in Live Interview</h3>
                                        <p>Answer questions naturally as the AI interviewer asks you about your experience, skills, and situational scenarios. The AI will ask follow-up questions based on your responses.</p>
                                    </div>
                                </div>
                                <div className="step">
                                    <div className="step-number">5</div>
                                    <div className="step-content">
                                        <h3>Review Feedback & Recording</h3>
                                        <p>After completion, receive a detailed analysis report with actionable feedback. Review your interview recording to identify areas for improvement.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="benefits">
                        <div className="container">
                            <h2>Why Practice With Mock Interviews?</h2>
                            <div className="benefits-grid">
                                <div className="benefit-item">
                                    <h3>Build Confidence</h3>
                                    <p>Reduce interview anxiety by practicing in a safe, judgment-free environment before the actual interview.</p>
                                </div>
                                <div className="benefit-item">
                                    <h3>Improve Communication</h3>
                                    <p>Refine your verbal and non-verbal communication skills with instant feedback on your responses.</p>
                                </div>
                                <div className="benefit-item">
                                    <h3>Perfect Your Answers</h3>
                                    <p>Learn to structure clear, concise, and impactful answers to common and challenging interview questions.</p>
                                </div>
                                <div className="benefit-item">
                                    <h3>Identify Weak Areas</h3>
                                    <p>Discover gaps in your preparation and knowledge that need more attention before the real interview.</p>
                                </div>
                                <div className="benefit-item">
                                    <h3>Practice Anytime</h3>
                                    <p>No scheduling needed. Practice at your convenience, as many times as you want, until you feel ready.</p>
                                </div>
                                <div className="benefit-item">
                                    <h3>Track Progress</h3>
                                    <p>Monitor your improvement over multiple sessions with recorded interviews and performance analytics.</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="cta-section">
                        <div className="container">
                            <h2>Ready to Ace Your Next Interview?</h2>
                            <p className='text-white'>Start practicing today and boost your interview performance with AI-powered feedback</p>
                            <a className="cta-button" onClick={() => setModal(true)}>Get Started Now</a>
                        </div>
                    </section>
                </div>
            </div>
            <FooterContent />
        </div>
    )
}

export default MockInterviewInitPage