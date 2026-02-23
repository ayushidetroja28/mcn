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

const GenAITest = () => {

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
                                className="ms-2 select-connection-email-invite-input"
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
                                className="ms-2 select-connection-email-invite-input"
                                onChange={(e) => setLastName(e.target.value)}
                            />
                        </div>
                    </Col>
                </Row>
                <div className="px-3 pb-4">
                    <Row>
                        <Col md='6'>
                            <div className="email-label">Email</div>
                            <div className="email p-2">
                                <input
                                    style={{ width: "100%" }}
                                    id='email'
                                    value={email}
                                    placeholder="Email"
                                    type="email"
                                    className="ms-2 select-connection-email-invite-input"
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
                                className="marginBottom select-connection-email-invite-input"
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
                            name="PROCEED TO TEST"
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
            "test_id": 208,
            "test_name": "Generative AI - Campaign",
            "invitation_for": "test_invite",
            "send_to": email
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
                    <span>{`Please use only the test signup link sent to your email. Direct signup on the platform will not activate your test access properly.`}</span>
                </div>

                {/* <div className='mt-3 cursor-pointer' style={{ color: "#ff0000", borderRadius: "4px", padding: "8px", fontSize: "12px" }} onClick={() => clickOnNotReceive()}>
                        <span>{`Did not receive the signup URL ?`}</span>
                    </div> */}

            </ModalBody >
        </Modal >
    )

    return (
        <div className='gen-ai-test'>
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
                        <h1 className="hero-title">Prove Yourself and Win iPad!</h1>
                        <p className="hero-subtitle">Test your skills on Generative AI and prove your expertise across 12 cutting-edge topics</p>

                        <div className="prize-showcase">
                            <div className="ipad-container">
                                <div className="ipad-image">
                                    <img src={TABLET} width={114} />
                                </div>
                                <div className="prize-details">
                                    <h2>iPad</h2>
                                    <div className="prize-value">Latest Apple iPad</div>
                                    <p>Sleek design with advanced features for work and creativity</p>
                                </div>
                            </div>
                        </div>

                        <div className="result-phrases d-flex gap-3 flex-column justify-content-center align-items-center">
                            <div className='d-flex gap-2'>
                                <div style={{ fontSize: "28px" }}>⭐ </div> <div style={{ fontSize: "1.5rem" }} className='my-auto phrase text-white'>Results Announcement</div>
                            </div>
                            <div className='d-flex gap-2'>
                                <div style={{ fontSize: "16px" }}>📅 </div> <div style={{ fontSize: "0.9rem", color: "#d6f0e8" }} className='my-auto'>Results will be displayed on:</div>
                            </div>
                            <div className='d-flex gap-2'>
                                <div style={{ fontSize: "1.9rem", color: "#FFFFFF" }} className='my-auto phrase'>18th August 2025</div>
                            </div>
                            <div className='d-flex gap-2'>
                                <div style={{ fontSize: "16px" }}>🏆 </div> <div style={{ fontSize: "0.9rem", color: "#ffffff" }} className='my-auto phrase'>The top scorer will win the iPad prize!</div>
                            </div>
                        </div>

                        <div className="tempting-phrases">
                            <div className="phrase">🚀 "Are You Ready to Prove Your Generative AI Expertise?"</div>
                            <div className="phrase">💎 "Turn Your AI Knowledge Into a Premium Prize!"</div>
                            <div className="phrase">⚡ "One Comprehensive Test. One iPad. Infinite Possibilities!"</div>
                            <div className="phrase">🎯 "Show Your Mastery Across 12 AI Topics and Win Big!"</div>
                        </div>

                        <div className="stats-section">
                            <div className="stat-card">
                                <div className="stat-number">50+</div>
                                <div>Expert-Level Questions</div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-number">12</div>
                                <div>Core AI Topics</div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-number">1</div>
                                <div>Lucky Winner</div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-number">FREE</div>
                                <div>Entry Cost</div>
                            </div>
                        </div>

                        <div className="cta-section">
                            <button href="https://www.mycareernext.com/" className={offerEnded ? 'cta-button-disable' : `cta-button`} disabled={offerEnded} onClick={() => !offerEnded && setModal(true)}>
                                Take the Test Now!
                            </button>
                        </div>
                    </section>

                    <section className="test-info">
                        <div className='test-info-bg' style={{ padding: "40px", borderRadius: "20px", margin: "40px 0", border: "2px solid #2563eb" }}>
                            <h3 style={{ color: "#2563eb", fontSize: "2rem", textAlign: "center", marginBottom: "25px" }}>
                                <i className="fas fa-clipboard-check"></i> About the Generative AI Skills Test
                            </h3>
                            <p style={{ fontSize: "1.2rem", textAlign: "center", color: "#333", lineHeight: "1.8", marginBottom: "30px" }}>
                                Put your Generative AI knowledge to the ultimate test! Our comprehensive assessment evaluates your expertise across 12 essential topics that define the modern AI landscape. From foundational concepts to advanced implementation techniques, this test covers everything a Generative AI professional needs to know.
                            </p>
                            <Row style={{ marginTop: "30px" }}>
                                <Col md="4" sm="12" style={{ textAlign: "center" }}>
                                    <div style={{ fontSize: "3rem", color: "#2563eb", marginBottom: "10px" }}>🧠</div>
                                    <h4 style={{ color: "#2563eb", marginBottom: "10px" }}>Comprehensive Coverage</h4>
                                    <p style={{ color: "#666" }}>12 core topics from basics to advanced AI concepts</p>
                                </Col>
                                <Col md="4" sm="12" style={{ textAlign: "center" }}>
                                    <div style={{ fontSize: "3rem", color: "#2563eb", marginBottom: "10px" }}>⚡</div>
                                    <h4 style={{ color: "#2563eb", marginBottom: "10px" }}>Expert-Level Questions</h4>
                                    <p style={{ color: "#666" }}>Challenging questions designed by AI professionals</p>
                                </Col>
                                <Col md="4" sm="12" style={{ textAlign: "center" }}>
                                    <div style={{ fontSize: "3rem", color: "#2563eb", marginBottom: "10px" }}>🏆</div>
                                    <h4 style={{ color: "#2563eb", marginBottom: "10px" }}>Prove Your Skills</h4>
                                    <p style={{ color: "#666" }}>Demonstrate your mastery and win the iPad</p>
                                </Col>
                            </Row>
                        </div>
                    </section>

                    <section className="test-topics">
                        <h3>What You'll Be Tested On - 12 Essential Generative AI Topics</h3>
                        <div className="topics-grid">
                            <div className="topic-card">
                                <h4><i className="fas fa-lightbulb"></i> Introduction to Generative AI</h4>
                                <p>Test your understanding of AI that creates new content, from text to images and beyond</p>
                            </div>
                            <div className="topic-card">
                                <h4><i className="fas fa-network-wired"></i> Transformer Architecture</h4>
                                <p>Prove your knowledge of the revolutionary backbone powering modern language models</p>
                            </div>
                            <div className="topic-card">
                                <h4><i className="fas fa-robot"></i> Large Language Models and Types</h4>
                                <p>Demonstrate expertise in GPT, BERT, T5 and different categories of LLMs</p>
                            </div>
                            <div className="topic-card">
                                <h4><i className="fas fa-magic"></i> Prompt Engineering</h4>
                                <p>Show mastery in crafting perfect prompts for optimal AI responses</p>
                            </div>
                            <div className="topic-card">
                                <h4><i className="fas fa-desktop"></i> Running LLM Models Locally</h4>
                                <p>Test your skills in deploying and running language models on local hardware</p>
                            </div>
                            <div className="topic-card">
                                <h4><i className="fas fa-cogs"></i> LLM Pretraining</h4>
                                <p>Prove your understanding of how language models learn from massive datasets</p>
                            </div>
                            <div className="topic-card">
                                <h4><i className="fas fa-tachometer-alt"></i> LLM Inference</h4>
                                <p>Demonstrate knowledge in optimizing model performance and response generation</p>
                            </div>
                            <div className="topic-card">
                                <h4><i className="fas fa-tools"></i> LLM Fine-tuning</h4>
                                <p>Show expertise in customizing models for specific tasks and domains</p>
                            </div>
                            <div className="topic-card">
                                <h4><i className="fas fa-user-check"></i> RLHF</h4>
                                <p>Test your knowledge of Reinforcement Learning with Human Feedback techniques</p>
                            </div>
                            <div className="topic-card">
                                <h4><i className="fas fa-search"></i> RAG Systems</h4>
                                <p>Prove your understanding of Retrieval-Augmented Generation for enhanced AI responses</p>
                            </div>
                            <div className="topic-card">
                                <h4><i className="fas fa-chart-line"></i> LLMOps</h4>
                                <p>Demonstrate expertise in operations and lifecycle management for language models</p>
                            </div>
                            <div className="topic-card">
                                <h4><i className="fas fa-shield-alt"></i> Responsible AI</h4>
                                <p>Show your knowledge of ethics, bias mitigation, and safe AI deployment practices</p>
                            </div>
                        </div>
                    </section>

                    <section className="countdown">
                        <h3>🔥 Limited Time Challenge!</h3>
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
                            <div className="phrase">🎓 "Your Generative AI Skills Are Worth More Than You Think!"</div>
                            <div className="phrase">🏆 "Join the Elite Circle of AI Champions!"</div>
                            <div className="phrase">💪 "Test Taken? Skills Proven? iPad Delivered!"</div>
                        </div>

                        <div className="cta-section">
                            <button href="https://www.mycareernext.com/" className={offerEnded ? 'cta-button-disable' : `cta-button`} disabled={offerEnded} onClick={() => !offerEnded && setModal(true)}>
                                Attempt Test & Win iPad!
                            </button>
                            <p style={{ color: "#666", marginTop: "20px", opacity: "0.8" }}>
                                ✅ Free to enter • ✅ No hidden costs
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

export default GenAITest