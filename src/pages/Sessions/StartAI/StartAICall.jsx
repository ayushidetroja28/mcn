import React, { useEffect, useRef, useState } from "react";
import { Col, Row } from "react-bootstrap";
import { AiFillCloseCircle, AiFillPlayCircle } from "react-icons/ai";
import CryptoJS from "crypto-js";
import { HiChatAlt2 } from "react-icons/hi";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { useLocation } from "react-router-dom";
import { Loader } from "../../../components";
import Header from "../../../components/Header/Header";
import { AiInterviewFeedback, doneInterviewSessionAPI, getInterviewByIDAPI, updateParticipantsAPI } from "../../../services/slices/sessionSlice";
import * as webRTCGroupCallHandler from '../../../utils/webRTC/webRTCGroupCallHandler';
// import GroupCallVideo from "./GroupCallVideo";
import ReactPlayer from 'react-player';
import "./Start.styles.scss";
import StartRecordModal from "./StartRecordModal";
import { toast } from "react-toastify";
import ThankYouModal from "./ThankYouModal";
import NotesComponent from "../Start/NotesComponent";
import { firstCap, PROCTOR_CLIENT_ID, PROCTOR_CLIENT_SECRET } from "../../../utils/utils";
import { Button, Nav, NavItem, NavLink } from "reactstrap";
import moment from "moment";
import WelcomeModal from "./WelcomeModal";
import { TaskType } from "@heygen/streaming-avatar";
import AvatarMain from "../../../components/TestPlayer/AvatarMain";
import { addProctoringAPI } from "../../../services/slices/proctoringSlice";
import WindowEventHandler from "../../../components/TestPlayer/WindowEventHandler";


const StartAICall = ({ data }) => {

  const location = useLocation();
  const id = location.search.replaceAll("?id=", "");
  const [modal, setModal] = useState(false)
  const [welcomeModal, setWelcomeModal] = useState(false)
  const [thankYouModal, setThankYouModal] = useState(false)
  const [playing, setPlaying] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { getInterviewByIDData } = useSelector((state) => state.session);
  const { localStream } = useSelector((state) => state.call);
  const [videoURL, setVideoUrl] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [active, setActive] = useState(1);
  const toggle = (tab) => {
    if (active !== tab) {
      setActive(tab);
    }
  };

  const childRef = useRef();
  const avatar = JSON.parse(localStorage.getItem("voice"));
  const avatarHeygen = useRef(null); // State for avatar instance
  const [loader, setLoader] = useState(true);

  useEffect(() => {
    childRef.current.initializeAvatarSession();
  }, [])

  // useEffect(() => {
  //   if (loader === false) {
  //     handleSpeak(videoURL[currentIndex].question_text);
  //   }
  // }, [loader])

  const handleSpeak = async (text) => {
    console.log("-----------speak speak-----------", text);

    if (avatarHeygen.current && text) {
      await avatarHeygen.current.speak({
        text: text,
        task_type: TaskType.REPEAT,
      });
    }
  };

  const handleStopTaking = (event) => {
    if (event.detail) {
      setPlaying(false);
      setModal(true);
    }
  }

  useEffect(() => {
    return () => {
      childRef?.current?.endAvatarSession(); // Terminate session on unmount
    };
  }, []);

  useEffect(() => {
    setWelcomeModal(true);
  }, [])

  useEffect(() => {
    if (data?.api_main_route) {
      dispatch(getInterviewByIDAPI({ path: `${data?.api_main_route}?id=${id}&count=1&page=1` }))
      dispatch(updateParticipantsAPI({
        path: `/update-interview-status`, data: {
          "interview_id": id
        }
      }))
    }
  }, [data]);

  useEffect(() => {
    if (getInterviewByIDData) {
      let a = [];
      console.log("----getInterviewByIDData?.question_answers------", getInterviewByIDData?.question_answers);
      getInterviewByIDData?.question_answers?.map((item) => {
        a.push({
          "answer": item?.answer,
          "answer_text": item?.answer_text,
          "question_id": item?.question_id,
          "question_text": item?.question_text,
          "question_url": item?.question_url,
          "time_limit": item?.time_limit
        })
      });
      setVideoUrl(a);
    }
  }, [getInterviewByIDData])


  const leaveRoom = () => {

    // dispatch(addProctoringAPI({
    //   "test_instance_id": id,
    //   "test_attempts_id": testAttemptId,
    //   "hashedTestAttemptId": hashedTestAttemptId,
    //   "response_json": {}
    // })).then((proctorRes) => {
    // })
    childRef?.current?.endAvatarSession();
    dispatch(doneInterviewSessionAPI({
      path: "/interview-requests",
      data: {
        id: Number(id),
        status: 'done',
        interviewer_id: 411,
        question_answers: videoURL,
      },
    })
    ).then((response) => {
      dispatch(AiInterviewFeedback({ id: id }));
      if (response?.data?.statusCode === 200) {
        setThankYouModal(false);
        setTimeout(() => {
          webRTCGroupCallHandler.leaveGroupCall(`/interview/past`);
        }, [500])
      }
    });

  };

  const goPastInterview = () => {
    leaveRoom();
  }

  const onClickSubmit = () => {
    setModal(false);
    if (currentIndex === videoURL?.length - 1) {
      setThankYouModal(true);
      // handleStopProctoring();
    } else {
      setCurrentIndex(currentIndex + 1);
    }
  }


  const DetailsComponent = () => (
    <div className="py-4">
      <Row className="d-flex justify-content-between">
        <Col>
          <div className="details-head">
            Interview Date
          </div>
          <div className="details-data">
            <>{moment(getInterviewByIDData?.interview_date).format("DD MMM YYYY")}</>
          </div>
        </Col>
        <Col>
          <div className="details-head">
            Interview Time
          </div>
          <div className="details-data">
            <>{(getInterviewByIDData?.interview_time ? (getInterviewByIDData?.interview_time) : '-')}</>
          </div>
        </Col>
      </Row>
      <Row className="d-flex justify-content-between mt-4">
        <Col>
          <div className="details-head">
            Interviewer Designation
          </div>
          <div className="details-data">
            AI Interviewer
          </div>
        </Col>
        {<Col>
          <div className="details-head">
            Interviewer Company
          </div>
          <div className="details-data">
            myCareerNext
          </div>
        </Col>}
      </Row>

    </div>
  )

  const [testAttemptId, setTestAttemptId] = useState("");
  const [hashedTestAttemptId, setHashedTestAttemptId] = useState("");
  const [apInstance, setApInstance] = useState(null);
  const [status, setStatus] = useState("Not Started");
  // const getTestAttemptId = () => Math.random().toString(36).slice(2, 7);

  // const getHashTestAttemptId = (testAttemptId) => {
  //   if (PROCTOR_CLIENT_SECRET === null) {
  //     return null;
  //   } else {
  //     const secretWordArray = CryptoJS.enc.Utf8.parse(PROCTOR_CLIENT_SECRET);
  //     const messageWordArray = CryptoJS.enc.Utf8.parse(testAttemptId);
  //     const hash = CryptoJS.HmacSHA256(messageWordArray, secretWordArray);
  //     return CryptoJS.enc.Base64.stringify(hash);
  //   }
  // };

  // const getCredentials = () => {
  //   const testAttemptId = getTestAttemptId();
  //   const hashedTestAttemptId = getHashTestAttemptId(testAttemptId);
  //   setHashedTestAttemptId(JSON.parse(JSON.stringify(hashedTestAttemptId)));
  //   setTestAttemptId(JSON.parse(JSON.stringify(testAttemptId)));
  //   return {
  //     clientId: PROCTOR_CLIENT_ID,
  //     testAttemptId,
  //     hashedTestAttemptId,
  //   };
  // };

  // useEffect(() => {
  //   const initProctoring = async () => {
  //     const credentials = getCredentials();
  //     const instance = new window.AutoProctor(credentials);
  //     await instance.setup({
  //       trackingOptions: {
  //         audio: false,
  //         numHumans: true,
  //         tabSwitch: true,
  //         photosAtRandom: false,
  //         detectMultipleScreens: true,
  //         captureSwitchedTab: true,
  //         forceFullScreen: false,
  //         auxiliaryDevice: false,
  //         recordSession: false,
  //       },
  //       showHowToVideo: false,
  //     });

  //     setApInstance(instance);
  //   };

  //   initProctoring();

  //   const handleStart = () => {
  //     setStatus("Proctoring...");
  //   };

  //   const handleStop = async () => {
  //     if (apInstance) {
  //       setStatus("Proctoring Stopped");
  //     }
  //   };
  //   window.addEventListener("apMonitoringStarted", handleStart);
  //   window.addEventListener("apMonitoringStopped", handleStop);

  //   return () => {
  //     window.removeEventListener("apMonitoringStarted", handleStart);
  //     window.removeEventListener("apMonitoringStopped", handleStop);
  //   };
  // }, []);

  // useEffect(() => {
  //   if (apInstance) {
  //     apInstance.start();
  //   }
  // }, [apInstance])

  // const handleStopProctoring = () => {
  //   if (apInstance) {
  //     apInstance.stop()
  //   }
  // };

  return (
    <div className="main">
      {loader && <Loader />}
      {/* {status === "Not Started" && <><Loader /></>} */}
      <Header />
      {modal && <StartRecordModal modal={modal} setModal={setModal} onClickSubmit={onClickSubmit} videoURL={videoURL} setVideoUrl={setVideoUrl} index={currentIndex} id={id} />}
      {thankYouModal && <ThankYouModal modal={thankYouModal} setModal={setThankYouModal} submit={leaveRoom} goPastInterview={goPastInterview} />}
      {welcomeModal && <WelcomeModal modal={welcomeModal} setModal={setWelcomeModal} />}
      <br />
      <br />
      <div className="interview-call-start">
        <WindowEventHandler id={id || '9999999'} type={'ai_interview'} setStatus={setStatus} />

        <div className={`px-4 py-4`}>
          <Row style={{ height: `${window.innerHeight - 150}px` }} className="match-height gap-2">
            <Col md="3" className="interview-call-div p-4">
              <div className="h-100">
                <div className="interview-heading">
                  AI Interview on {firstCap(getInterviewByIDData?.subject || "")}
                </div>


                <Nav className="mb-0 mt-2 cursor-pointer interview-nav">
                  <NavItem>
                    <NavLink
                      active={active === 1}
                      onClick={() => {
                        toggle(1);
                      }}
                      className={`py-3 ${active === 1 ? "active" : "de-active"}`}
                    >
                      Details

                    </NavLink>
                  </NavItem>

                  <NavItem className="ms-3">
                    <NavLink
                      active={active === 2}
                      onClick={() => {
                        toggle(2);
                      }}
                      className={`py-3 ${active === 2 ? "active" : "de-active"}`}
                    >
                      Take Notes
                    </NavLink>
                  </NavItem>
                </Nav>
                <div className="low-hr" />


                {active === 1 ? <>
                  <DetailsComponent />
                </> : <>
                  <NotesComponent data={data} id={id} interviewer_id={getInterviewByIDData?.interviewer_id} />
                </>}
              </div>
            </Col>
            <Col className="interview-image-div">

              <div className="position-relative h-100 w-100" >
                <div className="test-player-container h-100">

                  {<div className='h-100'>
                    <AvatarMain ref={childRef} handleStopTaking={handleStopTaking} avatarHeygen={avatarHeygen} setLoader={setLoader} name={avatar?.name} style="h-100" />
                  </div>}
                </div>
                <div className="position-absolute top-0 d-flex justify-content-start w-100 p-1" >
                  <div className="header-5">
                    {currentIndex + 1}/{videoURL?.length}
                  </div>
                </div>
                <div className="position-absolute bottom-0 d-flex justify-content-center w-100 p-5" >
                  <div className='d-flex justify-content-between'>
                    <Button disabled={status === "Not Started"} className="next-que-btn" onClick={() => handleSpeak(videoURL[currentIndex].question_text)}>
                      <AiFillPlayCircle color="white" size={16} className="my-auto" />
                      <div className="ms-2">Start</div>
                    </Button>
                    <Button disabled={status === "Not Started"} className="end-call-btn ms-4" onClick={() => leaveRoom()}>
                      <AiFillCloseCircle color="white" size={16} className="my-auto" /><div className="ms-2">END CALL</div>
                    </Button>
                  </div>

                </div>
              </div>
            </Col>
            <Col md="3" className="interview-call-div p-4">
              <div className="d-flex justify-content-start flex-column w-100 p-1" >
                <div className="header-4">
                  Question {currentIndex + 1}:
                </div>
                <div className="text-3 mt-1">
                  {videoURL[currentIndex]?.question_text || ""}
                </div>
              </div>
            </Col>
          </Row>

        </div>
        {/* <div className="d-flex justify-content-end px-4">

          <div>
            <div className="chat-now-btn">
              <HiChatAlt2 color="white" size={16} className="my-auto" /><div className="ms-2">CHAT NOW</div>
            </div>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default StartAICall;
