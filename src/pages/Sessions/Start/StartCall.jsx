import moment from 'moment';
import React, { useEffect, useRef, useState } from "react";
import { Col, Row } from "react-bootstrap";
import { AiFillCloseCircle } from "react-icons/ai";
import { HiChatAlt2 } from "react-icons/hi";
import { ImVolumeMute2 } from "react-icons/im";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { useLocation } from "react-router-dom";
import { Nav, NavItem, NavLink } from "reactstrap";
import Header from "../../../components/Header/Header";
import SessionHeader from "../../../components/Header/SessionHeader";
import { setLocalMicrophoneEnabled } from "../../../services/slices/callSlice";
import { doneInterviewSessionAPI, getInterviewByIDAPI, updateParticipantsAPI } from "../../../services/slices/sessionSlice";
import * as webRTCGroupCallHandler from '../../../utils/webRTC/webRTCGroupCallHandler';
import GroupCallVideo from "./GroupCallVideo";
import NotesComponent from "./NotesComponent";
import "./Start.styles.scss";
import { firstCap } from '../../../utils/utils';
import { Loader } from '../../../components';
import InterviewerQuestionBank from './InterviewerQuestionBank';

const StartCall = ({ data }) => {

  const location = useLocation();
  const id = location.search.replaceAll("?id=", "");
  const [active, setActive] = useState(1);
  const toggle = (tab) => {
    if (active !== tab) {
      setActive(tab);
    }
  };

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const type = localStorage.getItem("user_type");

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

  const { getInterviewByIDData, loading2 } = useSelector((state) => state.session);


  const { localStream, localMicrophoneEnabled, groupCallStreams } = useSelector((state) => state.call);

  const handleMicButtonPressed = () => {
    const micEnabled = localMicrophoneEnabled;
    localStream.getAudioTracks()[0].enabled = !micEnabled;
    dispatch(setLocalMicrophoneEnabled(!micEnabled));
  };

  // dispatch(doneInterviewSessionAPI({
  //   path: data?.api_main_route, data: {
  //     "id": getInterviewByIDData?.id,
  //     "status": "done",
  //     "candidate_user_id": getInterviewByIDData?.user_id,
  //     "interview_url": images[0]
  //   }
  // })).then((response) => {
  //   if (response?.data?.statusCode === 200) {
  //     if (data?.type === 'interview') {
  //       navigate(`/interview/feedback/${id}`);
  //     } else if (data?.type === 'mentor') {
  //       navigate(`/mentor/feedback/${id}`);
  //     } else if (data?.type === 'coach') {
  //       navigate(`/coach/feedback/${id}`);
  //     }
  //   }
  // })

  const DetailsComponent = () => (
    <div className="py-4">
      <Row className="d-flex justify-content-between">
        <Col>
          <div className="details-head">
            {data?.name} Date
          </div>
          <div className="details-data">
            {data?.type === "interview" && <>{moment(getInterviewByIDData?.interview_date).format("DD MMM YYYY")}</>}
            {data?.type === "mentor" && <>{moment(getInterviewByIDData?.mentoring_date).format("DD MMM YYYY")}</>}
            {data?.type === "coach" && <>{moment(getInterviewByIDData?.coaching_date).format("DD MMM YYYY")}</>}
          </div>
        </Col>
        <Col>
          <div className="details-head">
            {data?.name} Time
          </div>
          <div className="details-data">
            {data?.type === "interview" && <>{(getInterviewByIDData?.interview_time ? (getInterviewByIDData?.interview_time) : '')}</>}
            {data?.type === "mentor" && <>{(getInterviewByIDData?.mentoring_time ? (getInterviewByIDData?.mentoring_time) : '')}</>}
            {data?.type === "coach" && <>{(getInterviewByIDData?.coaching_time ? (getInterviewByIDData?.coaching_time) : '')}</>}
          </div>
        </Col>
      </Row>
      <Row className="d-flex justify-content-between mt-4">
        <Col>
          <div className="details-head">
            {type === "candidate" ? `${data?.name2} Designation` : "Candidate Designation"}
          </div>
          <div className="details-data">
            {data?.type === "interview" && <>{getInterviewByIDData?.interviewer_info?.designation || getInterviewByIDData?.current_designation || ""}</>}
            {data?.type === "mentor" && <>{getInterviewByIDData?.mentor_info?.designation || getInterviewByIDData?.current_designation || ""}</>}
            {data?.type === "coach" && <>{getInterviewByIDData?.coach_info?.designation || getInterviewByIDData?.current_designation || ""}</>}
          </div>
        </Col>
        {type === "candidate" && <Col>
          <div className="details-head">
            {data?.name2} Company
          </div>
          <div className="details-data">
            {data?.type === "interview" && <>{getInterviewByIDData?.interviewer_info?.current_company || ""}</>}
            {data?.type === "mentor" && <>{getInterviewByIDData?.mentor_info?.current_company || ""}</>}
            {data?.type === "coach" && <>{getInterviewByIDData?.coach_info?.current_company || ""}</>}
          </div>
        </Col>}
      </Row>
      {type === "candidate" && <Row className="d-flex justify-content-between mt-4">
        <Col>
          <div className="details-head">
            Experience
          </div>
          <div className="details-data">
            {data?.type === "interview" && <>{getInterviewByIDData?.interviewer_info?.relevant_experience || "0"} years</>}
            {data?.type === "mentor" && <>{getInterviewByIDData?.mentor_info?.relevant_experience || "0"} years</>}
            {data?.type === "coach" && <>{getInterviewByIDData?.coach_info?.relevant_experience || "0"} years</>}
          </div>
        </Col>
      </Row>}
    </div>
  )

  const leaveRoom = () => {
    dispatch(doneInterviewSessionAPI({ path: data?.api_main_route, data: { cep_plan_id: getInterviewByIDData?.cep_plan_id || null, id: Number(id), status: "done" } })).then((response) => {
      if (data?.type === 'interview') {
        webRTCGroupCallHandler.leaveGroupCall(`/interview/feedback/${id}`);
        // navigate(`/interview/feedback/${id}`);
      } else if (data?.type === 'mentor') {
        webRTCGroupCallHandler.leaveGroupCall(`/mentor/feedback/${id}`);
        // navigate(`/mentor/feedback/${id}`);
      } else if (data?.type === 'coach') {
        webRTCGroupCallHandler.leaveGroupCall(`/coach/feedback/${id}`);
        // navigate(`/coach/feedback/${id}`);
      }
    });


  };

  const videoRef = useRef();

  useEffect(() => {
    if (videoRef.current && localStream) {
      const remoteGroupCallVideo = videoRef.current;
      try {
        remoteGroupCallVideo.srcObject = localStream;
      } catch (error) {
        remoteGroupCallVideo.src = window.URL.createObjectURL(localStream);
      }

      remoteGroupCallVideo.onloadedmetadata = () => {
        remoteGroupCallVideo.play().catch(error => {
          console.log("--onloadedmetadata--", error)
        });
      };
      remoteGroupCallVideo.oncanplay = () => {
        remoteGroupCallVideo.play().catch(error => {
          console.log("--oncanplay--", error)

        });
      };
    }
  }, [localStream]);


  return (
    <div className="main">
      {loading2 && <Loader />}
      {type === "candidate" ? <Header /> : <SessionHeader />}
      <br />
      <br />
      <div className="interview-call-start">

        <div className={`px-4 ${type === 'candidate' ? 'py-4' : ''}`}>
          <Row style={{ height: `${window.innerHeight - 150}px` }} className="match-height d-flex gap-1">
            <Col md="4" className="interview-call-div p-4">
              <div className="h-100">
                <div className="interview-heading">
                  {data?.name} on {firstCap(getInterviewByIDData?.subject || "")}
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
                  {type === "interviewer" && <NavItem className="ms-3">
                    <NavLink
                      active={active === 3}
                      onClick={() => {
                        toggle(3);
                      }}
                      className={`py-3 ${active === 3 ? "active" : "de-active"}`}
                    >
                      Question Banks
                    </NavLink>
                  </NavItem>}
                </Nav>
                <div className="low-hr" />


                {active === 1 ? <>
                  <DetailsComponent />
                </> : active === 2 ? <>
                  <NotesComponent data={data} id={id} interviewer_id={getInterviewByIDData?.interviewer_id || getInterviewByIDData?.coach_id || getInterviewByIDData?.mentor_id} />
                </> : active === 3 ? <>
                  <InterviewerQuestionBank />
                </> : <></>}
                {/* <div className='d-flex justify-content-end align-items-end'>
                  <video ref={videoRef} playsInline style={{ height: "200px" }} muted />
                </div> */}
              </div>
            </Col>
            <Col className="interview-image-div">
              <div className="position-relative h-100 w-100" >
                {
                  groupCallStreams.map(stream => {
                    return <GroupCallVideo key={stream.id} stream={stream} />;
                  })
                }

                {console.log("-----groupCallStreams-----", groupCallStreams)}
                <div className="position-absolute bottom-0 d-flex justify-content-center w-100 p-5" >
                  <div className="end-call-btn" onClick={() => leaveRoom()}>
                    <AiFillCloseCircle color="white" size={16} className="my-auto" /><div className="ms-2">END CALL</div>
                  </div>
                  {localMicrophoneEnabled ? <div className="mute-btn ms-3" onClick={() => handleMicButtonPressed()}>
                    <ImVolumeMute2 color="white" size={16} className="my-auto" /><div className="ms-2">MUTE</div>
                  </div> : <div className="mute-btn ms-3" onClick={() => handleMicButtonPressed()}>
                    <ImVolumeMute2 color="white" size={16} className="my-auto" /><div className="ms-2">UN MUTE</div>
                  </div>}

                </div>
              </div>
            </Col>
          </Row>

        </div>
        {/* <div className="d-flex justify-content-end px-4">
          <div className="chat-now-btn">
            <HiChatAlt2 color="white" size={16} className="my-auto" /><div className="ms-2">CHAT NOW</div>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default StartCall;
