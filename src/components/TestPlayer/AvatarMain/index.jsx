import React, { useState, useEffect, useRef, forwardRef, useImperativeHandle } from 'react';
import StreamingAvatar, { AvatarQuality, StreamingEvents, TaskType } from "@heygen/streaming-avatar";
import { HEYGEN_AVATAR_1, HEYGEN_AVATAR_2, HEYGEN_AVATAR_3, HEYGEN_AVATAR_4, HEYGEN_AVATAR_5, STATIC_AVATAR, Upload } from '../../../assets';
import "./index.scss";
import { Button } from 'reactstrap';
import { HEYGEN_X_API_KEY } from '../../../utils/utils';

const API_CONFIG = {
    serverUrl: 'https://api.heygen.com',
    apiKey: HEYGEN_X_API_KEY, // Replace with your actual API key
};
const AvatarMain = forwardRef((props, ref) => {
    const { handleStopTaking, avatarHeygen, setLoader, name, style } = props;
    const [sessionActive, setSessionActive] = useState(false);
    const [textInput, setTextInput] = useState('');
    const [error, setError] = useState('');
    const sessionCount = useRef(0);
    const reInit = useRef(true);
    const [avatarIdle, setAvatarIdle] = useState(true);
    const videoRef = useRef(null);

    useImperativeHandle(ref, () => ({

        initializeAvatarSession() {
            startSession();
        },
        endAvatarSession() {
            reInit.current = false;
            endSession();
        }

    }));


    // Fetch access token securely
    const fetchAccessToken = async () => {
        try {
            const response = await fetch(`${API_CONFIG.serverUrl}/v1/streaming.create_token`, {
                method: 'POST',
                headers: { 'x-api-key': API_CONFIG.apiKey },
            });
            const { data } = await response.json();
            if (!data.token) throw new Error('Failed to fetch access token');
            return data.token;
        } catch (err) {
            setError('Error fetching access token: ' + err.message);
            return null;
        }
    };

    // Start avatar session
    const startSession = async () => {
        setError('');
        sessionCount.current === 0 && setLoader(true);
        sessionCount.current = sessionCount.current + 1;
        try {
            const token = await fetchAccessToken();
            if (!token) return;

            avatarHeygen.current = new StreamingAvatar({ token });

            // Event listeners
            avatarHeygen.current.on(StreamingEvents.STREAM_READY, (event) => {
                if (videoRef.current && event.detail) {
                    videoRef.current.srcObject = event.detail;
                    videoRef.current.onloadedmetadata = () => {
                        videoRef.current.play().catch(error => {
                            console.error('Video playback error:---------', error);
                        });
                    };
                    videoRef.current.oncanplay = () => {
                        console.log('Can start playing-------');
                        videoRef.current.play();
                    };
                    videoRef.current.onloadedmetadata = () => {
                        videoRef.current.play().catch(console.error); // Play the video once metadata is loaded
                    };
                    // videoRef.current.play().catch((e) => setError('Video play error: ' + e.message));
                }
                if (props?.videoRef.current && event.detail) {
                    props.videoRef.current.srcObject = event.detail;
                    props.videoRef.current.onloadedmetadata = () => {
                        props?.videoRef.current.play().catch(error => {
                            console.error('Video playback error:---------', error);
                        });
                    };
                    props.videoRef.current.oncanplay = () => {
                        console.log('Can start playing-------');
                        props?.videoRef.current.play();
                    };
                    props.videoRef.current.onloadedmetadata = () => {
                        props?.videoRef.current.play().catch(console.error); // Play the video once metadata is loaded
                    };
                    // props?.videoRef.current.play().catch((e) => setError('Video play error: ' + e.message));
                }
            });

            avatarHeygen.current.on(StreamingEvents.STREAM_DISCONNECTED, () => {
                console.log("---------------disconnect-----", reInit);
                if (reInit.current) {
                    startSession();
                    setSessionActive(false);
                    setAvatarIdle(true);
                }
            });

            avatarHeygen.current.on(StreamingEvents.AVATAR_STOP_TALKING, handleStopTaking);


            avatarHeygen.current.on(StreamingEvents.TASK_ENDED, () => {
                // endSession();
                // setAvatarIdle(true);
            });
            avatarHeygen.current.on(StreamingEvents.AVATAR_STOP_TALKING, () => {
                // endSession();
                // setAvatarIdle(true);
            });

            // Initialize session with a public avatar
            const sessionData = await avatarHeygen.current.createStartAvatar({
                quality: AvatarQuality.High,
                avatarName: name === "Wayne" ? "Wayne_20240711" : name === "Silas" ? "SilasHR_public" : name === "Anastasia" ? "Anastasia_Chair_Sitting_public" : name === "June" ? "June_HR_public" : name === "Judy" ? "Judy_Teacher_Sitting_public" : 'Judy_Teacher_Sitting_public',//josh_lite3_20230714,//Wayne_20240711,//SilasHR_public,//Anastasia_Chair_Sitting_public,//June_HR_public,//Judy_Teacher_Sitting_public
                backgroundImage: "https://s3mcnfiles.s3.amazonaws.com/1365/candidate-profile/awards/0806b609d4fe4f5fbd6386c180270e95-white_board.png",
                background: "#ffffff",
            });

            setSessionActive(true);
            setAvatarIdle(false);
        } catch (err) {
            setError('Error starting session: ' + err.message);
        } finally {
            setLoader(false);
        }
    };

    // End avatar session
    const endSession = async () => {
        reInit.current = false;
        setLoader(true);
        setError('');
        try {
            if (avatarHeygen.current) {
                await avatarHeygen.current.stopAvatar({
                    stopSessionRequest: { sessionId: avatarHeygen.current.sessionId },
                });
                avatarHeygen.current = null;
                if (videoRef.current) videoRef.current.srcObject = null;
                if (props?.videoRef.current) props.videoRef.current.srcObject = null;
                setSessionActive(false);
            }
        } catch (err) {
            setError('Error ending session: ' + err.message);
        } finally {
            setLoader(false);
        }
    };

    // Send text for avatar to speak
    const sendText = async (text) => {
        // if (!textInput.trim()) {
        //     setError('Please enter text to speak');
        //     return;
        // }
        setError('');
        try {
            // if (!sessionActive) {
            //     await startSession(); // start if not already
            // }
            setAvatarIdle(false);
            if (avatarHeygen.current) {
                await avatarHeygen.current.speak({
                    text: text,
                    sessionId: avatarHeygen.current.sessionId,
                    task_type: TaskType.REPEAT,
                });
                setTextInput('');
            }
        } catch (err) {
            setError('Error sending text: ' + err.message);
        }
    };

    // Clean up on component unmount
    useEffect(() => {
        return () => {
            if (avatarHeygen.current) {
                reInit.current = false;
                endSession();
            }
        };
    }, []);

    return (
        <div className={`user-streaming-avatar position-relative ${style ? style : ''}`}>
            <img src={name === "Wayne" ? HEYGEN_AVATAR_1 : name === "Silas" ? HEYGEN_AVATAR_2 : name === "Anastasia" ? HEYGEN_AVATAR_3 : name === "June" ? HEYGEN_AVATAR_4 : name === "Judy" ? HEYGEN_AVATAR_5 : HEYGEN_AVATAR_5} className="" />
            <video
                ref={props?.videoRef || videoRef}
                // src="https://s3mcnfiles.s3.ap-south-1.amazonaws.com/null/temporary/ML-Q1.mp4"
                autoPlay
                playsInline
                className="position-absolute"
                muted={false}
                style={{ top: "0px", left: "0px", height: `${!avatarIdle ? '100%' : '0px'}`, maxWidth: `${!avatarIdle ? '100%' : '0px'}` }}
            />

        </div>

    )
})

export default AvatarMain