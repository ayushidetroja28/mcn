import moment from 'moment';
import React, { useEffect, useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import Select from "react-select";
import adobe from "../../../../src/assets/images/icons/building-start.png";
import date from "../../../../src/assets/images/icons/date-start.png";
import name from "../../../../src/assets/images/icons/name1.png";
import { AskFeedbackGirl, HEYGEN_AVATAR_1, HEYGEN_AVATAR_2, HEYGEN_AVATAR_3, HEYGEN_AVATAR_4, HEYGEN_AVATAR_5 } from "../../../assets";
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
import CameraErrorModal from '../Start/CameraErrorModal';
import "./Start.styles.scss";
import axios from 'axios';
import { HEYGEN_X_API_KEY } from '../../../utils/utils';
import AvatarRadioToggle from '../../../components/From/AvatarRadioToggle';

const StartAI = ({ data }) => {
  let { id } = useParams();

  const type = localStorage.getItem("user_type");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { getInterviewByIDData, loading } = useSelector((state) => state.session);
  const { candidateProfileData } = useSelector((state) => state.auth);
  const { cameraError } = useSelector((state) => state.call);
  const [modal, setModal] = useState(false);
  const [isError, setISError] = useState(true);
  const [selected, setSelected] = useState("");

  const data_avatar = [
    { value: "Wayne", icon: HEYGEN_AVATAR_1, label: "Wayne" },
    { value: "Silas", icon: HEYGEN_AVATAR_2, label: "Silas" },
    { value: "Anastasia", icon: HEYGEN_AVATAR_3, label: "Anastasia" },
    { value: "June", icon: HEYGEN_AVATAR_4, label: "June" },
    { value: "Judy", icon: HEYGEN_AVATAR_5, label: "Judy" },
  ];

  useEffect(() => {
    if (cameraError) {
      setModal(true);
    }
  }, [cameraError])

  const submit = () => {
    window.location = "/interview/overview";
  }

  useEffect(() => {
    if (data?.api_main_route) {
      dispatch(getInterviewByIDAPI({ path: `${data?.api_main_route}?id=${id}&count=1&page=1` }))
      connectWithWebSocket();
      dispatch(saveUsername(localStorage.getItem("user_name")));
    }
  }, [data]);

  const [credits, setCredits] = useState(0);
  const [loader, setLoader] = useState(true);

  useEffect(() => {
    axios.get("https://api.heygen.com/v2/user/remaining_quota", {
      headers: {
        accept: 'application/json',
        'x-api-key': HEYGEN_X_API_KEY
      }
    }).then(res => {
      console.log("-------res---------", res);

      setCredits(res?.data?.data?.remaining_quota);
      setLoader(false);
    })
  }, [])

  useEffect(() => {
    if (selected) {
      localStorage.setItem("voice", JSON.stringify({ voice: selected, name: selected }))
    }
  }, [selected])

  const clickOnStart = () => {

    if (getInterviewByIDData?.question_answers === null) {

    } else {
      const constraints = {
        video: { deviceId: { exact: selectedCamera?.value } },
        audio: { deviceId: { exact: selectedMicrophone?.value } },
      };
      navigator.mediaDevices.getUserMedia(constraints)
        .then(stream => {
          dispatch(setLocalStream(stream));
          dispatch(setCallState(callStates.CALL_AVAILABLE));
          console.log("------------stream update");
          if (getInterviewByIDData?.meeting_id) {
            webRTCGroupCallHandler.joinGroupCall("", getInterviewByIDData?.meeting_id);
            navigate("/interview/call-ai" + `/${getInterviewByIDData?.meeting_id}?id=${id}`);
          }
        })
        .catch(err => {
          if (err?.name === 'OverconstrainedError') {
            console.log('OverconstrainedError - Trying with default constraints');
            // Retry with default constraints
            navigator.mediaDevices.getUserMedia({ video: true, audio: true })
              .then(stream => {
                dispatch(setLocalStream(stream));
                dispatch(setCallState(callStates.CALL_AVAILABLE));
                if (getInterviewByIDData?.meeting_id) {
                  webRTCGroupCallHandler.joinGroupCall("", getInterviewByIDData?.meeting_id);
                  navigate("/interview/call-ai" + `/${getInterviewByIDData?.meeting_id}?id=${id}`);
                }
              })
              .catch(innerErr => {
                console.error('Error occurred when trying to get access to local stream', innerErr);
              });
          }
        });
    }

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
      {loading && <Loader />}
      {modal && <CameraErrorModal modal={modal} submit={submit} />}
      {type === "candidate" ? <Header /> : <SessionHeader />}
      <br />
      <br />
      <div className="start-resume-layout">
        <Container className="interview-details-div">
          <Row className="pt-5">
            <Col md="3"  >
              <div className="left-side">
                <span className="interview-heading">{data?.head}</span>
                <hr />
                <div className="interview-date my-4">
                  <div>
                    <h3>{getInterviewByIDData?.subject || ""}</h3>
                    <img src={date} className="interview-img" />
                    <span className="int-date">{moment(getInterviewByIDData?.interview_date).format("DD MMM YYYY") + (getInterviewByIDData?.interview_time ? (' at ' + getInterviewByIDData?.interview_time) : '')}</span>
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
                      AI Interviewer

                    </span>


                  </div>
                  {<>
                    <div>
                      <span>
                        <img src={adobe} height={16} className="interview-img" />
                        myCareerNext
                      </span>
                    </div>

                  </>}

                </div>
              </div>
            </Col>
            <Col md="9" className="">
              <div className="right-side">
                <span className="user-name">{`Hey, ${candidateProfileData?.first_name ? candidateProfileData?.first_name : localStorage.getItem("user_name")}`}</span>
                <br />
                <br />
                <p>The interview will be recorded for further assessment. Please ensure that the camera is on and the mike and speaker are working properly before you start the interview. Once you answer the question, click 'Submit' to submit your answer and move to the next question.</p>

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


                </div>

                {loader ? <Loader /> : <>

                  <div className='d-flex flex-column'>
                    {(credits > 0 && getInterviewByIDData?.question_answers !== null) && <div className='mt-4'>
                      <AvatarRadioToggle setSelected={setSelected} data={data_avatar} value={selected} name={"avatar"} isError={isError} label={"Please select AI avatar"} />
                    </div>}


                  </div>
                </>}
                {getInterviewByIDData?.question_answers === null && <>
                  <h1 className="title-5 text-primary mt-3"><span className="d-flex" style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>We couldn't find any questions for the selected skills.</span></h1>
                </>}
                {(credits === 0 || !credits) && <>
                  <h1 className="title-5 text-primary mt-3"><span className="d-flex" style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Something Went Wrong!</span></h1>
                </>}

                <ButtonComponent
                  disabled={!type || getInterviewByIDData?.question_answers === null || !selected}
                  type="button"
                  name={data?.start_btn_name}
                  size="md"
                  className="mt-3"
                  onClick={() => clickOnStart()}
                />
              </div>
            </Col>

          </Row>
        </Container>
        {/* <div className="ask-feedback-bottom-connection">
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
        </div> */}

      </div>
    </div>
  );
};

export default StartAI;
