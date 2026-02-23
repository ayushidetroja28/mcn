import moment from 'moment';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { Col, Nav, NavItem, NavLink, Row } from 'reactstrap';
import { Loader } from '../../components';
import { AiInterviewFeedback, completeInterviewApi, getInterviewByIDAPI, getNextQuestionAPI, updateResumeInstanceAPI } from "../../services/slices/sessionSlice";
import ThankYouModalInterview from './Modal/ThankYouModalInterview';
import ResumeChat from './ResumeChat';
import ResumeCurrentChat from './ResumeChat/ResumeCurrentChat';
import StreamingAvatar, { AvatarQuality, StreamingEvents, TaskType } from '@heygen/streaming-avatar';
import AvatarMain from '../../components/TestPlayer/AvatarMain';

const ResumeTestQuestion = () => {
    let { id } = useParams();
    const isPlay = useRef(true);
    const [playQuestion, setPlayQuestion] = useState(false);
    const childRef = useRef();

    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(getInterviewByIDAPI({ path: `/interview-requests?id=${id}&count=1&page=1` }));
    }, []);

    const { getInterviewByIDData, loading } = useSelector((state) => state.session);
    const [questionList, setQuestionList] = useState([])
    const [thanksModal, setThanksModal] = useState(false)
    const [step, setStep] = useState(0);
    const [value, setValue] = useState("");
    const [response, setResponse] = useState("");
    const [voices, setVoices] = useState([]);

    const [disable, setDisable] = useState(true);
    const [isLastStep, setISLastStep] = useState(false);
    const [start_state, setStart] = useState(false);
    const [displaySkip, setDisplaySkip] = useState(false);
    const [text, setText] = useState('');
    const [timer, setTimer] = useState("00:00");
    const [displayRelevant, setDisplayRelevant] = useState(true);
    const avatar = JSON.parse(localStorage.getItem("voice"));
    const [currentQuestionIndex, setCurrentQuestion] = useState('');
    let recognition = useRef(null); // Initialize recognition variable
    const synth = window.speechSynthesis;
    const divRef = useRef(null);

    const flow = localStorage.getItem('flow');
    const avatarHeygen = useRef(null); // State for avatar instance
    const [loader, setLoader] = useState(localStorage.getItem('flow') === 'heygen' ? true : false);

    useEffect(() => {
        if (flow === 'normal') {
            const populateVoices = () => {
                const synthVoices = synth.getVoices();
                setVoices(synthVoices.find(voice => voice.name === avatar?.voice));
            };
            if (synth.onvoiceschanged !== undefined) {
                populateVoices();
                synth.onvoiceschanged = populateVoices;
            }
            return () => {
                synth.onvoiceschanged = null;
            };
        }
    }, [synth]);

    useEffect(() => {
        flow === 'heygen' && childRef.current.initializeAvatarSession();
    }, [])


    const handleSpeak = async (text) => {
        setTimeout(() => {
            divRef.current.scrollIntoView({ behavior: "smooth" });
        }, 500);

        if (flow === 'heygen') {
            if (avatarHeygen.current && text) {
                isPlay.current = false;
                await avatarHeygen.current.speak({
                    text: text,
                    task_type: TaskType.REPEAT,
                });
            }
        } else {
            isPlay.current = false;
            try {
                const utterance = new SpeechSynthesisUtterance(text);
                utterance.voice = voices;
                utterance.onend = () => {
                    isPlay.current = true;
                    setDisable(false);
                    // playQuestion === true && setPlayQuestion(false);
                    setPlayQuestion(false);
                };
                speechSynthesis.speak(utterance);
            } catch (error) {
                console.error('Speech synthesis error:', error);
            }
        }
    };

    const handleReplaySpeak = async (text) => {
        if (avatarHeygen.current && text) {
            isPlay.current = false;
            await avatarHeygen.current.speak({
                text: text,
                task_type: TaskType.REPEAT,
            });
        }
    };

    const handleStopTaking = (event) => {
        if (event.detail) {
            isPlay.current = true;
            setPlayQuestion(false);
            setDisable(false);
        }
    }

    // Clean up avatar session on component unmount
    useEffect(() => {
        return () => {
            flow === 'heygen' && childRef?.current?.endAvatarSession(); // Terminate session on unmount
        };
    }, []);

    useEffect(() => {
        if (getInterviewByIDData) {
            let a = [];
            getInterviewByIDData?.question_answers?.map((item) => {
                a.push({
                    "id": item?.id,
                    "reply": item?.reply,
                    "answer": item?.answer,
                    "parent": item?.parent,
                    "skipped": item?.skipped,
                    "question": item?.question,
                    "time_taken": item?.time_taken,
                    "is_follow_up": item?.is_follow_up,
                    "is_last_question": item?.is_last_question,
                    "is_next_question": item?.is_next_question,
                    "question_feedback": item?.question_feedback,
                    "answer_audio": ""
                })
            });
            // handleSpeak(a?.[0]?.question);
            setCurrentQuestion(0);
            setQuestionList(a);
        }
    }, [getInterviewByIDData])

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
            <Row className='mt-4'>
                {/* {localStream2 && <CallVideo key={localStream2?.id} stream={localStream2} />} */}
            </Row>
        </div>
    )

    const handleRecording = () => {
        if (start_state) {
            stopListening();
            setStart(false);
        } else {
            startListening();
            setStart(true);
        }
    }

    console.log("------text--------", text);

    const startListening = () => {

        // if (!start_state && recognition.current) {
        //     setStart(true);
        //     recognition.current.start();
        // }
        if (!start_state) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

            if (SpeechRecognition) {
                setText("");
                // let lastUpdate = Date.now();
                recognition.current = new SpeechRecognition();
                recognition.current.continuous = true;
                recognition.current.interimResults = true;
                recognition.current.onresult = (event) => {
                    const transcript = Array.from(event.results)
                        .map((result) => result[0])
                        .map((result) => result.transcript)
                        .join('');
                    setText(transcript);
                    // if (Date.now() - lastUpdate > 200) { // Adjust the interval as needed
                    //     lastUpdate = Date.now();
                    // }
                };
            } else {
                console.error('Speech recognition.current is not available in this browser.');
            }
            recognition.current.start();
            setStart(true);
        }
    };

    const stopListening = () => {
        if (start_state) {
            setStart(false);
            recognition.current.stop();
            recognition.current = null;
            let a = [...questionList];
            a[step].answer = text;
            a[step].time_taken = timer;
            setQuestionList(a);
            let payload = {
                "status": "ongoing",
                "id": id,
                "interviewer_id": 411,
                "interview_type": "resume_evaluation",
                "email": localStorage.getItem("email"),
                "question_obj": a[step]
            }
            dispatch(updateResumeInstanceAPI(payload)).then((res) => {
                if (res?.data?.statusCode === 200) {
                    let b = [...questionList];
                    b[step].reply = res?.data?.response?.reply;
                    setQuestionList(b);
                    setDisplaySkip(res?.data?.response?.can_skip);
                    setText("");
                    if (res?.data?.response?.submit_interview === true) {
                        setISLastStep(true);
                        setResponse(res?.data?.response?.reply || "No Response");
                        if (flow === 'heygen') {
                            handleReplaySpeak(res?.data?.response?.reply || "No Response");
                        }
                    } else {
                        setResponse(res?.data?.response?.reply || "No Response");
                        if (flow === 'heygen') {
                            handleReplaySpeak(res?.data?.response?.reply || "No Response");
                        }
                    }
                }
            })
        }
    };

    const goPastInterview = () => {
        localStorage.removeItem("flow")
        if (flow === 'heygen') {
            childRef?.current?.endAvatarSession();
        }
        // localStream.getTracks().forEach((track) => { track.stop() });
        // localStream.getAudioTracks()[0].stop();
        // localStream.getVideoTracks()[0].stop();
        navigate("/interview/past");
        // window.location.reload();
    }

    const currentQue = () => {
        let foundId = null;
        questionList.find(item => {
            if (item.reply === null) {
                foundId = item.id;
                return true; // exit the loop
            }
        });
        return foundId;
    }

    const handleNextQuestion = () => {
        if (isLastStep) {
            let a = [...questionList];
            setQuestionList(a);
            let payload = {
                "status": "evaluating",
                "id": id,
                "email": localStorage.getItem("email"),
                "question_answers": a
            }
            dispatch(updateResumeInstanceAPI(payload)).then((res) => {
                if (res?.data?.statusCode === 200) {
                    setDisplaySkip(res?.data?.response?.can_skip);
                    dispatch(AiInterviewFeedback({ id: id, "interview_type": "resume_evaluation", "interviewer_id": 411, "status": "done" })).then((res2) => {
                        if (res2?.data?.statusCode === 200) {
                            dispatch(completeInterviewApi({
                                "id": id,
                                "status": "done",
                                "interview_url": [],
                                "interviewer_id": 411
                            })).then((res3) => {
                                if (res3?.data?.statusCode === 200) {
                                    setThanksModal(true);
                                }
                            })
                        }
                    })
                }
            })
        } else {
            dispatch(getNextQuestionAPI()).then((res) => {
                if (res?.data?.statusCode === 200) {
                    let q = res?.data?.response?.question;
                    let is_follow_up = res?.data?.response?.is_follow_up;

                    let a = [...questionList];
                    let response = res?.data?.response;
                    setISLastStep(response?.is_last_question);
                    if (response?.id === 1 || response?.parent === 1 || response?.id === 2 || response?.parent === 2 || response?.id === 8 || response?.parent === 8 || response?.id === 9 || response?.parent === 9 || response?.id === 10 || response?.parent === 10) {
                        // setDisplayRelevant(false);
                        setDisplayRelevant(true);
                    } else {
                        setDisplayRelevant(true);
                    }
                    if (response?.parent !== undefined) {
                        let parentID = response?.parent;
                        let nextQuestionID = response?.id;
                        let isParentAvailable = false;

                        // Check if parent exists in question list
                        for (let i = 0; i < a?.length; i++) {
                            if (a[i]?.id === parentID) {
                                isParentAvailable = true;
                                break;
                            }
                        }
                        // If parent is available, add the next question to the list
                        if (isParentAvailable) {
                            let parentIndex = a.findIndex(item => item.id === parentID);
                            // Find the index to insert the next question after its parent
                            let insertIndex = parentIndex + 1;
                            // Find the index of the next sibling question
                            while (insertIndex < a.length && a[insertIndex].parent === parentID) {
                                insertIndex++;
                            }
                            a.splice(insertIndex, 0, {
                                id: nextQuestionID, parent: parentID, "reply": response?.reply,
                                "answer": response?.answer,
                                "skipped": response?.skipped,
                                "question": response?.question,
                                "time_taken": response?.time_taken,
                                "is_follow_up": response?.is_follow_up,
                                "is_last_question": response?.is_last_question,
                                "is_next_question": response?.is_next_question,
                                "question_feedback": response?.question_feedback
                            });
                        }
                    }
                    // If no parent, simply add the next question to the list
                    else {
                        let id = res?.data?.response?.id;
                        a[step + 1].question = q.replaceAll("\"", "");
                        a[step + 1].is_follow_up = is_follow_up;
                        a[step + 1].id = id;
                    }
                    a[step + 1].answer = '';
                    setQuestionList(a);
                    setCurrentQuestion(step + 1);
                    setStep(step + 1);
                    setTimer("00:00");
                    setDisable(true);
                    setResponse("");
                    setText("");
                    setPlayQuestion(true);
                    // playQuestion === false && setPlayQuestion(true);
                    if (is_follow_up === true) {
                        handleSpeak("This is follow up question. " + q.replaceAll("\"", ""));
                    } else {
                        handleSpeak(q.replaceAll("\"", ""));
                    }
                }
            })
        }
    }

    const handleIrrelevante = (value) => {
        // let a = [...questionList];
        // a[step].answer = text;
        // a[step].time_taken = timer;
        // setQuestionList(a);
        let payload = {
            "status": "ongoing",
            "id": id,
            "interviewer_id": 411,
            "interview_type": "resume_evaluation",
            "email": localStorage.getItem("email"),
            "question_obj": questionList[step]
        }
        dispatch(updateResumeInstanceAPI(payload)).then((res) => {
            if (res?.data?.statusCode === 200) {
                let b = [...questionList];
                b[step].reply = res?.data?.response?.reply;
                setDisplaySkip(res?.data?.response?.can_skip);
                setQuestionList(b);
                setText("");

                if (res?.data?.response?.submit_interview === true) {
                    setISLastStep(true);
                } else {
                    dispatch(getNextQuestionAPI()).then((res2) => {
                        if (res2?.data?.statusCode === 200) {
                            if (step === 0 || step === 7 || step === 8 || step === 9) {
                                // setDisplayRelevant(false);
                                setDisplayRelevant(true);
                            } else {
                                setDisplayRelevant(true);
                            }
                            let q = res2?.data?.response?.question;
                            let is_follow_up = res2?.data?.response?.is_follow_up;
                            setISLastStep(res2?.data?.response?.is_last_question);
                            let a = [...questionList];
                            a[step + 1].question = q?.replaceAll("\"", "");
                            a[step + 1].is_follow_up = is_follow_up;
                            a[step + 1].answer = '';
                            setQuestionList(a);
                            setCurrentQuestion(step + 1);
                            setStep(step + 1);
                            setTimer("00:00");
                            setDisable(true);
                            setResponse("");
                            setText("");
                            setPlayQuestion(true);
                            // playQuestion === false && setPlayQuestion(true);
                            if (is_follow_up === true) {
                                handleSpeak("This is follow up question. " + q.replaceAll("\"", ""));
                            } else {
                                handleSpeak(q.replaceAll("\"", ""));
                            }
                        }
                    })
                }
            }
        })
    }

    const handleSkip = () => {
        let payload = {
            "status": "ongoing",
            "id": id,
            "interviewer_id": 411,
            "interview_type": "resume_evaluation",
            "email": localStorage.getItem("email"),
            "question_obj": questionList[step]
        }
        dispatch(updateResumeInstanceAPI(payload)).then((res) => {
            if (res?.data?.statusCode === 200) {
                let b = [...questionList];
                b[step].reply = res?.data?.response?.reply;
                setQuestionList(b);
                setDisplaySkip(res?.data?.response?.can_skip);
                setText("");

                if (res?.data?.response?.submit_interview === true) {
                    setISLastStep(true);
                } else {
                    dispatch(getNextQuestionAPI()).then((res2) => {
                        if (res2?.data?.statusCode === 200) {

                            let q = res2?.data?.response?.question;
                            let is_follow_up = res2?.data?.response?.is_follow_up;

                            let a = [...questionList];
                            let response = res2?.data?.response;
                            setISLastStep(response?.is_last_question);
                            if (response?.id === 1 || response?.parent === 1 || response?.id === 2 || response?.parent === 2 || response?.id === 8 || response?.parent === 8 || response?.id === 9 || response?.parent === 9 || response?.id === 10 || response?.parent === 10) {
                                // setDisplayRelevant(false);
                                setDisplayRelevant(true);
                            } else {
                                setDisplayRelevant(true);
                            }
                            if (response?.parent !== undefined) {
                                let parentID = response?.parent;
                                let nextQuestionID = response?.id;
                                let isParentAvailable = false;

                                // Check if parent exists in question list
                                for (let i = 0; i < a?.length; i++) {
                                    if (a[i]?.id === parentID) {
                                        isParentAvailable = true;
                                        break;
                                    }
                                }
                                // If parent is available, add the next question to the list
                                if (isParentAvailable) {
                                    let parentIndex = a.findIndex(item => item.id === parentID);
                                    // Find the index to insert the next question after its parent
                                    let insertIndex = parentIndex + 1;
                                    // Find the index of the next sibling question
                                    while (insertIndex < a.length && a[insertIndex].parent === parentID) {
                                        insertIndex++;
                                    }
                                    a.splice(insertIndex, 0, {
                                        id: nextQuestionID, parent: parentID, "reply": response?.reply,
                                        "answer": response?.answer,
                                        "skipped": response?.skipped,
                                        "question": response?.question,
                                        "time_taken": response?.time_taken,
                                        "is_follow_up": response?.is_follow_up,
                                        "is_last_question": response?.is_last_question,
                                        "is_next_question": response?.is_next_question,
                                        "question_feedback": response?.question_feedback
                                    });
                                }
                            }
                            // If no parent, simply add the next question to the list
                            else {
                                let id = res2?.data?.response?.id;
                                a[step + 1].question = q.replaceAll("\"", "");
                                a[step + 1].is_follow_up = is_follow_up;
                                a[step + 1].id = id;
                            }
                            a[step + 1].answer = '';
                            setQuestionList(a);
                            setCurrentQuestion(step + 1);
                            setStep(step + 1);
                            setTimer("00:00");
                            setDisable(true);
                            setResponse("");
                            setText("");
                            setPlayQuestion(true);
                            // playQuestion === false && setPlayQuestion(true);
                            if (is_follow_up === true) {
                                handleSpeak("This is follow up question. " + q.replaceAll("\"", ""));
                            } else {
                                handleSpeak(q.replaceAll("\"", ""));
                            }
                        }
                    })
                }
            }
        })
    }

    const clickReAttempt = () => {
        setPlayQuestion(false);
        setResponse("");
        setDisable(false);
        setDisplaySkip(false);
        setDisplayRelevant(false);
        let a = [...questionList];
        a[step].answer = "";
        a[step].time_taken = "";
        a[step].reply = "";
        setQuestionList(a);
    }

    return (
        <div>
            {(loading || loader) && <Loader />}
            {thanksModal && <ThankYouModalInterview modal={thanksModal} setModal={setThanksModal} goPastInterview={goPastInterview} />}

            <div className="resume-call-start">
                <div className={`px-4 py-4`}>
                    <Row style={{ height: `${window.innerHeight - 150}px` }} className="match-height gap-2">
                        <Col md="12" lg="4" sm="12" className="resume-call-div p-4">
                            <div className="h-100">
                                <div className='h-100 d-flex justify-content-between flex-column'>
                                    <div className=''>
                                        <div className="resume-heading">
                                            Resume Interview
                                        </div>


                                        <Nav className="mb-0 mt-2 cursor-pointer resume-nav">
                                            <NavItem>
                                                <NavLink
                                                    active={true}

                                                    className={`py-3 active`}
                                                >
                                                    Details
                                                </NavLink>
                                            </NavItem>
                                        </Nav>
                                        <div className="low-hr" />
                                        <DetailsComponent />
                                    </div>
                                    <div className=''>
                                        {flow === 'heygen' &&
                                            <AvatarMain ref={childRef} handleStopTaking={handleStopTaking} avatarHeygen={avatarHeygen} setLoader={setLoader} name={avatar?.name} />
                                        }
                                    </div>
                                </div>
                            </div>
                        </Col>
                        <Col className="resume-image-div" style={{ height: `${window.innerHeight - 150}px` }}>
                            <div className='overflow-y-scroll' >
                                {questionList?.map((item, index) => (index < step) && <ResumeChat mainAvatar={flow === 'heygen' ? avatarHeygen.current : ''} item={item} voices={voices} isPlay={isPlay} name={avatar?.name || "MALE1"} setPlayQuestion={setPlayQuestion} playQuestion={playQuestion} currentQuestionIndex={currentQuestionIndex} index={index} setCurrentQuestion={setCurrentQuestion} />)}

                                {questionList?.map((item, index) => index === step && <ResumeCurrentChat mainAvatar={flow === 'heygen' ? avatarHeygen.current : ''} item={item} voices={voices} isPlay={isPlay} handleSkip={handleSkip} handleNextQuestion={handleNextQuestion} handleRecording={handleRecording} start_state={start_state} candidate_answer={text} timer={timer} setTimer={setTimer} name={avatar?.name || "MALE1"} response={response} setDisable={setDisable} disable={disable} isLastStep={isLastStep} setPlayQuestion={setPlayQuestion} playQuestion={playQuestion} currentQuestionIndex={currentQuestionIndex} index={index} setCurrentQuestion={setCurrentQuestion} displayRelevant={displayRelevant} handleIrrelevante={handleIrrelevante} displaySkip={displaySkip} clickReAttempt={clickReAttempt} />)}

                                <div ref={divRef}></div>
                            </div>
                        </Col>
                    </Row>

                </div>
            </div>


        </div>
    )
}

export default ResumeTestQuestion