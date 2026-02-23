import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Col, Modal, ModalBody, Row } from 'reactstrap'
import { CloseIcon, TABLET } from '../../../assets'
import FooterContent from '../../LandingPage/FooterContent'
import MainHeaderLinks from '../../LandingPage/MainHeaderLinks'
import SignupSigninDropdown from '../../LandingPage/SignupSigninDropdown'
import * as Icon from "react-feather";
import './index.scss'
import PhoneInput from 'react-phone-input-2'
import { ButtonComponent, Loader } from '../../../components'
import { useDispatch } from 'react-redux'
import { inviteApi, inviteConnectionApi } from '../../../services/slices/connectionSlice'
import { useSelector } from 'react-redux'

const SignupCampaign = () => {

    const navigate = useNavigate();
    const [value, setValue] = useState(null);
    const targetDate = new Date('2025-08-18T23:59:59').getTime();
    const [timeLeft, setTimeLeft] = useState(getTimeRemaining(targetDate));
    const [offerEnded, setOfferEnded] = useState(false);
    const [modal, setModal] = useState(false);
    const [modal2, setModal2] = useState(false);
    const dispatch = useDispatch();
    const [email, setEmail] = useState("");
    const [first_name, setFirstName] = useState("");
    const [last_name, setLastName] = useState("");
    const [phone_number, setPhone] = useState("");

    const { loading } = useSelector((state) => state.connection)
    function isValidEmail(email) {
        return /\S+@\S+\.\S+/.test(email);
    }

    function getTimeRemaining(target) {
        const now = new Date().getTime();
        const difference = target - now;

        if (difference <= 0) {
            return { days: 0, hours: 0, minutes: 0, seconds: 0 };
        }

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        return { days, hours, minutes, seconds };
    }

    useEffect(() => {
        const timer = setInterval(() => {
            const remaining = getTimeRemaining(targetDate);

            setTimeLeft(remaining);
            if (
                remaining.days === 0 &&
                remaining.hours === 0 &&
                remaining.minutes === 0 &&
                remaining.seconds === 0
            ) {
                setOfferEnded(true);
                clearInterval(timer); // Stop the timer once it's ended
            }
        }, 1000);

        return () => clearInterval(timer); // Cleanup
    }, [targetDate]);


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
                        <Col md='6'>
                            <div className="email-label">Phone number</div>
                            <PhoneInput
                                style={{ width: "100%" }}
                                id='number'
                                country={'in'}
                                className="marginBottom "
                                value={phone_number}
                                onChange={(e) => setPhone("+" + e)}
                            />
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
                            disabled={(!isValidEmail(email) || !first_name || !last_name || !phone_number)}
                            name="PROCEED TO SIGNUP"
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
            "phone_number": phone_number,
            "invitation_for": "signup_campaign_invite",
            "send_to": email,
            "token": 10000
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
        <div className=' signup-campaign'>
            {loading && <Loader />}
            {modal && invite}
            {modal2 && afterModal}
            <div className='landing-page'>
                <div className=" position-fixed top-0 " style={{ background: "#FFFFFF", zIndex: 10, width: "100%" }}>
                    <div className="urgency-banner">
                        INDEPENDENCE DAY PROMOTION SALE
                    </div>
                    <div className='main top-bar'>
                        <div className="logWrapper cursor-pointer" onClick={() => navigate("/")}>

                            <span className="myCareerNext">
                                <span className="my-text text-primary">my</span>
                                <span className="career-text text-warning">CareerNext</span>
                            </span>
                        </div>
                        <MainHeaderLinks />
                        {/* <SignupSigninDropdown setValue={setValue} value={value} /> */}
                        <div className='d-flex justify-content-center align-items-center'>
                            <button onClick={() => !offerEnded && setModal(true)} className={offerEnded ? 'enroll-btn-disable' : `enroll-btn`}>{'Enroll Now'}</button>

                        </div>
                    </div>
                </div>
            </div>
            <div className='padding-top-responsive'>
                <div className='px-5 match-candidate-filter extend-top-margin' >

                    <section className="hero-section">
                        <h1 className="hero-title">Independence Day Sale</h1>

                        <h1 className="hero-title"> Win ₹10,000 Credits!</h1>
                        <p className="hero-subtitle">Celebrate freedom with myCareerNext - Join today and unlock premium credits worth ₹10,000 absolutely FREE</p>

                        <div className="credits-showcase">
                            <div className="credits-container">
                                <div className="credits-image">
                                    <i className="fas fa-coins"></i>
                                </div>
                                <div className="credits-details">
                                    {/* <h2>₹10,000 Credits</h2> */}
                                    <div className="credits-value">Worth ₹10,000 premium learning features.</div>
                                    {/* <p>Access all premium features, mentorship sessions, and advanced AI-driven tools</p> */}
                                </div>
                            </div>
                        </div>

                        <div className="tempting-phrases">
                            <div className="phrase">🇮🇳 "Celebrate Independence with Career Freedom - Join the Revolution!"</div>
                            <div className="phrase">💎 "₹10,000 Worth of Premium Features - Our Independence Day Gift to You!"</div>
                            <div className="phrase">⚡ "Independence Day Special - Limited Time Offer!"</div>
                            <div className="phrase">🎯 "Freedom to Excel - Sign Up on Independence Day 2025!"</div>
                        </div>

                        <div className="stats-section">
                            <div className="stat-card">
                                <div className="stat-number">₹10K</div>
                                <div>Free Credits</div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-number">All-in-One</div>
                                <div>Platform</div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-number">Access to All</div>
                                <div>Premium Features</div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-number">FREE</div>
                                <div>Signup</div>
                            </div>
                        </div>

                        <div className="cta-section">
                            <button onClick={() => !offerEnded && setModal(true)} className={offerEnded ? 'cta-button-disable' : `cta-button`}>
                                <i className="fas fa-user-plus"></i> Claim Your ₹10,000 Credits Now!
                            </button>
                        </div>
                    </section>

                    <section className="offerings-section">
                        <h3><i className="fas fa-star"></i> What You Get with myCareerNext</h3>
                        <div className="offerings-grid">
                            <div className="offering-card">
                                {/* <div className="offering-icon">
                                    <i className="fas fa-brain"></i>
                                </div> */}
                                <div className="offering-content">
                                    <h4>Comprehensive, Self-Paced AI-Driven Skill Development</h4>
                                    <p>Learn at your own pace with our advanced AI algorithms that adapt to your learning style and progress, ensuring maximum skill acquisition.</p>
                                </div>
                            </div>

                            <div className="offering-card">
                                {/* <div className="offering-icon">
                                    <i className="fas fa-chart-line"></i>
                                </div> */}
                                <div className="offering-content">
                                    <h4>Unbiased, AI-Powered Skill Assessments</h4>
                                    <p>Get accurate, objective evaluations of your skills with our cutting-edge AI assessment tools that eliminate human bias and provide precise feedback.</p>
                                </div>
                            </div>

                            <div className="offering-card">
                                {/* <div className="offering-icon">
                                    <i className="fas fa-microphone"></i>
                                </div> */}
                                <div className="offering-content">
                                    <h4>AI-Powered Mock Interviews with Real-Time Feedback</h4>
                                    <p>Practice interviews with our intelligent AI system that provides instant, detailed feedback on your performance, body language, and communication skills.</p>
                                </div>
                            </div>

                            <div className="offering-card">
                                {/* <div className="offering-icon">
                                    <i className="fas fa-user-tie"></i>
                                </div> */}
                                <div className="offering-content">
                                    <h4>Personalized Mentoring and Coaching from Industry Experts</h4>
                                    <p>Connect with seasoned professionals who provide tailored guidance, career advice, and industry insights to accelerate your professional growth.</p>
                                </div>
                            </div>

                            <div className="offering-card">
                                {/* <div className="offering-icon">
                                    <i className="fas fa-hands-helping"></i>
                                </div> */}
                                <div className="offering-content">
                                    <h4>Real-World, Hands-On Learning</h4>
                                    <p>Gain practical experience through project-based learning, simulations, and real industry scenarios that prepare you for actual workplace challenges.</p>
                                </div>
                            </div>

                            <div className="offering-card">
                                {/* <div className="offering-icon">
                                    <i className="fas fa-route"></i>
                                </div> */}
                                <div className="offering-content">
                                    <h4>AI-Driven Career Enhancement Plans (CEP)</h4>
                                    <p>Receive personalized career roadmaps powered by AI that analyze market trends, your skills, and goals to create the optimal career trajectory.</p>
                                </div>
                            </div>

                            <div className="offering-card">
                                {/* <div className="offering-icon">
                                    <i className="fas fa-comments"></i>
                                </div> */}
                                <div className="offering-content">
                                    <h4>Continuous Feedback, Peer Reviews, and Professional Recommendations</h4>
                                    <p>Stay motivated with ongoing feedback from peers and professionals, plus earn recommendations that boost your professional credibility.</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="countdown">
                        <h3>🇮🇳 Independence Day Promotion Ends Soon! 🇮🇳</h3>
                        <div className="countdown-timer">
                            <div className="countdown-item">
                                <span className="countdown-number" id="days">{timeLeft.days}</span>
                                <span>Days</span>
                            </div>
                            <div className="countdown-item">
                                <span className="countdown-number" id="hours">{timeLeft.hours}</span>
                                <span>Hours</span>
                            </div>
                            <div className="countdown-item">
                                <span className="countdown-number" id="minutes">{timeLeft.minutes}</span>
                                <span>Minutes</span>
                            </div>
                            <div className="countdown-item">
                                <span className="countdown-number" id="seconds">{timeLeft.seconds}</span>
                                <span>Seconds</span>
                            </div>
                        </div>
                    </section>

                    <section className="hero-section">
                        <div className="tempting-phrases">
                            <div className="phrase">🎓 "Your Career Independence Starts Here!"</div>
                            <div className="phrase">🏆 "Join the Freedom Movement - Transform Your Professional Life!"</div>
                            <div className="phrase">💪 "Independence Day 2025 - The Perfect Day to Start Your Journey!"</div>
                        </div>

                        <div className="cta-section">
                            <button onClick={() => !offerEnded && setModal(true)} className={offerEnded ? 'cta-button-disable' : `cta-button`}>
                                <i className="fas fa-rocket"></i> Get Started & Win ₹10,000 Credits!
                            </button>
                            <p style={{ color: "#666", marginTop: "20px", opacity: "0.8" }}>
                                ✅ Free signup • ✅ Instant credit activation • ✅ No hidden costs
                            </p>

                        </div>

                    </section>
                </div>
            </div>
            <div className='mt-5'>
                <FooterContent />
            </div>
        </div>
    )
}

export default SignupCampaign