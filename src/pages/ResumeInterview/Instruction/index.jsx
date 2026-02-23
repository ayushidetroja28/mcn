import axios from 'axios';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { Col, Row } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import Select from "react-select";
import adobe from "../../../../src/assets/images/icons/building-start.png";
import date from "../../../../src/assets/images/icons/date-start.png";
import name from "../../../../src/assets/images/icons/name1.png";
import { FEMALE1, FEMALE2, HEYGEN_AVATAR_1, HEYGEN_AVATAR_2, HEYGEN_AVATAR_3, HEYGEN_AVATAR_4, HEYGEN_AVATAR_5, MALE1, MALE2, MALE3 } from '../../../assets';
import coin from "../../../assets/images/icons/coin.png";
import { ButtonComponent, Loader } from '../../../components';
import AvatarRadioToggle from '../../../components/From/AvatarRadioToggle';
import { setLocalStream } from '../../../services/slices/callSlice';
import { getInterviewByIDAPI } from '../../../services/slices/sessionSlice';
import CameraErrorModal from '../../Sessions/Start/CameraErrorModal';
import './index.scss';
import { HEYGEN_X_API_KEY } from '../../../utils/utils';
const Instruction = () => {

    let { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { getInterviewByIDData, loading } = useSelector((state) => state.session);
    const { candidateProfileData } = useSelector((state) => state.auth);

    const { cameraError } = useSelector((state) => state.call);

    const [modal, setModal] = useState(false)

    useEffect(() => {
        if (cameraError) {
            setModal(true);
        }
    }, [cameraError])

    const submit = () => {
        window.location = "/interview/overview";
    }

    useEffect(() => {
        dispatch(getInterviewByIDAPI({ path: `/interview-requests?id=${id}&count=1&page=1` }))
    }, []);

    const [selectedCamera, setSelectedCamera] = useState(null);
    const [camera, setCamera] = useState(null);
    const [selectedSpeaker, setSelectedSpeaker] = useState(null);
    const [speaker, setSpeaker] = useState(null);
    const [selectedMicrophone, setSelectedMicrophone] = useState(null);
    const [microphone, setMicrophone] = useState(null);
    const [isError, setISError] = useState(true);
    const [selected, setSelected] = useState("");
    const data = [
        { value: "Microsoft David - English (United States)", icon: MALE1, label: "David" },
        { value: "Microsoft Heera - English (India)", icon: FEMALE1, label: "Heera" },
        { value: "Microsoft Ravi - English (India)", icon: MALE2, label: "Ravi" },
        { value: "Microsoft Zira - English (United States)", icon: FEMALE2, label: "Zira" },
        { value: "Microsoft Mark - English (United States)", icon: MALE3, label: "Mark" },
    ];
    const data_avatar = [
        { value: "Wayne", icon: HEYGEN_AVATAR_1, label: "Wayne" },
        { value: "Silas", icon: HEYGEN_AVATAR_2, label: "Silas" },
        { value: "Anastasia", icon: HEYGEN_AVATAR_3, label: "Anastasia" },
        { value: "June", icon: HEYGEN_AVATAR_4, label: "June" },
        { value: "Judy", icon: HEYGEN_AVATAR_5, label: "Judy" },
    ];
    useEffect(() => {
        navigator.mediaDevices.getUserMedia({ audio: true, video: false })
            .then(stream => {
                dispatch(setLocalStream(stream));
                return navigator.mediaDevices.enumerateDevices();
            }).then(devices => {
                // const selectedCameraData = devices.find(device => device.kind === 'videoinput');
                const selectedMicrophoneData = devices.find(device => device.kind === 'audioinput');
                const selectedSpeakerData = devices.find(device => device.kind === 'audiooutput');
                // setSelectedCamera({ value: selectedCameraData?.deviceId, label: selectedCameraData?.label });
                setSelectedMicrophone({ value: selectedMicrophoneData?.deviceId, label: selectedMicrophoneData?.label });
                setSelectedSpeaker({ value: selectedSpeakerData?.deviceId, label: selectedSpeakerData?.label });
                let a = [];
                let b = [];
                let c = [];
                devices.map((item) => {
                    // if (item.kind === 'videoinput') {
                    //     a.push({ value: item?.deviceId, label: item?.label })
                    // }
                    if (item.kind === 'audioinput') {
                        b.push({ value: item?.deviceId, label: item?.label })
                    }
                    if (item.kind === 'audiooutput') {
                        c.push({ value: item?.deviceId, label: item?.label })
                    }
                })
                // setCamera(a);
                setMicrophone(b);
                setSpeaker(b);
            })
            .catch(error => {
                console.error('Error accessing media devices:', error);
            });
    }, []);

    useEffect(() => {
        if (selected) {
            if (selected === "Microsoft David - English (United States)") {
                localStorage.setItem("voice", JSON.stringify({ voice: selected, name: "MALE1" }))
            } else if (selected === "Microsoft Heera - English (India)") {
                localStorage.setItem("voice", JSON.stringify({ voice: selected, name: "FEMALE1" }))
            } else if (selected === "Microsoft Ravi - English (India)") {
                localStorage.setItem("voice", JSON.stringify({ voice: selected, name: "MALE2" }))
            } else if (selected === "Microsoft Zira - English (United States)") {
                localStorage.setItem("voice", JSON.stringify({ voice: selected, name: "FEMALE2" }))
            } else if (selected === "Microsoft Mark - English (United States)") {
                localStorage.setItem("voice", JSON.stringify({ voice: selected, name: "MALE3" }))
            } else {
                localStorage.setItem("voice", JSON.stringify({ voice: selected, name: selected }))
            }
        }
    }, [selected])

    const [credits, setCredits] = useState(0);
    const [flow, setFlow] = useState('');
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

    console.log("------credits----", flow);


    const clickOnStart = () => {
        localStorage.setItem('flow', flow || "normal");
        const constraints = {
            video: false,
            audio: { deviceId: { exact: selectedMicrophone?.value } },
        };

        navigator.mediaDevices.getUserMedia(constraints)
            .then(stream => {
                dispatch(setLocalStream(stream));
                navigate(`/resume_interview/interview/${id}`);
            })
            .catch(err => {
                if (err?.name === 'OverconstrainedError') {
                    console.log('OverconstrainedError - Trying with default constraints');
                    // Retry with default constraints
                    navigator.mediaDevices.getUserMedia({ video: true, audio: true })
                        .then(stream => {
                            dispatch(setLocalStream(stream));
                            if (getInterviewByIDData?.meeting_id) {
                                navigate(`/resume_interview/interview/${id}`);
                            }
                        })
                        .catch(innerErr => {
                            console.error('Error occurred when trying to get access to local stream', innerErr);
                        });
                }
            });
    }

    return (
        <div className="main">
            {loading && <Loader />}
            {modal && <CameraErrorModal modal={modal} submit={submit} />}

            <div className="start-resume-layout">
                <div className="interview-details-div">
                    <Row>
                        <Col md="3">
                            <div className="left-side">
                                <span className="interview-heading">{"Interview Details"}</span>
                                <hr />
                                <div className="interview-date my-4">
                                    <div>
                                        <h3>{getInterviewByIDData?.subject || ""}</h3>
                                        <img src={date} className="interview-img" />
                                        <span className="int-date">{moment(getInterviewByIDData?.interview_date).format("DD MMM YYYY") + (getInterviewByIDData?.interview_time ? (' at ' + getInterviewByIDData?.interview_time) : '')}</span>
                                    </div>
                                    <div>
                                        <span className="coins">
                                            <img src={coin} height={15} width={15} /> 200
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
                                            Resume Interviewer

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
                        <Col md="9" className="resume-interview-option">
                            <div className="right-side">
                                <span className="user-name">{`Hey, ${candidateProfileData?.first_name ? candidateProfileData?.first_name : localStorage.getItem("user_name")}`}</span>
                                <br />
                                <br />
                                <p>The interview will be recorded for further assessment. Please ensure that the camera is on and the mike and speaker are working properly before you start the interview. Once you answer the question, click 'Submit' to submit your answer and move to the next question.</p>

                                <div className='d-flex'>
                                    {/* <div style={{ maxWidth: "200px" }}>
                                        {selectedCamera && <Select
                                            className="React mt-1"
                                            classNamePrefix="select"
                                            options={camera}
                                            defaultValue={selectedCamera}
                                            onChange={(e) => {
                                                setSelectedCamera(e.value);
                                            }}
                                        />}
                                    </div> */}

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
                                    {(credits > 0) && <div className='my-3'>
                                        <div className='d-flex justify-content-center align-items-center'>
                                            <div style={{ maxWidth: "700px" }}>

                                                <div className="options-container">
                                                    <div className="option-card" onClick={() => setFlow("normal")}>
                                                        {/* <div className="option-icon">
                                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="#3498db">
                                                        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14h-2v-4H8v-2h4V7h2v4h4v2h-4v4z" />
                                                    </svg>
                                                </div> */}
                                                        <div className="option-title text-center">Try a Free AI Interview</div>
                                                        <div className="option-description text-center">Get a quick taste of our AI-powered interview experience at no cost.</div>

                                                    </div>

                                                    <div className="option-card" onClick={() => setFlow("heygen")}>
                                                        {/* <div className="option-icon">
                                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="#f39c12">
                                                        <path d="M12 10.9c-.61 0-1.1.49-1.1 1.1s.49 1.1 1.1 1.1c.61 0 1.1-.49 1.1-1.1s-.49-1.1-1.1-1.1zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm2.19 12.19L6 18l3.81-8.19L18 6l-3.81 8.19z" />
                                                    </svg>
                                                </div> */}
                                                        <div className="option-title text-center">Take a Paid Professional AI Interview</div>
                                                        <div className="option-description text-center">Get a full video AI interview simulating real interview experience</div>

                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>}
                                    <div className='d-flex flex-column'>
                                        {(credits <= 0 || flow === 'normal' || !credits) && <div className='mt-4'>
                                            <AvatarRadioToggle setSelected={setSelected} data={data} value={selected} name={"avatar"} isError={isError} label={"Please select avatar"} />
                                        </div>}
                                        {flow === 'heygen' && <div className='mt-4'>
                                            <AvatarRadioToggle setSelected={setSelected} data={data_avatar} value={selected} name={"avatar"} isError={isError} label={"Please select AI avatar"} />
                                        </div>}
                                        <br />
                                        <div>
                                            <ButtonComponent
                                                disabled={(credits > 0 ? !flow : !selected) || ((flow === 'normal' || flow === 'heygen') ? !selected : false)}
                                                type="button"
                                                name={"START RESUME INTERVIEW"}
                                                size="md"
                                                className="mt-3"
                                                onClick={() => clickOnStart()}
                                            />

                                        </div>

                                    </div>
                                </>}
                            </div>
                        </Col>

                    </Row>
                </div>


            </div>
        </div>
    )
}

export default Instruction