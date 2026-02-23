
import { TaskType } from '@heygen/streaming-avatar';
import { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Loader } from '../../../components';
import { ButtonPrimary } from '../../../components/Buttons/Buttons';
import AvatarMain from '../../../components/TestPlayer/AvatarMain';
import { submitMockInterviewAPI } from '../../../services/slices/mockAISlice';
import { AiInterviewFeedback } from '../../../services/slices/sessionSlice';
import ThankYouModalInterview from '../../ResumeInterview/Modal/ThankYouModalInterview';
import '../index.scss';
import { getSignedURLApi } from '../../../services/slices/profileSlice';
import axios from 'axios';
import { readFileAsync } from '../../../utils/utils';
import ReviewModal from './ReviewModal';
import { Progress } from 'rsuite';

function MockInterviewScreen({ firstQuestion, interview_id, progress, interviewInstanceID, aiFeedback }) {
    const [currentQuestion, setCurrentQuestion] = useState('');
    const currentQuestionCount = useRef(1);
    const answerText = useRef('Your speech will appear here as you answer...');
    const [danswerText, setDisplayAnswer] = useState('Your speech will appear here as you answer...');
    const [totalQuestions, setTotalQuestionCount] = useState(0);
    const [isMicOn, setIsMicOn] = useState(true);
    const [isCameraOn, setIsCameraOn] = useState(true);
    const [isPaused, setIsPaused] = useState(false);
    const mediaStreamRef = useRef(null);
    const recognitionRef = useRef(null);
    const candidateVideoRef = useRef(null);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [thanksModal, setThanksModal] = useState(false)
    const [reviewModal, setReviewModal] = useState(false)
    const [loader, setLoader] = useState(true);
    const [loading, setLoading] = useState(false);
    const avatarHeygen = useRef(null); // State for avatar instance
    const childRef = useRef();
    const [disable, setDisable] = useState(true);
    const start_state = useRef(false);
    // let recordedChunks = [];
    const mediaRecorderRef = useRef(null);
    let recognition = useRef(null);

    const [recordedChunks, setRecordedChunks] = useState([]);
    const canvasRef = useRef(null);

    useEffect(() => {
        childRef.current.initializeAvatarSession();
        return () => {
            childRef?.current?.endAvatarSession(); // Terminate session on unmount
        };
    }, [])

    const aiVideoRef = useRef(null);

    useEffect(() => {
        if (!canvasRef.current) return; // Exit if canvas is not ready
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return; // Exit if context is not available
        const candidateVideo = candidateVideoRef.current;
        const aiVideoContainer = document.querySelector('.user-streaming-avatar');
        const aiVideo = aiVideoContainer?.querySelector('video');

        canvas.width = 1280;
        canvas.height = 450;

        const drawVideos = () => {
            if (candidateVideo && candidateVideo.readyState >= 2 && aiVideo && aiVideo.readyState >= 2 && ctx) {
                ctx.drawImage(aiVideo, 0, 0, canvas.width / 2, canvas.height); // AI video on left
                ctx.drawImage(candidateVideo, canvas.width / 2, 0, canvas.width / 2, canvas.height); // Candidate video on right
            } else {
                console.log('Video not ready:', {
                    candidateReady: candidateVideo?.readyState,
                    aiVideoReady: aiVideo?.readyState,
                });
            }
            requestAnimationFrame(drawVideos);
        };

        // Wait for AI video to be ready
        const checkVideoReady = setInterval(() => {
            if (aiVideo && aiVideo.readyState >= 2 && candidateVideo && candidateVideo.readyState >= 2) {
                console.log('Both videos ready, starting canvas draw');
                drawVideos();
                clearInterval(checkVideoReady);
            }
        }, 500);

        return () => {
            clearInterval(checkVideoReady);
            cancelAnimationFrame(drawVideos); // Cleanup
        };
    }, [canvasRef.current]);

    useEffect(() => {
        if (progress) {
            let a = progress?.split("/");
            currentQuestionCount.current = Number(a?.[0]);
            setTotalQuestionCount(Number(a?.[1]));
        }
    }, [progress])

    useEffect(() => {
        if (firstQuestion) {
            setCurrentQuestion(firstQuestion);
        }
    }, [firstQuestion])

    useEffect(() => {
        if (loader === false && firstQuestion) {
            speakQuestion(firstQuestion);
        }
    }, [loader])

    useEffect(() => {
        async function setupMedia() {
            try {
                mediaStreamRef.current = await navigator.mediaDevices.getUserMedia({
                    video: true,
                    audio: true
                });
                if (candidateVideoRef.current) {
                    candidateVideoRef.current.srcObject = mediaStreamRef.current;
                }
                // initializeSpeechRecognition();
            } catch (error) {
                alert('Please allow camera and microphone access to start the interview.');
                console.error('Media access error:', error);
            }
        }
        setupMedia();

        return () => {
            if (mediaStreamRef.current) {
                mediaStreamRef.current.getTracks().forEach(track => track.stop());
            }
            if (recognitionRef.current) {
                recognitionRef.current.stop();
            }
            if (silenceTimeoutRef.current) {
                clearTimeout(silenceTimeoutRef.current);
            }
            setSilenceTimer(null);
        };
    }, []);


    const stopRecording = async () => {
        if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
            setTimeout(() => {
                mediaRecorderRef.current.stop();
            }, 100); // Delay to ensure chunks are processed
        }


    }

    const startRecording = () => {
        if (!canvasRef.current) {
            console.error('Canvas is not available');
            return;
        }
        setRecordedChunks([]); // Reset state
        const localChunks = []; // Use local array to collect chunks
        const canvas = canvasRef.current;
        const stream = canvas.captureStream(30); // 30 fps

        // Create an AudioContext to mix audio streams
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const destination = audioContext.createMediaStreamDestination();

        // Add audio from candidate's stream
        const candidateStream = candidateVideoRef.current?.srcObject;
        if (candidateStream) {
            const audioTracks = candidateStream.getAudioTracks();
            if (audioTracks.length > 0) {
                const candidateSource = audioContext.createMediaStreamSource(new MediaStream([audioTracks[0]]));
                candidateSource.connect(destination);
            } else {
                console.error('No audio tracks in candidate stream');
            }
        } else {
            console.error('Candidate stream not available');
        }

        // Add audio from AI video
        const aiVideoContainer = document.querySelector('.user-streaming-avatar');
        const aiVideo = aiVideoContainer?.querySelector('video');
        if (aiVideo) {
            aiVideo.muted = false;
            aiVideo.volume = 1.0;
            aiVideo.play().catch((e) => console.error('AI video playback error:', e));

            const aiStream = aiVideo.captureStream ? aiVideo.captureStream() : aiVideo.mozCaptureStream ? aiVideo.mozCaptureStream() : null;
            if (aiStream) {
                const audioTracks = aiStream.getAudioTracks();
                if (audioTracks.length === 0) {
                    console.error('No audio tracks found in AI video stream');
                } else {
                    const aiSource = audioContext.createMediaStreamSource(new MediaStream([audioTracks[0]]));
                    aiSource.connect(destination);
                    audioTracks.forEach((track) => {
                        track.enabled = true;
                    });
                }
            } else {
                console.error('AI video captureStream not supported');
            }
        } else {
            console.error('AI video element not found');
        }

        // Add mixed audio tracks to the canvas stream
        const mixedAudioTrack = destination.stream.getAudioTracks()[0];
        if (mixedAudioTrack) {
            stream.addTrack(mixedAudioTrack);
        } else {
            console.error('No mixed audio track created');
        }

        if (!stream.getVideoTracks().length) {
            console.error('No video tracks in canvas stream');
            return;
        }
        if (!stream.getAudioTracks().length) {
            console.error('No audio tracks in final stream');
            return;
        }

        // Create MediaRecorder with explicit codecs
        const mediaRecorder = new MediaRecorder(stream, { mimeType: 'video/webm;codecs=vp8,opus' });
        mediaRecorderRef.current = mediaRecorder;

        mediaRecorder.ondataavailable = (event) => {
            if (event.data.size > 0) {
                localChunks.push(event.data);
            } else {
            }
        };

        mediaRecorder.onstop = async () => {
            recognitionRef.current?.stop();
            recognitionRef.current = null;
            audioContext.close(); // Clean up AudioContext
            if (localChunks.length === 0) {
                console.error('No recorded chunks available');
                setLoading(false);
                return;
            }
            const recordedBlob = new Blob(localChunks, { type: 'video/webm' });
            if (recordedBlob.size === 0) {
                console.error('Recorded blob is empty');
                setLoading(false);
                return;
            }
            const webmFile = new File([recordedBlob], `interview-Q${currentQuestionCount.current}.webm`, {
                type: 'video/webm',
            });
            const fileContent = await readFileAsync(webmFile);
            dispatch(getSignedURLApi({
                filename: webmFile?.name || `interview-Q${currentQuestionCount.current}.webm`,
                tag: 'projects',
            })).then((res) => {
                let url = res?.data?.response?.generated_url;
                if (res?.data?.statusCode === 200) {
                    axios.put(url, fileContent, {
                        headers: {
                            'Content-Type': 'application/octet-stream',
                        },
                    }).then(() => {
                        nextQuestion(url.split('?')[0]);
                    }).catch((error) => {
                        console.error('Error uploading file to S3:', error);
                        nextQuestion('');
                    });
                } else {
                    console.error('Failed to get signed URL:', res);
                    nextQuestion('');
                }

            });
        };

        mediaRecorder.start();
    };

    const handleRecording = () => {
        setDisable(false);
        if (start_state.current) {
            stopListening();
            start_state.current = false;
        } else {
            // startRecording();
            startListening();
            start_state.current = true;
        }
    }

    const silenceTimeoutRef = useRef(null);
    const [silenceTimer, setSilenceTimer] = useState(null); // State for countdown timer
    const SILENCE_DURATION = 5000; // 5 seconds for stopping recording
    const DISPLAY_DURATION = 5000;
    const lastSpeechTimeRef = useRef(Date.now()); // Track last speech time

    const startListening = () => {

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

        if (SpeechRecognition) {
            answerText.current = "";
            setDisplayAnswer("");

            let lastSpeechTime = Date.now();

            recognitionRef.current = new SpeechRecognition();
            recognitionRef.current.continuous = true;
            recognitionRef.current.interimResults = true;

            // const checkSilence = () => {
            //     if (Date.now() - lastSpeechTimeRef.current >= SILENCE_DURATION && start_state) {
            //         console.log('Silence detected for 10 seconds, stopping recording');
            //         handleRecording();
            //     } else {
            //         silenceTimeoutRef.current = setTimeout(checkSilence, 1000); // Check every second
            //     }
            // };

            const checkSilence = () => {
                const timeSinceLastSpeech = Date.now() - lastSpeechTimeRef.current;
                const remainingTime = Math.max(0, DISPLAY_DURATION - timeSinceLastSpeech);
                setSilenceTimer(Math.ceil(remainingTime / 1000)); // Update timer display in seconds

                if (timeSinceLastSpeech >= SILENCE_DURATION && start_state) {
                    console.log('Silence detected for 5 seconds, stopping recording');
                    handleRecording();
                } else {
                    silenceTimeoutRef.current = setTimeout(checkSilence, 100); // Check every 100ms for smoother timer
                }
            };

            recognitionRef.current.onresult = (event) => {
                const transcript = Array.from(event.results)
                    .map((result) => result[0])
                    .map((result) => result.transcript)
                    .join('');
                answerText.current = transcript;
                setDisplayAnswer(transcript);

                lastSpeechTimeRef.current = Date.now(); // Update time when speech is detected
                setSilenceTimer(null); // Hide timer when speech is detected
                if (silenceTimeoutRef.current) {
                    clearTimeout(silenceTimeoutRef.current); // Clear silence check
                    silenceTimeoutRef.current = setTimeout(checkSilence, 1000); // Restart silence check
                }

            };



            recognitionRef.current.onstart = () => {
                lastSpeechTimeRef.current = Date.now();
                setSilenceTimer(null);
                if (silenceTimeoutRef.current) {
                    clearTimeout(silenceTimeoutRef.current);
                }
                silenceTimeoutRef.current = setTimeout(checkSilence, 1000); // Start silence check

            };

            recognitionRef.current.start();
        } else {
            console.error('Speech recognitionRef.current is not available in this browser.');
        }

    };

    const stopListening = () => {
        if (start_state.current) {
            start_state.current = false;
            setLoading(true);
            setSilenceTimer(null); // Hide timer
            if (silenceTimeoutRef.current) {
                clearTimeout(silenceTimeoutRef.current);
            }
            if (recognitionRef.current) {
                recognitionRef.current.stop();
            }

            stopRecording();
        }
    };

    const speakQuestion = async (text) => {
        setDisable(true);
        if (avatarHeygen.current && text) {
            await avatarHeygen.current.speak({
                text: text,
                task_type: TaskType.REPEAT,
            });
            startRecording();
        }

    };

    const toggleMicrophone = () => {
        const audioTracks = mediaStreamRef.current?.getAudioTracks();
        if (audioTracks?.length > 0) {
            audioTracks[0].enabled = !audioTracks[0].enabled;
            setIsMicOn(audioTracks[0].enabled);
        }
    };

    const toggleCamera = () => {
        const videoTracks = mediaStreamRef.current?.getVideoTracks();
        if (videoTracks?.length > 0) {
            videoTracks[0].enabled = !videoTracks[0].enabled;
            setIsCameraOn(videoTracks[0].enabled);
        }
    };

    const pauseInterview = () => {
        if (recognitionRef.current) {
            if (isPaused) {
                recognitionRef.current.start();
            } else {
                recognitionRef.current.stop();
            }
            setIsPaused(!isPaused);
        }
    };

    const nextQuestion = (url) => {
        let payload = {
            "action": "submit_answer",
            "interview_id": interview_id,
            "answer": answerText.current,
            "answer_url": url || ""
        }

        dispatch(submitMockInterviewAPI(payload)).then((res) => {
            if (res?.status === 200) {
                if (res?.data?.status === 'active') {
                    setLoading(false);
                    if (currentQuestionCount.current < totalQuestions) {
                        currentQuestionCount.current = currentQuestionCount.current + 1;
                        answerText.current = 'Your speech will appear here as you answer...';
                        setDisplayAnswer('Your speech will appear here as you answer...')
                        setCurrentQuestion(res?.data?.message)
                        speakQuestion(res?.data?.message);
                    }

                } else {
                    aiFeedback.current = true;
                    dispatch(AiInterviewFeedback({ id: interviewInstanceID, interview_id: interview_id, "interview_type": "agent_resume_interview", "status": "done" })).then((res2) => {
                        setLoading(false);
                        if (res2?.data?.statusCode === 200) {
                            setReviewModal(true);
                        }
                    })
                }
            } else {
                setLoading(false);
                toast.error(res?.data?.error_message || "Error in submit answer api!");
            }

        })
    };

    const endSession = () => {
        aiFeedback.current = true;
        dispatch(AiInterviewFeedback({ id: interviewInstanceID, interview_id: interview_id, "interview_type": "agent_resume_interview", "status": "done" })).then((res2) => {
            setLoading(false);
            if (res2?.data?.statusCode === 200) {
                setReviewModal(true);
            }
        })
    };

    const goPastInterview = () => {
        localStorage.removeItem("flow")
        // if (flow === 'heygen') {
        //     childRef?.current?.endAvatarSession();
        // }
        navigate("/interview/past");
    }

    const handleStopTaking = (event) => {
        if (event.detail) {
            handleRecording();
            // setPlayQuestion(false);
            setDisable(false);
        }
    }


    return (
        <div className='mock-interview-screen'>
            {loader && <Loader />}
            {loading && <Loader />}
            {thanksModal && <ThankYouModalInterview modal={thanksModal} setModal={setThanksModal} goPastInterview={goPastInterview} />}
            {reviewModal && <ReviewModal modal={reviewModal} setModal={setReviewModal} goToNextActivity={() => {
                setThanksModal(true)
            }} />}

            <div className={"interviewScreen"}>
                <div className={"progressBar"}>
                    <div
                        className={"progressFill"}
                        style={{ width: `${(currentQuestionCount.current / totalQuestions) * 100}%` }}
                    ></div>
                </div>
                <div className={"interviewHeader"}>
                    <h2 className={"interviewTitle"}>Mock Interview Session</h2>
                    <div className={"questionCounter"}>
                        Question {currentQuestionCount.current} of {totalQuestions}
                    </div>
                </div>
                <div className={"videoSection"}>
                    <div className={"videoContainer"}>
                        <div className='videoFeed'>
                            <AvatarMain videoRef={aiVideoRef} ref={childRef} handleStopTaking={handleStopTaking} avatarHeygen={avatarHeygen} setLoader={setLoader} name={'Wayne'} />
                        </div>

                        <div className={"videoLabel"}>AI Interviewer</div>
                        <div className={"audioStatus"}></div>
                    </div>
                    <div className={"videoContainer"}>
                        <video
                            className={"videoFeed"}
                            ref={candidateVideoRef}
                            autoPlay
                            muted
                        ></video>
                        <div className={"videoLabel"}>You (Candidate)</div>
                        <div className={"audioStatus"}></div>
                    </div>
                </div>
                <div className={"transcriptSection"}>
                    <div className={"transcriptBox"}>
                        <div className={"transcriptHeader"}>
                            {/* <div className={"transcriptIcon"}>🤖</div> */}
                            <div className={"transcriptTitle"}>Question</div>
                        </div>
                        <div className={"transcriptContent"}>
                            {currentQuestion}
                        </div>
                    </div>
                    <div className={"transcriptBox"}>
                        <div className={"transcriptHeader"}>
                            <div className='w-100 d-flex justify-content-between'>
                                <div className='d-flex'>
                                    {/* <div className={"transcriptIcon"}>🎤</div> */}
                                    <div className={"transcriptTitle"}>Answer</div>
                                </div>
                                {silenceTimer !== null && (
                                    <div className="silence-timer my-auto d-flex gap-2">
                                        <div className='my-auto'>Answer submits in</div>
                                        <div className="circle-progress-timer">
                                            <Progress.Circle
                                                id="sidebar_progress_circle"
                                                percent={(Number(silenceTimer) * 20)}
                                                strokeColor="#1f6bd9"
                                                showInfo={false}
                                                strokeWidth={8}
                                            />
                                            <div className="rating-info">
                                                <h4 id="sidebar_complete_percentage">{silenceTimer}</h4>
                                            </div>
                                        </div>
                                        <div className='my-auto'>seconds</div>
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className={"transcriptContent"}>{danswerText}</div>
                    </div>
                </div>
                <canvas ref={canvasRef} style={{ display: 'none' }} />

                <div className={"controlsSection"}>
                    <button
                        className={`${"controlBtn"} ${isMicOn ? '' : "active"}`}
                        onClick={toggleMicrophone}
                        title="Toggle Microphone"
                    >
                        {isMicOn ? '🎤' : '🔇'}
                    </button>
                    <button
                        className={`${"controlBtn"} ${isCameraOn ? '' : "active"}`}
                        onClick={toggleCamera}
                        title="Toggle Camera"
                    >
                        {isCameraOn ? '📹' : '📷'}
                    </button>
                    {/* <button
                        className={`${"controlBtn"} ${isPaused ? "active" : ''}`}
                        onClick={pauseInterview}
                        title="Pause Interview"
                    >
                        {isPaused ? '▶️' : '⏸️'}
                    </button> */}
                </div>
                <div className='d-flex justify-content-center align-items-center'>

                    <div className='d-flex'>
                        {/* <button className={"nextBtn"} onClick={() => {
                            setLoading(true);
                            nextQuestion();
                        }}>
                            Next Question
                        </button> */}
                        <button className={"endBtn"} onClick={() => {
                            setLoading(true);
                            endSession();
                        }}>
                            End Interview
                        </button>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default MockInterviewScreen;