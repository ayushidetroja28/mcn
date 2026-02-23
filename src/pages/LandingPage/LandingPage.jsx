import React, { useEffect, useState } from "react";
import Card from "react-bootstrap/Card";
import { CheckCircle, Plus } from "react-feather";
import { Helmet } from "react-helmet";
import { BsArrowUp } from "react-icons/bs";
import ReactPlayer from "react-player";
import { useNavigate } from "react-router-dom";
import { Element, Link } from 'react-scroll';
import { Col, Popover, PopoverBody, Progress, Row, UncontrolledPopover } from "reactstrap";
import Slider from "react-slick";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import { BADGE1, BADGE2, BADGE3, BADGE4, BADGE5, BADGE6, BADGE7, CEP_STEP_1, CEP_STEP_2, COACH_IMAGE, COMMUNITY, FEEDBACK_CARD, FLOWER_WITH_GIRL, INSTAGRAM_PNG, INTERVIEWER_STEP_1, INTERVIEW_IMAGE, JOB_IMAGE, LEARN_IMAGE, LINKEDIN_PNG, MENTOR_IMAGE, QUESTION, QUESTION2, RECRUITER, TEST_IAMGE, TRAINING_IMAGE, TWITTER_PNG, UP_ARROW, YOUTUBE_PNG } from "../../assets";
import landingpage from "../../assets/images/LandingPage-1.jpg";
import spider from "../../assets/images/spider-profile.png";
import { ButtonComponent } from "../../components";
import "./LandingPage.scss";
import SignupSigninDropdown from "./SignupSigninDropdown";
import moment from "moment";
import MainHeaderLinks from "./MainHeaderLinks";
import FooterContent from "./FooterContent";
import { chatBotAPI } from "../../services/slices/authSlice";
import { useDispatch } from "react-redux";
import { FaRocketchat } from "react-icons/fa";
import ChatBot from "./ChatBot";
import CreditCourseLandingPage from "./CreditCourseLandingPage";
import CourseCards from "./CourseCards";

const LandingPage = () => {
  const navigate = useNavigate();
  const [value, setValue] = useState(null);
  const dispatch = useDispatch();

  const handleScroll = () => {
    if (window.pageYOffset < 3560) {
      setActive(0);
    } else if (window.pageYOffset < 6399 && window.pageYOffset > 3560) {
      setActive(1);
    } else if (window.pageYOffset < 9640 && window.pageYOffset > 6400) {
      setActive(2);
    } else if (window.pageYOffset < 12500) {
      setActive(3);
    } else if (window.pageYOffset > 12501) {
      setActive(4);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);


  const scrollToPoint = (y) => {
    window.scrollTo(0, y);
  };



  const [active, setActive] = useState(0);

  const changeTab = (active) => {
    // setActive(active);
    if (active === 0) {
      scrollToPoint(0);
    }
  }

  const icon = (index) => {
    return index === 0 ? BADGE1 : index === 1 ? BADGE2 : index === 2 ? BADGE3 : index === 3 ? BADGE4 : index === 4 ? BADGE5 : index === 5 ? BADGE6 : BADGE7;
  }

  const ogData = {
    title: 'Career Guidance, Job Training & Preparation | myCareerNext',
    description: 'Explore career opportunities with myCareerNext. Get professional training, career guidance, and access to top job openings. Start your career journey today!',
    url: 'https://mycareernext.com/',
    image: 'https://s3mcnfiles.s3.ap-south-1.amazonaws.com/logo/Modern+Brand+Name+Initials+Typography+Logo.svg',
    siteName: 'myCareerNext',
  };

  const settings = {
    // dots: true,
    // infinite: true,
    // speed: 500,
    autoplay: true,
    autoplaySpeed: 2000,
    slidesToShow: 3,
    slidesToScroll: 1,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          initialSlide: 1
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };

  const [showGoTop, setShowGoTop] = useState(false)

  const handleVisibleButton = () => {
    setShowGoTop(window.pageYOffset > 50)
  }

  useEffect(() => {
    window.addEventListener('scroll', handleVisibleButton)
  }, [])

  const [showChat, setShowChat] = useState(false);

  return (
    <div>
      <div className="chat-bottom-button-css">
        <div className="chat-bottom">
          <div className="fixed-bottom">
            <div className="d-flex justify-content-end pe-2 pb-2">
              <div id="UncontrolledPopover" className="chat-now-btn" onClick={() => setShowChat(!showChat)}
                style={{ cursor: 'pointer' }}>
                <FaRocketchat color="white" size={16} className="my-auto" /><div className="ms-1 text-no-wrap">CHAT NOW</div>
              </div>
            </div>


            <Popover
              placement="bottom"
              isOpen={showChat}
              target="UncontrolledPopover"
              toggle={() => setShowChat(!showChat)}
            >


              <PopoverBody className="p-0">
                <div
                  style={{ width: "350px", height: "500px", minHeight: "500px", paddingRight: "-20px" }}
                >
                  <ChatBot onClose={() => setShowChat(false)} />
                </div>
              </PopoverBody>
            </Popover>
          </div>
        </div>
      </div>
      <Helmet>
        {/* Open Graph Meta Tags */}
        <meta property="og:title" content={ogData.title} />
        <meta property="og:description" content={ogData.description} />
        <meta property="og:url" content={ogData.url} />
        <meta property="og:image" content={ogData.image} />
        <meta property="og:site_name" content={ogData.siteName} />
        {/* You can add more Open Graph tags as needed */}

        {/* Other standard meta tags */}
        <meta name="description" content={ogData.description} />
        {/* Other meta tags as needed */}
      </Helmet>
      <link rel="canonical" href="https://mycareernext.com/" />
      <div className="landing-page">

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
        <div className="new-credit-course-padding">

          <CourseCards />
        </div>


        <div className="middle mt-5 d-flex justify-content-between column-direction-main w-100" style={{ minWidth: window.innerWidth }}>
          <div className="matter width">
            <span className="ready">ARE YOU READY TO UPGRADE YOUR SKILLS?</span>
            <h1 className="journey">The journey of thousands of miles begins with one step.</h1>
            <span className="myCareerNext-produ">
              <span className="text-style-1">myCareerNext</span><span className="text-style-2"> – </span>product for <span className="text-style-3">career enhancement </span>and <span className="text-style-4">recruitment </span>that will leverage extensive <span className="text-style-5">analytics </span>and will involve <span className="text-style-6">ML </span>and <span className="text-style-7">AI </span>to create a defined career path for aspiring professionals.
            </span>

            <div className="my-4">
              <div>
                <span className="sub-data me-2">Get Certificates</span> . <span className="sub-data mx-2">Get Mentorship</span> . <span className="sub-data mx-2">Job Connector</span>
              </div>
            </div>
            <div className="two-button-direction">
              <ButtonComponent className="primary d-flex" name="EXPLORE OUR OFFERINGS" onClick={() => navigate(`/explore-extend`)} />

              <ButtonComponent className="primary d-flex ms-1" name="INITIATE INTERVIEW" onClick={() => { localStorage.setItem("guest_user", true); navigate("/resume_interview") }} />
            </div>
          </div>
          <div className="width landing-page-first-img">
            <img src={landingpage} className="img1" alt="page1" />
          </div>
        </div>

      </div>

      <div className="welcome d-flex flex-column justify-content-center align-items-center" style={{ minWidth: window.innerWidth }}>
        {/* <h2>Learning with mycareernext</h2> */}
        <div className="heading">
          Welcome to myCareerNext
        </div>
        <div className="sub-heading mt-3">
          The skills people and businesses need to succeed are changing. No matter where you are in your career or what field you work in, you can change the skills and career you want with us at any time. Get your personalised career enhancement plan and grow in your career!
        </div>
        <div className="mt-4 video">
          <ReactPlayer
            url="https://youtu.be/t96c_pKd4C4"
            playing={false}
            width="100%"
            height="100%"
            on
            controls={true}
          />
        </div>

      </div>

      <div className="achive" style={{ minWidth: window.innerWidth }}>
        <div className="heading">
          BENEFITS OF MYCAREERNEXT
        </div>
        <div className="sub-heading mt-3">
          What can you achieve with myCareerNext
        </div>

        <Row className=" match-height">
          <Col md="4" className="mt-5">
            <div className="shadow-lg bg-white rounded-4 left-card py-5 px-3 my-auto">
              <div className="heading">
                myCareerNext
              </div>
              <div className="sub-heading mt-3">
                All in One Place
              </div>
              <div className="my-5">
                <div className="d-flex mt-1">
                  <CheckCircle color="#7ed321" width={14} />
                  <div className="data my-auto ms-2">Candidate</div>
                </div>
                <div className="d-flex mt-1">
                  <CheckCircle color="#7ed321" width={14} />
                  <div className="data my-auto ms-2">Interviewer</div>
                </div>
                <div className="d-flex mt-1">
                  <CheckCircle color="#7ed321" width={14} />
                  <div className="data my-auto ms-2">Mentor</div>
                </div>
                <div className="d-flex mt-1">
                  <CheckCircle color="#7ed321" width={14} />
                  <div className="data my-auto ms-2">Coach</div>
                </div>
                <div className="d-flex mt-1">
                  <CheckCircle color="#7ed321" width={14} />
                  <div className="data my-auto ms-2">Recruiter</div>
                </div>
              </div>
              <div className="bottom-one">
                OUR GREAT FEATURES
              </div>
              <div className="bottom-two mt-3">
                will always help you achieve
                your goals
              </div>
            </div>
          </Col>
          <Col md="3" className="mx-3 mt-5">
            <div className="h-100 d-flex flex-column justify-content-between">
              <div className="">
                <div className="Rectangle1">
                </div>
                <div className="rectangle">
                  <div className="heading my-3">
                    Domain specific courses
                  </div>
                  <div className="body">
                    These courses are designed to provide structured learning experiences, to help individuals acquire new abilities or deepen existing ones.
                  </div>
                </div>
              </div>
              <div className="mt-2">
                <div className="Rectangle2">
                </div>
                <div className="rectangle">
                  <div className="heading my-3">
                    Tests & Interviews
                  </div>
                  <div className="body">
                    Assess your skills through tests and interviews to pinpoint areas for improvement and development.
                  </div>
                </div>
              </div>
            </div>
          </Col>
          <Col md="3" className="mx-3 mt-5">
            <div className="h-100 d-flex flex-column justify-content-between">
              <div className="">
                <div className="Rectangle3">
                </div>
                <div className="rectangle">
                  <div className="heading my-3">
                    Life Time Access
                  </div>
                  <div className="body">
                    You will have lifetime access to all your training sessions, tests, interviews, and more, allowing you to review them at your convenience.
                  </div>
                </div>
              </div>
              <div className="mt-2">
                <div className="Rectangle4">
                </div>
                <div className="rectangle">
                  <div className="heading my-3">
                    Expert Sessions
                  </div>
                  <div className="body">
                    Engage with our seasoned coaches and mentors who will support you on your path to advancing to the next stage in your professional journey.
                  </div>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </div>

      <div className="learning" style={{ minWidth: window.innerWidth }}>
        <Row className="match-height">
          <Col md="6" sm="12" className="mt-3">
            <div className="d-flex justify-content-center landing-page-second-img">
              <img src={LEARN_IMAGE} alt="Personalized learning" />
            </div>
          </Col>
          <Col md="5" sm="12" className="ms-3 mt-3">
            <div className="w-100">
              <div className="heading">
                CANDIDATE FEATURES
              </div>
              <div className="sub-heading mt-3">
                Personalized learning for the Candidates
              </div>
              <div className="body mt-3">
                Candidates learn at their individual pace, initially focusing on identified gaps and subsequently accelerating their learning journey.
              </div>
              <div className="d-flex mt-4">
                <div>
                  <span className="sub-data me-2">Test</span> . <span className="sub-data mx-2">Training</span> . <span className="sub-data mx-2">Interview</span> . <span className="sub-data mx-2">Session</span> . <span className="sub-data mx-2">Job</span>
                </div>
              </div>
              <div className="d-flex mt-4">
                <div className="d-flex">
                  <Link
                    // activeClass="active"
                    to="candidate-main-data"
                    spy={true}
                    smooth={true}
                    offset={50}
                    duration={300}
                  >
                    <ButtonComponent className="primary d-flex" name="VIEW ALL FEATURES" />
                  </Link>

                  <ButtonComponent className="primary d-flex ms-3" name="SIGNUP AS A CANDIDATE" onClick={() => { localStorage.setItem("user_type", "candidate"); navigate("/signup") }} />
                </div>
              </div>
            </div>
          </Col>
        </Row>

      </div>

      <div className="gamification" style={{ minWidth: window.innerWidth }}>
        <Row className="match-height">
          <Col md="6" sm="12" className="mt-4 d-flex justify-content-center align-items-center flex-column">
            <div className="heading text-start">
              Gamification
            </div>
            <div className="sub-heading text-start mt-5">
              Levels of Gamification
            </div>
            <div style={{ width: "300px" }}>
              <div className="w-100">
                <div className="d-flex justify-content-between mt-3">
                  <div className="d-flex">
                    <div className="circle1"></div>
                    <div className="sub-data my-auto ms-2">
                      Profile Score
                    </div>
                  </div>
                  <Plus className="#9e9e9e" />
                </div>
                <hr />
                <div className="d-flex justify-content-between mt-3">
                  <div className="d-flex">
                    <div className="circle2"></div>
                    <div className="sub-data my-auto ms-2">
                      Level
                    </div>
                  </div>
                  <Plus className="#9e9e9e" />
                </div>
                <hr />
                <div className="d-flex justify-content-between mt-3">
                  <div className="d-flex">
                    <div className="circle3"></div>
                    <div className="sub-data my-auto ms-2">
                      Rank
                    </div>
                  </div>
                  <Plus className="#9e9e9e" />
                </div>
                <hr />
                <div className="d-flex justify-content-between mt-3">
                  <div className="d-flex">
                    <div className="circle4"></div>
                    <div className="sub-data my-auto ms-2">
                      Badge
                    </div>
                  </div>
                  <Plus className="#9e9e9e" />
                </div>
                <hr />
                <div className="d-flex justify-content-between mt-3">
                  <div className="d-flex">
                    <div className="circle5"></div>
                    <div className="sub-data my-auto ms-2">
                      Avatar
                    </div>
                  </div>
                  <Plus className="#9e9e9e" />
                </div>
                <hr />
              </div>
            </div>
          </Col>

          <Col md="6" sm="12" className="mt-4 card-col">
            <Card className="graph-div px-5">
              <div className="Polygon-Copy-4">
                <div className="Bitmap">
                  <Card.Img
                    className="spider-img"
                    variant="top"
                    src={spider}
                  />
                </div>
              </div>
              <Card.Body>
                <Card.Title>BEGINNER</Card.Title>
                <Card.Text>spiderman</Card.Text>
                <div className="d-flex justify-content-between graph-text profile-score">
                  <div className="">
                    <h4>20</h4>
                    <p>PROFILE SCORE</p>
                  </div>
                  <div className="boder-divider">
                    <h4>0</h4>
                    <p>LEVEL</p>
                  </div>
                  <div>
                    <h4>{2}/{20}</h4>
                    <p>RANK</p>
                  </div>
                </div>
                <div className="chart">
                  <h6>Graph of evolvement</h6>
                  <div className="d-flex flex-column flex-xs-column flex-sm-row flex-lg-row flex-xl-row align-items-center justify-content-between">
                    {/* <Charts /> */}
                    <div className="shadow-sm rounded-2 p-1 bg-white graph-box" style={{ width: "170px" }}>
                      <span className="graph-box-text">
                        Start your <span className="graph-box-coin-count">MCN</span> journey to grow in your career!!
                      </span>
                    </div>
                    <div className="chart-lef-text">
                      <p>Score change by</p>
                      <h4>
                        2.3% <BsArrowUp />
                      </h4>
                    </div>
                  </div>
                </div>
                <div className="hexagon-wrapper">
                  {([1, 2, 3, 4, 5, 6, 7]?.map((item, index) => <div className='position-relative' key={index}>
                    <img src={icon(index)} width={48} height={48} />
                  </div>))}
                </div>
              </Card.Body>
            </Card></Col>
        </Row>
      </div>

      <Element name="candidate-main-data" className="element" style={{ minWidth: window.innerWidth }}>
        <>
          {/* test */}
          <div className="test w-100">
            <div className="d-flex justify-content-between column-direction w-100">
              <div className="card1 width mt-4" style={{ maxWidth: "300px" }}>
                <img src={TEST_IAMGE} alt="Avatar" style={{ width: "100%" }} />
                <div className="container1">
                  <div className="header mt-1">Cryptography & Network Security</div>
                  <div className="mt-1"><span className="question">No. of questions : </span><span className="answer">20</span></div>
                  <div className="mt-1"><span className="question">Total Marks : </span><span className="answer">50</span></div>
                  <div className="mt-1"><span className="question">Duration : </span><span className="answer">60 mins</span></div>
                  <div className="mt-1"><span className="question">Exam Date : </span><span className="answer">11 Mar 2024, 3:00 PM</span></div>

                  <ButtonComponent className="w-100 my-2 primary d-flex justify-content-center" name="TAKE TEST" onClick={() => { localStorage.setItem("user_type", "candidate"); navigate("/signin") }} />
                </div>

              </div>
              <div className="ms-4 width mt-4">
                <div className="header">
                  Test
                </div>
                <div className="sub-header mt-5">
                  The test will evaluate your priorities and identify the areas where your goals align.
                </div>
                <div className="body mt-4">
                  The test primarily comprises technical questions related to the skills you have chosen during profile completion.
                  Additionally, you have the option to manually select a test based on your skill preferences. This evaluation provides a comprehensive overview of your technical strengths and weaknesses.
                </div>
              </div>
            </div>
          </div>
          {/* training */}
          <div className="test w-100">
            <div className="d-flex justify-content-between column-direction w-100">
              <div className="ms-4 width mt-4">
                <div className="header">
                  Training
                </div>
                <div className="sub-header mt-5">
                  Elevate your expertise with our cutting-edge training programs tailored to your professional goals.
                </div>
                <div className="body mt-4">
                  Immerse yourself in hands-on learning experiences designed to enhance your practical skills and knowledge
                </div>
              </div>
              <div className="card1 width mt-4" style={{ maxWidth: "300px" }}>
                <img src={TRAINING_IMAGE} alt="Avatar" style={{ width: "100%" }} />
                <div className="container1">

                  <div className="header mt-1">Reinforcement learning</div>
                  <div className="mt-1"><span className="question">Duration : </span><span className="answer">2 hrs</span></div>

                  <ButtonComponent className="w-100 my-2 primary d-flex justify-content-center" name="START TRAINING" onClick={() => { localStorage.setItem("user_type", "candidate"); navigate("/signin") }} />
                </div>

              </div>

            </div>

          </div>
          {/* interview */}
          <div className="test w-100">
            <div className="d-flex justify-content-between column-direction w-100">
              <div className="card1 width mt-4" style={{ maxWidth: "300px" }}>
                <img src={INTERVIEW_IMAGE} alt="Avatar" style={{ width: "100%" }} />
                <div className="container1">

                  <div className="header mt-1">Machine Learning</div>
                  <div className="mt-1"><span className="question">Rating : </span><span className="answer">4.5</span></div>
                  <div className="mt-1"><span className="question">Company : </span><span className="answer">Techknowledge.io</span></div>
                  <div className="mt-1"><span className="question">Experience : </span><span className="answer">5 years</span></div>
                  <div className="mt-1"><span className="question">Coin : </span><span className="answer">200</span></div>

                  <ButtonComponent className="w-100 my-2 primary d-flex justify-content-center" name="SELECT INTERVIEWER" onClick={() => { localStorage.setItem("user_type", "candidate"); navigate("/signin") }} />
                </div>

              </div>
              <div className="ms-4 width mt-4">
                <div className="header">
                  Interview
                </div>
                <div className="sub-header mt-5">
                  Schedule an interview with our seasoned interviewers possessing extensive expertise.
                </div>
                <div className="body mt-4">
                  The interview results will include comprehensive feedback on your strengths, weaknesses, opportunities, and threats
                </div>
              </div>
            </div>
          </div>
          {/* coach/mentor session */}
          <div className="test w-100">
            <div className="d-flex justify-content-between column-direction w-100">

              <div className="ms-4 width mt-4">
                <div className="header">
                  Coach/Mentor Session
                </div>
                <div className="sub-header mt-5">
                  A Coach/Mentor session is a dedicated time for individuals to collaborate with experienced guides who provide personalized support and insights.
                </div>
                <div className="body mt-4">
                  These sessions offer a valuable opportunity for mentees to receive guidance, set goals, and navigate challenges in their professional journey. Through a blend of mentorship and coaching, participants gain a deeper understanding of their strengths and areas for development, fostering a path to personal and career growth.
                </div>
              </div>
              <div className="card1 width mt-4" style={{ maxWidth: "300px" }}>
                <img src={COACH_IMAGE} alt="Avatar" style={{ width: "100%" }} />
                <div className="container1">

                  <div className="header mt-1">Internet of Things</div>
                  <div className="mt-1"><span className="question">Rating : </span><span className="answer">4.5</span></div>
                  <div className="mt-1"><span className="question">Company : </span><span className="answer">Techknowledge.io</span></div>
                  <div className="mt-1"><span className="question">Experience : </span><span className="answer">5 years</span></div>
                  <div className="mt-1"><span className="question">Coin : </span><span className="answer">200</span></div>

                  <ButtonComponent className="w-100 my-2 primary d-flex justify-content-center" name="SCHEDULE SESSION" onClick={() => { localStorage.setItem("user_type", "candidate"); navigate("/signin") }} />
                </div>

              </div>
            </div>
          </div>
          {/* job */}
          <div className="test w-100">
            <div className="d-flex justify-content-between column-direction w-100">
              <div className="card1 width mt-4" style={{ maxWidth: "300px" }}>
                <img src={JOB_IMAGE} alt="Avatar" style={{ width: "100%" }} />
                <div className="container1">

                  <div className="header mt-1">Neural Network</div>
                  <div className="mt-1"><span className="question">Techknowledge Pvt Ltd</span></div>
                  <div className="mt-1"><span className="question">Experience : </span><span className="answer">3-7 years</span></div>
                  <div className="mt-1"><span className="question">Salary : </span><span className="answer">4,00,000 - 8,00,000 P.A.</span></div>
                  <div className="mt-1"><span className="question">Location : </span><span className="answer">Mumbai</span></div>

                  <ButtonComponent className="w-100 my-2 primary d-flex justify-content-center" name="APPLY" onClick={() => { localStorage.setItem("user_type", "candidate"); navigate("/signin") }} />
                </div>

              </div>
              <div className="ms-4 width mt-4">
                <div className="header">
                  Job
                </div>
                <div className="sub-header mt-5">
                  We are committed to connecting you with the most suitable job opportunities that align with your skills, qualifications, and career aspirations.
                </div>
                <div className="body mt-4">
                  Our goal is to meticulously match your unique talents and experiences with positions that not only meet your professional goals but also provide a fulfilling and rewarding work environment. Through our dedicated efforts, we aim to facilitate a seamless and successful transition into a role that resonates with your expertise and contributes to your overall career advancement.
                </div>
              </div>
            </div>
          </div>
        </>
      </Element>

      <Element name="counsellors" className="element" style={{ minWidth: window.innerWidth }}>
        <>
          {/* role */}
          <div className="role w-100">
            <div className="d-flex justify-content-between column-direction w-100">
              <div className="width mt-4">
                <div className="heading">
                  WHO IS AN INTERVIEWER?
                </div>
                <div className="sub-heading mt-5">
                  Role of an Interviewer to achieve your career goal
                </div>
                <div className="body mt-4">
                  During an interview, the interviewer will commonly pose traditional or behavioral questions to evaluate both your technical expertise and soft skills. This evaluation offers the interviewer a holistic understanding of the candidate, including strengths and weaknesses, allowing them to provide feedback on overcoming any identified challenges.
                </div>

                <div className="d-flex mt-4">
                  <div>
                    <span className="sub-data me-2">Takes Interview</span> . <span className="sub-data mx-2">Give Feedback</span> . <span className="sub-data mx-2">Receive Feedback</span>
                  </div>
                </div>
                <div className="d-flex mt-4">
                  <div className="d-flex">
                    <ButtonComponent className="primary d-flex" name="SIGNUP AS AN INTERVIEWER" onClick={() => { localStorage.setItem("user_type", "interviewer"); navigate("/signup/interviewer") }} />
                  </div>
                </div>
              </div>
              <div className="width mt-4 landing-page-third-img">
                <img src={INTERVIEWER_STEP_1} alt="Role of an Interviewer" />
              </div>
            </div>
          </div>

          {/* feedback */}
          <div className="role w-100">
            <div className="d-flex justify-content-between column-direction w-100">
              <div className="width mt-4 landing-page-third-img">
                <img src={FEEDBACK_CARD} alt="Feedback" />
              </div>
              <div className="width mt-4">
                <div className="header">
                  Feedback
                </div>
                <div className="body mt-4">
                  <span className="text-black">
                    The candidate is encouraged to offer feedback on the training, interviewer, coach, and mentor.
                  </span>
                  <br className="mt-1" />
                  This input is invaluable to us as it ensures that we capture the perspective of our customers, enabling us to take corrective measures and enhance overall customer satisfaction.
                </div>


              </div>

            </div>
          </div>

          {/* mentor-coach */}
          <div className="role w-100">
            <div className="d-flex justify-content-between column-direction w-100">
              <div className="width mt-4">
                <div className="heading">
                  WHO IS A MENTOR/COACH?
                </div>
                <div className="sub-heading mt-5">
                  Role of a Mentor/Coach to achieve your career goal
                </div>
                <div className="body mt-4">
                  A Coach/Mentor provides support, encouragement, and motivation throughout your journey. They assist you in maintaining your personal commitments by collaboratively setting goals, staying on course, and meeting deadlines.
                </div>

                <div className="d-flex mt-4">
                  <div>
                    <span className="sub-data me-2">Takes Session</span> . <span className="sub-data mx-2">Give Feedback</span> . <span className="sub-data mx-2">Receive Feedback</span>
                  </div>
                </div>
                <div className="d-flex mt-4">
                  <div className="d-flex">
                    <ButtonComponent className="primary d-flex" name="SIGNUP AS A MENTOR/COACH" onClick={() => { localStorage.setItem("user_type", "mentor"); navigate("/signup/mentor") }} />
                  </div>
                </div>
              </div>
              <div className="width mt-4 landing-page-third-img">
                <img src={MENTOR_IMAGE} />
              </div>
            </div>
          </div>

          {/* MCN counsellor  */}
          <div className="role w-100">
            <div className="d-flex justify-content-between column-direction w-100">
              <div className="width mt-4">
                <div className="header">
                  Why become a MCN Counsellor?
                </div>
                <div className="body mt-4">
                  Discover the significant impact a Mentor/Coach/Interviewer can have on a candidate, and learn how counsellors can leverage an advanced platform to enhance their career counseling practice through the calculations provided below.
                </div>
              </div>
              <div className="width mt-4 landing-page-forth-img">
                <img src={FLOWER_WITH_GIRL} />
              </div>
            </div>

            <div className="d-flex justify-content-between column-direction w-100">
              <div className="width mt-5">
                <div className="header">
                  For Candidates
                </div>
                <div className="body mt-4">
                  <div className="mt-4">
                    <div className="d-flex justify-content-between" style={{ width: "300px" }}>
                      <div className="slider-head">
                        Clarity in Learning
                      </div>
                      <div className="slider-count">
                        70%
                      </div>
                    </div>
                    <Progress value={70} style={{ height: "7px", width: "300px" }} />
                  </div>
                  <div className="mt-4">
                    <div className="d-flex justify-content-between" style={{ width: "300px" }}>
                      <div className="slider-head">
                        Finding a Job
                      </div>
                      <div className="slider-count">
                        60%
                      </div>
                    </div>
                    <Progress value={60} style={{ height: "7px", width: "300px" }} />
                  </div>
                  <div className="mt-4">
                    <div className="d-flex justify-content-between" style={{ width: "300px" }}>
                      <div className="slider-head">
                        Career Advice
                      </div>
                      <div className="slider-count">
                        80%
                      </div>
                    </div>
                    <Progress value={80} style={{ height: "7px", width: "300px" }} />
                  </div>
                  <div className="mt-4">
                    <div className="d-flex justify-content-between" style={{ width: "300px" }}>
                      <div className="slider-head">
                        Achieve Goals
                      </div>
                      <div className="slider-count">
                        90%
                      </div>
                    </div>
                    <Progress value={90} style={{ height: "7px", width: "300px" }} />
                  </div>
                </div>
              </div>
              <div className="width mt-5">
                <div className="header">
                  For Mentor/Coach/Interviewer
                </div>
                <div className="body mt-4">
                  <div className="mt-4">
                    <div className="d-flex justify-content-between" style={{ width: "300px" }}>
                      <div className="slider-head">
                        Earn by helping others
                      </div>
                      <div className="slider-count">
                        70%
                      </div>
                    </div>
                    <Progress value={70} style={{ height: "7px", width: "300px" }} />
                  </div>
                  <div className="mt-4">
                    <div className="d-flex justify-content-between" style={{ width: "300px" }}>
                      <div className="slider-head">
                        Contribution in Social cause
                      </div>
                      <div className="slider-count">
                        60%
                      </div>
                    </div>
                    <Progress value={60} style={{ height: "7px", width: "300px" }} />
                  </div>
                  <div className="mt-4">
                    <div className="d-flex justify-content-between" style={{ width: "300px" }}>
                      <div className="slider-head">
                        Contribution in Domain
                      </div>
                      <div className="slider-count">
                        80%
                      </div>
                    </div>
                    <Progress value={80} style={{ height: "7px", width: "300px" }} />
                  </div>
                  <div className="mt-4">
                    <div className="d-flex justify-content-between" style={{ width: "300px" }}>
                      <div className="slider-head">
                        Skilled candidates for future
                      </div>
                      <div className="slider-count">
                        90%
                      </div>
                    </div>
                    <Progress value={90} style={{ height: "7px", width: "300px" }} />
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* community  */}
          <div className="role w-100">
            <div className="d-flex justify-content-between column-direction w-100">
              <div className="width mt-4 landing-page-fifth-img">
                <img src={COMMUNITY} />
              </div>
              <div className="width mt-4">
                <div className="header" onClick={() => navigate("/text_To_speech")}>
                  Join our community of Expert
                  Counsellors
                </div>
                <div className="body mt-4">
                  Embark on a transformative journey by joining our community of expert counsellors. Engage with seasoned professionals dedicated to guiding individuals toward their personal and career goals.
                  <br className="mt-2" />
                  Experience the enriching exchange of knowledge, insights, and support within our vibrant community. Together, let's create a network that fosters growth, learning, and empowerment. Join us and be part of a community committed to making a positive impact on lives through counseling excellence
                </div>

              </div>

            </div>
          </div>
        </>
      </Element>

      <Element name="cep-main-data" className="element" style={{ minWidth: window.innerWidth }}>
        {/* cep */}
        <>
          <div className="cep mt-5">
            <div className="header text-center">
              Career Enhancement Plan
            </div>
            <div className="sub-header mt-3">
              The Career Enhancement Plan is a comprehensive strategy designed to elevate your professional journey. It involves crafting tailored plans based on the candidate's skills, level, and experience to ensure a customized and effective approach to career advancement
            </div>
          </div>

          <div className="cep-2 w-100">
            <div className="d-flex justify-content-between column-direction">
              <div className="width">
                <div className="shadow-lg bg-white rounded-4 left-card py-5 px-3 " style={{ maxWidth: "350px" }}>
                  <div className="heading">
                    Career Enhancement Plan
                  </div>
                  <div className="d-flex justify-content-between mt-3">
                    <div className="d-flex">
                      <div className="circle1"></div>
                      <div className="data my-auto ms-2">
                        Training
                      </div>
                    </div>
                    <div className="data-answer my-auto">12
                    </div>
                  </div>
                  <hr />
                  <div className="d-flex justify-content-between mt-3">
                    <div className="d-flex">
                      <div className="circle2"></div>
                      <div className="data my-auto ms-2">
                        Interviews
                      </div>
                    </div>
                    <div className="data-answer my-auto">5</div>
                  </div>
                  <hr />
                  <div className="d-flex justify-content-between mt-3">
                    <div className="d-flex">
                      <div className="circle3"></div>
                      <div className="data my-auto ms-2">
                        Tests
                      </div>
                    </div>
                    <div className="data-answer my-auto">10</div>
                  </div>
                  <hr />
                  <div className="d-flex justify-content-between mt-3">
                    <div className="d-flex">
                      <div className="circle4"></div>
                      <div className="data my-auto ms-2">
                        Mentoring Sessions
                      </div>
                    </div>
                    <div className="data-answer my-auto">5</div>
                  </div>
                  <hr />
                  <div className="d-flex justify-content-between mt-3">
                    <div className="d-flex">
                      <div className="circle5"></div>
                      <div className="data my-auto ms-2">
                        Coaching Sessions
                      </div>
                    </div>
                    <div className="data-answer my-auto">5</div>
                  </div>
                  <hr />
                  <div className="d-flex justify-content-between mt-3">
                    <div className="d-flex">
                      <div className="circle5"></div>
                      <div className="data my-auto ms-2">
                        Project
                      </div>
                    </div>
                    <div className="data-answer my-auto">5</div>
                  </div>
                  <hr />
                  <div className="d-flex justify-content-between mt-3">
                    <div className="d-flex">
                      <div className="circle5"></div>
                      <div className="data my-auto ms-2">
                        Assignment
                      </div>
                    </div>
                    <div className="data-answer my-auto">5</div>
                  </div>
                  <hr />
                </div>
              </div>
              <div className="py-5 h-100 d-flex flex-column justify-content-between width">
                <div className="">
                  <div className="Rectangle1">
                  </div>
                  <div className="rectangle">
                    <div className="heading my-3">
                      Courses and Test
                    </div>
                    <div className="body">
                      Explore a diverse range of courses and tests tailored to enhance your skills and knowledge. Elevate your learning experience with our comprehensive selection designed to empower your professional growth.
                    </div>
                  </div>
                </div>
                <div className="mt-4">
                  <div className="Rectangle2">
                  </div>
                  <div className="rectangle">
                    <div className="heading my-3">
                      Counselling
                    </div>
                    <div className="body">
                      Experience personalized counseling sessions with our expert coaches/mentors, guiding you on a path to success. Unlock valuable insights and support to navigate your professional and personal challenges effectively.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="cep-2 w-100 mt-5">
            <div className="steps">
              <div className="header d-flex justify-content-center align-items-center">
                How <span className="mx-1">CEP</span> works
              </div>
              <div className="mt-5 fs-5 text-primary fw-bold d-flex justify-content-center align-items-center">
                Step 1
              </div>
              <div className="d-flex justify-content-between column-direction">
                <div className="width mt-3">
                  <div className="step-header">Profile</div>
                  <div className="body mt-3">Gathering essential information to understand the candidate's background is a crucial step in the Career Enhancement Plan. Recognizing one's background is a key element in shaping a personalized and effective career strategy.</div>
                  <div className="bullets-heading mt-3">Basic Details</div>
                  <ul className="mt-3">
                    <li className="bullets-data mt-1">Domain</li>
                    <li className="bullets-data mt-1">Technical and Soft Skills</li>
                    <li className="bullets-data mt-1">Work Experience</li>
                    <li className="bullets-data mt-1">Education and Certification</li>
                  </ul>

                </div>
                <div className="mt-3 h-100 my-auto width landing-page-six-img">
                  <img src={CEP_STEP_1} />
                </div>
              </div>
              <div className="mt-5 fs-5 text-primary fw-bold d-flex justify-content-center align-items-center">
                Step 2
              </div>
              <div className="d-flex justify-content-between column-direction">
                <div className="mt-3 h-100 my-auto width landing-page-fifth-img">
                  <img src={CEP_STEP_2} />
                </div>
                <div className="width mt-3">
                  <div className="step-header">Evaluation</div>
                  <div className="body mt-3">Evaluating skill levels is a crucial element that offers a comprehensive insight into a candidate's proficiency. It identifies areas where skills may be lacking or require enhancement to align with career goals.</div>
                  <div className="bullets-heading mt-3">Evaluation Process</div>
                  <ul className="mt-3">
                    <li className="bullets-data mt-1">Aspired Role</li>
                    <li className="bullets-data mt-1">Skill Test</li>
                    <li className="bullets-data mt-1">Interview</li>
                    <li className="bullets-data mt-1">Coach Session</li>
                  </ul>

                </div>

              </div>
              <div className="mt-5 fs-5 text-primary fw-bold d-flex justify-content-center align-items-center">
                Step 3
              </div>
              <div className="d-flex justify-content-between column-direction">
                <div className="width mt-3">
                  <div className="step-header">Career Enhancement Plan</div>
                  <div className="body mt-3">After the evaluation, a detailed plan is devised to improve the candidate's skills, aiming to achieve their career goals.</div>
                  <div className="bullets-heading mt-3">Activities in CEP</div>
                  <ul className="mt-3">
                    <li className="bullets-data mt-1">Test</li>
                    <li className="bullets-data mt-1">Training</li>
                    <li className="bullets-data mt-1">Interview</li>
                    <li className="bullets-data mt-1">Project</li>
                    <li className="bullets-data mt-1">Mentor Session</li>
                    <li className="bullets-data mt-1">Coach Session</li>
                  </ul>

                </div>
                <div className="mt-3 h-100 my-auto width landing-page-six-img">
                  <img src={CEP_STEP_2} />
                </div>
              </div>
            </div>
          </div>
        </>
      </Element>

      <Element name="recruiter" className="element" style={{ minWidth: window.innerWidth }}>
        <>
          {/* millions  */}
          <div className="role w-100">
            <div className="d-flex justify-content-between column-direction w-100">
              <div className="width mt-4">
                <div className="heading">
                  WHO IS A RECRUITER?
                </div>
                <div className="sub-heading mt-4">
                  Post your job for millions of people to see
                </div>
                <div className="body mt-4">
                  recruiter identifies suitable candidates for a job vacancy and ensures alignment between employer and employee requirements throughout the hiring process.
                  <br className="mt-1" />
                  Responsible for the entire talent acquisition process, the recruiter manages the end-to-end journey. Post your job on our network of professionals and connect with the most qualified candidates for your role.
                </div>

                <div className="d-flex mt-4">
                  <div>
                    <span className="sub-data me-2">Post Jobs</span> . <span className="sub-data mx-2">Target Relevant Candidates</span> . <span className="sub-data mx-2">Hire Candidates</span>
                  </div>
                </div>
                <div className="d-flex mt-4">
                  <div className="d-flex">
                    <ButtonComponent className="primary d-flex" name="SIGNUP AS A RECRUITER" onClick={() => { localStorage.setItem("user_type", "recruiter"); navigate("/signup/recruiter") }} />
                    <ButtonComponent className="primary d-flex ms-3" name="POST A JOB" onClick={() => { localStorage.setItem("user_type", "recruiter"); navigate("/signup/recruiter") }} />
                  </div>
                </div>
              </div>
              <div className="width mt-4 landing-page-six-img">
                <img src={RECRUITER} />
              </div>
            </div>
          </div>

          {/*  faced by recrutier  */}
          <div className="role w-100">
            <div className="d-flex justify-content-between column-direction w-100">
              <div className="width mt-4 landing-page-fifth-img">
                <img src={QUESTION} />
              </div>
              <div className="width mt-4">

                <div className="sub-heading">
                  Problems Faced by the Recruiter
                </div>
                <div className="body mt-4">
                  <ul>
                    <li className="mt-3" style={{ fontSize: "14px", color: "#000000" }}>
                      Turnaround time to on-board a candidate is high
                    </li>
                    <li className="mt-3" style={{ fontSize: "14px", color: "#000000" }}>
                      30 minute interview does not give the right candidate
                    </li>
                    <li className="mt-3" style={{ fontSize: "14px", color: "#000000" }}>
                      Profiles shared do not meet the requirements
                    </li>
                    <li className="mt-3" style={{ fontSize: "14px", color: "#000000" }}>
                      Employees with certain skills becoming irrelevant
                    </li>
                    <li className="mt-3" style={{ fontSize: "14px", color: "#000000" }}>
                      Customer Satisfaction impacted due to unhappy employees
                    </li>
                    <li className="mt-3" style={{ fontSize: "14px", color: "#000000" }}>
                      Bottom line getting impacted due to attrition
                    </li>
                    <li className="mt-3" style={{ fontSize: "14px", color: "#000000" }}>
                      Hiring employees in the latest skills is expensive
                    </li>
                  </ul>
                </div>
              </div>

            </div>
          </div>

          {/*  Solution for recruiter  */}
          <div className="role w-100">
            <div className="d-flex justify-content-between column-direction w-100">
              <div className="width mt-4">

                <div className="sub-heading">
                  Solutions for the Recruiter
                </div>
                <div className="body mt-4">
                  <ul>
                    <li className="mt-3" style={{ fontSize: "14px", color: "#000000" }}>
                      Get candidate profiles of specific domains
                    </li>
                    <li className="mt-3" style={{ fontSize: "14px", color: "#000000" }}>
                      Get candidate profiles matching your requirements based on matching score
                    </li>
                    <li className="mt-3" style={{ fontSize: "14px", color: "#000000" }}>
                      Ability to see video interviews of candidates
                    </li>
                    <li className="mt-3" style={{ fontSize: "14px", color: "#000000" }}>
                      User friendly job board to track the candidate at various stages
                    </li>
                    <li className="mt-3" style={{ fontSize: "14px", color: "#000000" }}>
                      Dashboard with strong analytics
                    </li>
                  </ul>
                </div>
              </div>
              <div className="width mt-4 landing-page-six-img">
                <img src={QUESTION2} />
              </div>
            </div>
          </div>
        </>
      </Element>

      {/* price */}
      <div className="my-5 d-flex justify-content-center align-content-center" style={{ minWidth: window.innerWidth }}>
        <ButtonComponent className="primary d-flex" name="PLANS AND PRICING" onClick={() => { navigate("/plans") }} />
      </div>

      {/* <Slider {...settings}>
        <div className="p-1 mt-5 mb-4 mx-3">
          <div className="rounded rounded-3 shadow shadow-md p-2 people-card">
            <div className="d-flex flex-column">
              <div className="d-flex justify-content-center align-content-center">
                <div className="bg-primary p-1" style={{ borderRadius: '50%', marginTop: "-45px" }}>
                  <div className="border border-2 border-white" style={{ borderRadius: '50%' }}>
                    <img src={DABEERUDDIN} height={90} width={90} style={{ borderRadius: '50%' }} />
                  </div>
                </div>
              </div>
              <div className="d-flex flex-column ms-1 my-auto">

                <div className="sub-sub-head">Dr. Dabeeruddin Syed is a distinguished data scientist and machine learning expert with a strong foundation in research, academia, and industry. Currently a Senior Data Scientist at Deloitte, he specializes in applying cutting-edge machine learning and deep learning techniques to tackle complex business challenges. With a Ph.D. in Electrical and Computer Engineering from Texas A&M University and multiple accolades like the Research Excellence Award, Dr. Syed has delivered impactful solutions in energy forecasting, face mask detection, and anomaly detection. Certified in AWS Machine Learning and Huawei AI, he is proficient in big data platforms, AI tools, and advanced analytics, making him a leader in innovation.
                </div>

                <div className="sub-head mt-1">Dr. Dabeeruddin Syed,</div>
                <div className="sub-sub-head">Fleet Manager</div>
              </div>
            </div>
          </div>
        </div>
        <div className="p-1 mt-5 mb-4 mx-3">
          <div className="rounded rounded-3 shadow shadow-md p-2 people-card">
            <div className="d-flex flex-column">
              <div className="d-flex justify-content-center align-content-center">
                <div className="bg-primary p-1" style={{ borderRadius: '50%', marginTop: "-45px" }}>
                  <div className="border border-2 border-white" style={{ borderRadius: '50%' }}>
                    <img src={RICHARD} height={90} width={90} className="" style={{ borderRadius: '50%' }} />
                  </div>
                </div>
              </div>
              <div className="d-flex flex-column ms-1 my-auto">

                <div className="sub-sub-head">Richard Bryant is a seasoned data scientist and educator with over eight years of expertise in advanced analytics, machine learning, and statistical methodologies. As a Senior Data Scientist at HCA Healthcare, he drives innovative projects like AutoML models for RN retention and predictive forecasting tools. Creator of the popular "RichardOnData" YouTube channel with 24,000+ subscribers, Richard shares practical tutorials on programming, statistics, and career development in data science. A Google Cloud Certified Machine Learning Engineer and Lean Six Sigma Green Belt, his experience spans healthcare, ad optimization, and pharmaceutical analytics, making him a versatile problem-solver in both business and research settings.
                </div>

                <div className="sub-head mt-1">Richard Bryant,</div>
                <div className="sub-sub-head">Fleet Manager</div>
              </div>
            </div>
          </div>
        </div>
        <div className="p-1 mt-5 mb-4 mx-3">
          <div className="rounded rounded-3 shadow shadow-md p-2 people-card">
            <div className="d-flex flex-column">
              <div className="d-flex justify-content-center align-content-center">
                <div className="bg-primary p-1" style={{ borderRadius: '50%', marginTop: "-45px" }}>
                  <div className="border border-2 border-white" style={{ borderRadius: '50%' }}>
                    <img src={RANA_PRATAP} height={90} width={90} style={{ borderRadius: '50%' }} />
                  </div>
                </div>
              </div>
              <div className="d-flex flex-column ms-1 my-auto">

                <div className="sub-sub-head">Rana Pratap Mukherjee is an experienced data scientist, researcher, and technical mentor with a strong focus on bridging academia and industry through AI-driven innovation. A Ph.D. scholar specializing in Optimization, Deep Learning, and IoT, his work explores cutting-edge metaheuristic algorithms and neural network optimization to solve complex, real-world challenges. As a Lead Analyst at TCS, he brings over nine years of expertise in building scalable data solutions, developing robust data models, and translating data into actionable insights using tools like Python, PySpark, and Power BI. With multiple international publications to his credit, Rana’s career reflects a dedication to applied research and knowledge-sharing in the fields of AI, machine learning, and data science.
                </div>

                <div className="sub-head mt-1">Rana Pratap Mukherjee,</div>
                <div className="sub-sub-head">Fleet Manager</div>
              </div>
            </div>
          </div>
        </div>
        <div className="p-1 mt-5 mb-4 mx-3">
          <div className="rounded rounded-3 shadow shadow-md p-2 people-card">
            <div className="d-flex flex-column">
              <div className="d-flex justify-content-center align-content-center">
                <div className="bg-primary p-1" style={{ borderRadius: '50%', marginTop: "-45px" }}>
                  <div className="border border-2 border-white" style={{ borderRadius: '50%' }}>
                    <img src={SANTOSH_DAS} height={90} width={90} style={{ borderRadius: '50%' }} />
                  </div>
                </div>
              </div>
              <div className="d-flex flex-column ms-1 my-auto">

                <div className="sub-sub-head">Dr. Santosh Das  is a passionate researcher, educator, and technical mentor with extensive experience in academia and research. Currently a Ph.D. Researcher at SWAN Lab, IIT Kharagpur, his work focuses on Blockchain, IoT, and Edge AI, with an emphasis on energy-efficient computing and green consensus protocols. As an Assistant Professor at OmDayal College of Engineering & Architecture, he mentors students in AI, Machine Learning, and Data Structures, supporting them in national-level competitions and technical projects. A professional member of IEEE and ACM, Dr. Das was recognized by Texas Instruments for fostering stronger connections between academia, industry, and government. His career reflects a deep commitment to advancing technical education and applied research.
                </div>

                <div className="sub-head mt-1">Dr. Santosh Das,</div>
                <div className="sub-sub-head">Fleet Manager</div>
              </div>
            </div>
          </div>
        </div>


      </Slider> */}

      {/* bottom */}
      <FooterContent />
      {/* <div className="bottom w-100" style={{ minWidth: window.innerWidth }}>
        <div className="d-flex justify-content-between column-direction">
          <div className="width mt-3 ">
            <div className="header">
              Get started for free.
            </div>
            <div className="sub-header mt-3">
              Education is simply the soul of a society as it passes from one generation to another. The whole purpose of education is turn mirrors into windows.
            </div>
          </div>
          <div className="my-auto width">
            <div className="my-auto d-flex justify-content-center align-items-center">
              <div className="d-flex flex-column">
                <div className="d-flex">
                  <input placeholder="Enter your Email Id" />
                  <ButtonComponent className="d-flex get-started" name="GET STARTED" />
                </div>
                <div className="d-flex mt-3 ms-3 gap-4">
                  <a href='https://www.youtube.com/@myCareer-Next' target="_blank">
                    <img src={YOUTUBE_PNG} height={22} className='cursor-pointer' />
                  </a>
                  <a href='https://x.com/my_CareerNext' target="_blank">
                    <img src={TWITTER_PNG} height={22} className='cursor-pointer' />
                  </a>
                  <a href='https://www.linkedin.com/company/mycareernext' target="_blank">
                    <img src={LINKEDIN_PNG} height={22} className='cursor-pointer' />
                  </a>
                  <a href='https://www.instagram.com/mycareernext_/' target="_blank">
                    <img src={INSTAGRAM_PNG} height={22} className='cursor-pointer' />
                  </a>

                </div>
              </div>
            </div>
          </div>
        </div>
      </div> */}

      {showGoTop && <div className="bottom-right-element cursor-pointer" onClick={() => {
        window.scrollTo({ left: 0, top: 0, behavior: 'smooth' })
      }}>
        <img src={UP_ARROW} height={36} />
      </div>}

    </div >
  );
};

export default LandingPage;
