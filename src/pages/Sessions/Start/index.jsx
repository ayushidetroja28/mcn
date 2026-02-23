import moment from 'moment';
import React, { useEffect, useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import Select from "react-select";
import adobe from "../../../../src/assets/images/icons/building-start.png";
import date from "../../../../src/assets/images/icons/date-start.png";
import level from "../../../../src/assets/images/icons/destination.png";
import name from "../../../../src/assets/images/icons/name1.png";
import { AskFeedbackGirl } from "../../../assets";
import coin from "../../../assets/images/icons/coin.png";
import goodImage from "../../../assets/images/survey/good-fotor-bg-remover-2023061511658.png";
import { ButtonComponent, Loader } from "../../../components";
import Header from "../../../components/Header/Header";
import SessionHeader from '../../../components/Header/SessionHeader';
import { callStates, setCallState, setLocalStream } from '../../../services/slices/callSlice';
import { saveUsername } from '../../../services/slices/dashboardSlice';
import { getInterviewByIDAPI } from "../../../services/slices/sessionSlice";
import * as webRTCGroupCallHandler from '../../../utils/webRTC/webRTCGroupCallHandler';
import { connectWithWebSocket } from '../../../utils/wssConnection/wssConnection';
import CameraErrorModal from './CameraErrorModal';
import "./Start.styles.scss";
import GroupCallVideo from './GroupCallVideo';
import GroupCallVideo2 from './GroupCallVideo2';


const Start = ({ data }) => {
  let { id } = useParams();

  const type = localStorage.getItem("user_type");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { getInterviewByIDData, loading } = useSelector((state) => state.session);
  const { cameraError } = useSelector((state) => state.call);
  const { candidateProfileData } = useSelector((state) => state.auth);

  const [modal, setModal] = useState(false)
  const { localStream } = useSelector((state) => state.call);

  useEffect(() => {
    console.log("//////////////START NEW LOG////////////////////")
    const isWebRTCSupported = () => {
      return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.RTCPeerConnection);
    };

    const logNetworkInfo = () => {
      if (navigator.connection) {
        // console.log('Network information:', navigator.connection);
        console.log('Effective connection type:', navigator.connection.effectiveType);
        console.log('Downlink speed:', navigator.connection.downlink, 'Mbps');
        console.log('RTT (round-trip time):', navigator.connection.rtt, 'ms');
      } else {
        console.warn('Network information API not supported by this browser.');
      }
    };

    logNetworkInfo();

    if (!isWebRTCSupported()) {
      alert('Your browser does not support WebRTC. Please use a supported browser such as Chrome, Firefox, or Edge.');
      console.error('WebRTC not supported on this browser.');
    }
    console.log("//////////////END NEW LOG////////////////////")

  }, [])

  useEffect(() => {
    if (cameraError) {
      setModal(true);
    }
  }, [cameraError])

  useEffect(() => {
    if (data?.api_main_route) {
      dispatch(getInterviewByIDAPI({ path: `${data?.api_main_route}?id=${id}&count=1&page=1` }))
      connectWithWebSocket();
      dispatch(saveUsername(localStorage.getItem("user_name")));
    }
  }, [data]);

  const submit = () => {
    let url = type === "candidate" ? (data?.type === "interview" ? "/interview/overview" : data?.type === "mentor" ? "/mentor/overview" : "/coach/overview") : (data?.type === "interview" ? "/pro/interview/upcoming" : data?.type === "mentor" ? "/pro/mentor/upcoming" : "/pro/coach/upcoming")
    window.location = url;
  }

  const clickOnStart = () => {
    const constraints = {
      video: { deviceId: { exact: selectedCamera?.value } },
      audio: { deviceId: { exact: selectedMicrophone?.value } },
    };

    navigator.mediaDevices.getUserMedia(constraints)
      .then(stream => {
        dispatch(setLocalStream(stream));
        dispatch(setCallState(callStates.CALL_AVAILABLE));
        console.log("------------stream -----", stream);
        if (getInterviewByIDData?.meeting_id) {
          webRTCGroupCallHandler.joinGroupCall("", getInterviewByIDData?.meeting_id);
          navigate(data?.path + `/${getInterviewByIDData?.meeting_id}?id=${id}`);
        }
      })
      .catch(err => {
        if (err?.name === 'OverconstrainedError') {
          console.log('OverconstrainedError - Trying with default constraints');
          // Retry with default constraints
          navigator.mediaDevices.getUserMedia({ video: true, audio: true })
            .then(stream => {
              console.log("------------stream -----", stream);

              dispatch(setLocalStream(stream));
              dispatch(setCallState(callStates.CALL_AVAILABLE));
              if (getInterviewByIDData?.meeting_id) {
                webRTCGroupCallHandler.joinGroupCall("", getInterviewByIDData?.meeting_id);
                navigate(data?.path + `/${getInterviewByIDData?.meeting_id}?id=${id}`);
              }
            })
            .catch(innerErr => {
              console.error('Error occurred when trying to get access to local stream', innerErr);
            });
        }
      });

  }

  const [selectedCamera, setSelectedCamera] = useState(null);
  const [camera, setCamera] = useState(null);
  const [selectedSpeaker, setSelectedSpeaker] = useState(null);
  const [speaker, setSpeaker] = useState(null);
  const [selectedMicrophone, setSelectedMicrophone] = useState(null);
  const [microphone, setMicrophone] = useState(null);

  useEffect(() => {
    navigator.mediaDevices.getUserMedia({ audio: true, video: true })
      .then(stream => {
        dispatch(setLocalStream(stream));
        dispatch(setCallState(callStates.CALL_AVAILABLE));
        return navigator.mediaDevices.enumerateDevices();
      }).then(devices => {
        console.log("------devices-----", devices);
        const selectedCameraData = devices.find(device => device.kind === 'videoinput');
        const selectedMicrophoneData = devices.find(device => device.kind === 'audioinput');
        const selectedSpeakerData = devices.find(device => device.kind === 'audiooutput');
        setSelectedCamera({ value: selectedCameraData?.deviceId, label: selectedCameraData?.label });
        setSelectedMicrophone({ value: selectedMicrophoneData?.deviceId, label: selectedMicrophoneData?.label });
        setSelectedSpeaker({ value: selectedSpeakerData?.deviceId, label: selectedSpeakerData?.label });
        let a = [];
        let b = [];
        let c = [];
        devices.map((item) => {
          if (item.kind === 'videoinput') {
            a.push({ value: item?.deviceId, label: item?.label })
          }
          if (item.kind === 'audioinput') {
            b.push({ value: item?.deviceId, label: item?.label })
          }
          if (item.kind === 'audiooutput') {
            c.push({ value: item?.deviceId, label: item?.label })
          }
        })
        setCamera(a);
        setMicrophone(b);
        setSpeaker(b);
      })
      .catch(error => {
        console.error('Error accessing media devices:', error);
      });
  }, []);

  return (
    <div className="main">
      {modal && <CameraErrorModal modal={modal} submit={submit} />}
      {loading && <Loader />}
      {type === "candidate" ? <Header /> : <SessionHeader />}
      <br />
      <br />
      {/* <div className='d-flex justify-content-center align-items-center'>
        {localStream && <GroupCallVideo2 key={localStream?.id} stream={localStream} />}
      </div> */}
      <div className="start-interview-layout">
        <Container className="interview-details-div">
          <Row className="pt-5">
            <Col md="4">
              <div className="left-side">
                <span className="interview-heading">{data?.head}</span>
                <hr />
                <div className="interview-date my-4">
                  <div>
                    <h3>{getInterviewByIDData?.subject || ""}</h3>
                    <img src={date} className="interview-img" />
                    {data?.type === "interview" && <span className="int-date">{moment(getInterviewByIDData?.interview_date).format("DD MMM YYYY") + (getInterviewByIDData?.interview_time ? (' at ' + getInterviewByIDData?.interview_time) : '')}</span>}
                    {data?.type === "mentor" && <span className="int-date">{moment(getInterviewByIDData?.mentoring_date).format("DD MMM YYYY") + (getInterviewByIDData?.mentoring_time ? (' at ' + getInterviewByIDData?.mentoring_time) : '')}</span>}
                    {data?.type === "coach" && <span className="int-date">{moment(getInterviewByIDData?.coaching_date).format("DD MMM YYYY") + (getInterviewByIDData?.coaching_time ? (' at ' + getInterviewByIDData?.coaching_time) : '')}</span>}
                  </div>
                  <div>
                    <span className="coins">
                      <img src={coin} height={15} width={15} /> {getInterviewByIDData?.token || 0}
                    </span>
                  </div>
                </div>

                <hr />

                <span className="interview-summary-heading mt-4">
                  Summary
                </span>

                <div className="mt-3 interview-summary-div">
                  <div className="inter-details">
                    <span>
                      <img
                        src={name}
                        className="interview-img"
                        style={{
                          border: "0px solid #cdcdcd",
                          // background: "#000",
                        }}
                        height={16}
                      />
                      {data?.type === "interview" && <>{getInterviewByIDData?.interviewer_info?.designation || getInterviewByIDData?.current_designation || ""}</>}
                      {data?.type === "mentor" && <>{getInterviewByIDData?.mentor_info?.designation || getInterviewByIDData?.current_designation || ""}</>}
                      {data?.type === "coach" && <>{getInterviewByIDData?.coach_info?.designation || getInterviewByIDData?.current_designation || ""}</>}

                    </span>


                  </div>
                  {type === "candidate" && <>
                    <div>
                      <span>
                        <img src={adobe} height={16} className="interview-img" />
                        {data?.type === "interview" && <>{getInterviewByIDData?.interviewer_info?.current_company || ""}</>}
                        {data?.type === "mentor" && <>{getInterviewByIDData?.mentor_info?.current_company || ""}</>}
                        {data?.type === "coach" && <>{getInterviewByIDData?.coach_info?.current_company || ""}</>}
                      </span>
                    </div>
                    <div className="level-feedback">
                      <span>
                        <img src={level} height={16} className="interview-img" />
                        {data?.type === "interview" && <>{getInterviewByIDData?.interviewer_info?.relevant_experience || "0"} years</>}
                        {data?.type === "mentor" && <>{getInterviewByIDData?.mentor_info?.relevant_experience || "0"} years</>}
                        {data?.type === "coach" && <>{getInterviewByIDData?.coach_info?.relevant_experience || "0"} years</>}
                      </span>
                    </div>
                  </>}

                </div>
              </div>
            </Col>
            <Col md="7" className="offset-md-1">
              <div className="right-side">
                <span className="user-name">{`Hey, ${candidateProfileData?.first_name ? candidateProfileData?.first_name : localStorage.getItem("user_name")}`}</span>
                <br />
                <br />
                <p>{data?.msg}</p>


                <div className='d-flex'>
                  <div style={{ maxWidth: "200px" }}>
                    {selectedCamera && <Select
                      className="React mt-1"
                      classNamePrefix="select"
                      options={camera}
                      defaultValue={selectedCamera}
                      onChange={(e) => {
                        setSelectedCamera(e.value);
                      }}
                    />}
                  </div>

                  <div style={{ maxWidth: "200px" }} className='ms-1'>
                    {selectedMicrophone && <Select
                      className="React mt-1"
                      classNamePrefix="select"
                      options={microphone}
                      defaultValue={selectedMicrophone}
                      onChange={(e) => {
                        setSelectedMicrophone(e.value);
                      }}
                    />}

                  </div>
                  <div style={{ maxWidth: "200px" }} className='ms-1'>
                    {selectedSpeaker && <Select
                      className="React mt-1"
                      classNamePrefix="select"
                      options={speaker}
                      defaultValue={selectedSpeaker}
                      onChange={(e) => {
                        setSelectedSpeaker(e.value);
                      }}
                    />}

                  </div>

                  {/* <ButtonComponent
                    type="button"
                    name="Start Selected Stream"
                    size="md"
                    className="mt-2"
                    onClick={startSelectedStream}
                  /> */}
                </div>

                <ButtonComponent
                  disabled={!type || !getInterviewByIDData?.meeting_id}
                  type="button"
                  name={data?.start_btn_name}
                  size="md"
                  className="mt-5"
                  onClick={() => clickOnStart()}
                />
              </div>
            </Col>

          </Row>
        </Container>
        <div className="ask-feedback-bottom-connection">
          <div className="fixed-bottom">
            <div className='position-relative'>
              <div className='d-flex justify-content-end'>
                <img className="me-3" src={AskFeedbackGirl} height={90} alt="" />
              </div>
              <div className="d-flex justify-content-end pb-2 pe-4 position-absolute pop-up">
                <div className="rounded-2 shadow-sm bg-white d-flex flex-column">
                  <div className="d-flex justify-content-center">

                    <img className="mt-3" src={goodImage} width={25} height={25} alt="" />
                  </div>
                  <div className="px-2 pb-4 pt-2 text-center">
                    {data?.start_msg}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>


      </div>
    </div>
  );
};

export default Start;
