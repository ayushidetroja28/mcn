import React, { useEffect, useRef, useState } from 'react';
import {
    HMSReactiveStore,
    selectIsLocalAudioEnabled,
    selectIsLocalVideoEnabled,
    selectPeers,
    selectIsConnectedToRoom,
    selectVideoTrackByID,
    selectIsSomeoneScreenSharing,
    selectPeerScreenSharing,
    selectScreenShareByPeerID,
    selectLocalPeer,
    selectHMSMessages,
} from '@100mslive/hms-video-store';
import './index.scss';
import { useNavigate, useParams } from 'react-router-dom';
import MeetingHeader from '../../../components/Header/MeetingHeader';
import { useSelector } from 'react-redux';
import { CHAT_BTN, CloseIcon, MUTE_BTN, PEOPLE_BTN, RECORD_BTN, RECORD_OFF_BTN, SEND_BTN, SHARE_BTN, UNMUTE_BTN, VIDEO_BTN, VIDEO_OFF_BTN } from '../../../assets';
import { FaCopy } from 'react-icons/fa';
import { Alert, Button, Card, CardBody, CardHeader, Spinner, UncontrolledTooltip } from 'reactstrap';
import { toast } from 'react-toastify';
import JoinRoomForm from './JoinRoomForm';
import { useDispatch } from 'react-redux';
import { getMeetingOperationAPI, getMeetingOperationIDAPI, putMeetingOperationAPI, putParticipantOperationAPI, startRecordingAPI, stopRecordingAPI } from '../../../services/slices/meetingOpSlice';
import moment from 'moment';

// Initialize HMS Store
const hmsManager = new HMSReactiveStore();
hmsManager.triggerOnSubscribe();
const hmsStore = hmsManager.getStore();
const hmsActions = hmsManager.getActions();

// PeerVideo component (modified to display email)
const PeerVideo = ({ peer }) => {
    const videoRef = useRef(null);
    // const email = peer?.metadata ? JSON.parse(peer.metadata)?.email : '';

    useEffect(() => {
        if (!peer.videoTrack || !videoRef.current) return;

        const unsubscribe = hmsStore.subscribe((track) => {
            if (!track || !videoRef.current) return;
            if (track.enabled) {
                hmsActions.attachVideo(track.id, videoRef.current);
            } else {
                hmsActions.detachVideo(track.id, videoRef.current);
            }
        }, selectVideoTrackByID(peer.videoTrack));

        return () => unsubscribe();
    }, [peer.videoTrack]);

    return (
        <div className="peer-tile  mb-2">
            <div className='position-relative'>
                <video
                    ref={videoRef}
                    className={`peer-video ${peer.isLocal ? 'local' : ''}`}
                    autoPlay
                    muted
                    playsInline
                />
                <div className="peer-name position-absolute bottom-0 pb-2 px-1"><p style={{ color: "#000000", fontSize: "12px", fontWeight: "600", backgroundColor: "#ffffff" }} className='px-1 rounded rounded-1 text-no-wrap my-auto'>{`${peer.name}`}</p></div>
                {/* {email && <div className="peer-email">{email}</div>} */}

            </div>
        </div>
    );
};

// PeerVideo component (modified to display email)
const SidePeerVideo = ({ peer }) => {
    const videoRef = useRef(null);

    useEffect(() => {
        if (!peer.videoTrack || !videoRef.current) return;

        const unsubscribe = hmsStore.subscribe((track) => {
            if (!track || !videoRef.current) return;
            if (track.enabled) {
                hmsActions.attachVideo(track.id, videoRef.current);
            } else {
                hmsActions.detachVideo(track.id, videoRef.current);
            }
        }, selectVideoTrackByID(peer.videoTrack));

        return () => unsubscribe();
    }, [peer.videoTrack]);

    return (
        <div className="peer-tile" style={{ width: "100%" }}>
            <div className='position-relative' style={{ height: "100%" }}>
                <video
                    ref={videoRef}
                    className={`side-peer-video ${peer.isLocal ? 'local' : ''}`}
                    autoPlay
                    muted
                    playsInline
                />
                <div className="peer-name position-absolute bottom-0 pb-2 px-1"><p style={{ color: "#000000", fontSize: "12px", fontWeight: "600", backgroundColor: "#ffffff" }} className='px-1 rounded rounded-1 text-no-wrap my-auto'>{`${peer.name}`}</p></div>
                {/* {email && <div className="peer-email">{email}</div>} */}

            </div>
        </div>
    );
};

// ScreenShareVideo component (unchanged)
const ScreenShareVideo = ({ peer }) => {
    const videoRef = useRef(null);

    useEffect(() => {
        if (!peer.id || !videoRef.current) return;

        const unsubscribe = hmsStore.subscribe((track) => {
            if (!track || !videoRef.current) return;
            if (track.enabled) {
                hmsActions.attachVideo(track.id, videoRef.current);
            } else {
                hmsActions.detachVideo(track.id, videoRef.current);
            }
        }, selectScreenShareByPeerID(peer.id));

        return () => unsubscribe();
    }, [peer.id]);

    return (
        <div className="screen-share-tile position-relative" style={{ height: `${window.innerHeight - 140}px` }}>
            <video
                ref={videoRef}
                className="screen-share-video"
                autoPlay
                muted
                playsInline
                style={{ height: `${window.innerHeight - 140}px` }}
            />
            <div className="screen-share-name position-absolute text-center top-0 p-2"><p style={{ color: "#000000", fontSize: "12px", fontWeight: "600", backgroundColor: "#ffffff" }} className='px-1 rounded rounded-1 text-no-wrap my-auto'>{`${peer.name}'s Screen`}</p></div>
        </div>
    );
};

// Waiting Room Component (unchanged)
const WaitingRoom = () => {
    return (
        <div className="waiting-room">
            <Card className="waiting-room-card my-5 mx-auto">
                <CardHeader className="bg-primary text-white text-center">
                    <h2 className="mb-0">Waiting Room</h2>
                </CardHeader>
                <CardBody className="text-center">
                    <Spinner color="primary" size="lg" className="mb-3" />
                    <Alert color="info" className="waiting-message">
                        <p>Please wait for the host to start the meeting.</p>
                    </Alert>
                </CardBody>
            </Card>
        </div>
    );
};

const JoinRoom = () => {
    const [roomCode, setRoomCode] = useState('');
    const [guestCode, setGuestCode] = useState('');
    const [roomID, setRoomID] = useState('');
    const [userName, setUserName] = useState('');
    const [email, setEmail] = useState(''); // New state for email
    const [emailDisable, setEmailDisable] = useState(true); // New state for email
    const [meeting_id, setMeetingID] = useState(''); // New state for email
    const [isConnected, setIsConnected] = useState(false);
    const [peers, setPeers] = useState([]);
    const [peerID, setPeerID] = useState("");
    const [isAudioEnabled, setIsAudioEnabled] = useState(true);
    const [isVideoEnabled, setIsVideoEnabled] = useState(true);
    const [isScreenSharing, setIsScreenSharing] = useState(false);
    const [isScreenRecording, setIsScreenRecording] = useState(false);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const chatContainerRef = useRef(null);
    const [isHost, setIsHost] = useState(false);
    const [hostPresent, setHostPresent] = useState(false);
    const [token, setToken] = useState("");
    const { candidateProfileData } = useSelector((state) => state.auth);
    const [isPopupOpen, setIsPopupOpen] = useState(true);
    const [isChatOpen, setIsChatOpen] = useState(false);
    const [isPeopleOpen, setIsPeopleOpen] = useState(false);
    const [newMessageNotification, setNewMessageNotification] = useState(false);
    const [lastSeenMessageId, setLastSeenMessageId] = useState(null); // Track last seen message ID
    const [meetingStatus, setMeetingStatus] = useState(null); // Track last seen message ID
    const messageIdsRef = useRef(new Set());
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading, getMeetingOperationIDData } = useSelector((state) => state.meetingOperation)
    // Determine if the conference UI should be shown
    const showConference = isConnected && (isHost || hostPresent);
    const { id } = useParams();
    const [isUserInitiatedLeave, setIsUserInitiatedLeave] = useState(false);


    console.log("--------getMeetingOperationIDData---------", getMeetingOperationIDData);

    // Subscribe to new message notifications using hmsStore.subscribe
    useEffect(() => {
        const handleNewMessageNotification = (messages) => {
            if (messages.length > 0) {
                const latestMessage = messages[messages.length - 1];
                // Check if the latest message is new and chat is closed
                if (!isChatOpen && !messageIdsRef.current.has(latestMessage.id)) {
                    setNewMessageNotification(true);
                    // Add the new message ID to seen IDs (for notification purposes)
                    messageIdsRef.current.add(latestMessage.id);
                    // Optional: Use toast for visual notification
                    toast.info(`New message from ${latestMessage.senderName || 'Unknown'}: ${latestMessage.message}`, {
                        position: "bottom-right",
                        autoClose: 3000,
                    });
                    // Optional: Play a sound for audible notification
                    // const audio = new Audio('/path/to/notification-sound.mp3'); // Replace with actual sound file path
                    // audio.play().catch((error) => console.error('Error playing sound:', error));
                }
            }
        };

        // Subscribe to message updates using hmsStore
        const unsubscribeMessages = hmsStore.subscribe(handleNewMessageNotification, selectHMSMessages);

        // Update last seen message ID and clear notification when chat is open
        if (isChatOpen && messages.length > 0) {
            const latestMessageId = messages[messages.length - 1].id;
            setLastSeenMessageId(latestMessageId);
            // Mark all current messages as seen
            messages.forEach((msg) => messageIdsRef.current.add(msg.id));
            setNewMessageNotification(false); // Clear notification when chat is open
        }

        return () => unsubscribeMessages();
    }, [isChatOpen, messages]);

    // Join the room (modified to include email in metaData)
    const joinRoom = async () => {
        if (!userName.trim() || !email.trim()) {
            alert('Please enter both a name and an email.');
            return;
        }
        try {
            const authToken = await hmsActions.getAuthTokenByRoomCode({ roomCode });
            setToken(authToken);
            await hmsActions.join({
                userName,
                authToken,
                metaData: JSON.stringify({ email }), // Store email in metaData
            });
        } catch (error) {
            console.error('Error joining room:', error);
            alert('Failed to join room. Please check the room code and try again.');
        }
    };


    // Leave the room (unchanged)
    const leaveRoom = async (userInitiated = false) => {
        try {
            if (userInitiated) {
                setIsUserInitiatedLeave(true); // Set flag for user-initiated leave
            }
            await hmsActions.setScreenShareEnabled(false);
            await hmsActions.leave();
            dispatch(putParticipantOperationAPI({
                "email": email,
                "meeting_id": meeting_id,
                "join_status": "left",
                "peer_id": peerID,
                "left_at": moment(new Date()).format('yyyy-MM-dd hh:mm:ss')
            })).then((res) => {
                if (isHost) {
                    dispatch(putMeetingOperationAPI({
                        "meeting_id": meeting_id,
                        "action": "ended"
                    })).then((res2) => {
                        navigate(localStorage.getItem("token") ? "/instructor/overview" : "/");
                    })
                } else {
                    // window.closed();
                }

            })


        } catch (error) {
            console.error('Error leaving room:', error);
        } finally {
            if (userInitiated) {
                setIsUserInitiatedLeave(false); // Reset flag after leaving
            }
        }
    };

    useEffect(() => {
        const handleHostPresence = () => {
            const currentPeers = hmsStore.getState(selectPeers);
            const hasHost = currentPeers.some((peer) => peer.roleName === 'host');
            setHostPresent(hasHost);

            // Only trigger leave if user is connected, not a host, no host is present,
            // the meeting was active, and leave was not user-initiated
            if (isConnected && !isHost && !hasHost && showConference && !isUserInitiatedLeave) {
                leaveRoom();
                toast.info('The host has ended the meeting.', {
                    position: 'bottom-right',
                    autoClose: 3000,
                });
            }
        };

        const unsubscribePeers = hmsStore.subscribe(handleHostPresence, selectPeers);
        return () => unsubscribePeers();
    }, [isConnected, isHost, showConference, isUserInitiatedLeave, leaveRoom]);



    // Cleanup on unmount or page unload (unchanged)
    useEffect(() => {
        window.addEventListener('beforeunload', leaveRoom);
        return () => {
            leaveRoom();
            window.removeEventListener('beforeunload', leaveRoom);
        };
    }, []);

    // Toggle screen sharing (unchanged)
    const toggleScreenShare = async () => {
        if (!isHost) {
            alert('Only the host can share their screen.');
            return;
        }
        try {
            const newScreenShareState = !isScreenSharing;
            await hmsActions.setScreenShareEnabled(newScreenShareState, {
                audioOnly: false, // Ensure audio is included
                captureAudio: true, // Enable system audio capture
            });
            setIsScreenSharing(newScreenShareState);
        } catch (error) {
            console.error('Error toggling screen share:', error);
            alert('Failed to toggle screen share. Please ensure screen sharing permissions are granted.');
        }
    };

    // Toggle screen recording (unchanged)
    const toggleScreenRecording = async () => {
        if (!isHost) {
            alert('Only the host can start or stop recording.');
            return;
        }
        if (isScreenRecording) {
            stopRecording();
        } else {
            startRecording();
        }
    };

    const startRecording = async () => {
        try {
            let payload = {
                "Authorization": `Bearer ${token}`,
                "resolution": {
                    width: 720,
                    height: 1280,
                },
                "recording_modes": ["track"],
                "room_id": roomID
            }
            dispatch(startRecordingAPI(payload)).then((res) => {
                console.log("--------res----", res);
                if (res?.data?.statusCode === 200) {
                    // console.log("Start Recording:", result);
                    setIsScreenRecording(true); // Update state to reflect recording started
                    toast.success("Recording started successfully!");

                }
            })

        } catch (error) {
            console.error("Error starting recording:", error);
            toast.error(`Failed to start recording: ${error.message}`);
        }
    };

    const stopRecording = async () => {
        try {
            let payload = {
                "Authorization": `Bearer ${token}`,
                "resolution": {
                    width: 720,
                    height: 1280,
                },
                "recording_modes": ["track"],
                "room_id": roomID
            }
            dispatch(stopRecordingAPI(payload)).then((res) => {
                console.log("--------res----", res);
                if (res?.data?.statusCode === 200) {
                    // console.log("Start Recording:", result);
                    setIsScreenRecording(false); // Update state to reflect recording started
                    toast.success("Recording stop successfully!");

                }
            })

        } catch (error) {
            console.error("Error starting recording:", error);
            toast.error(`Failed to start recording: ${error.message}`);
        }
    };

    // Handle peers, screen share, and host presence (unchanged)
    useEffect(() => {
        const handlePeersAndScreenShare = () => {
            const currentPeers = hmsStore.getState(selectPeers);
            setPeers(currentPeers);

            const localPeer = hmsStore.getState(selectLocalPeer);
            setPeerID(localPeer?.id)

            const screenSharingPeer = hmsStore.getState(selectPeerScreenSharing);
            setIsScreenSharing(localPeer && screenSharingPeer && localPeer.id === screenSharingPeer.id);

            setIsHost(localPeer && localPeer.roleName === 'host');
            const hasHost = currentPeers.some((peer) => peer.roleName === 'host');
            setHostPresent(hasHost);
        };

        const unsubscribePeers = hmsStore.subscribe(handlePeersAndScreenShare, selectPeers);
        const unsubscribeScreenShare = hmsStore.subscribe(
            handlePeersAndScreenShare,
            selectIsSomeoneScreenSharing
        );
        const unsubscribeLocalPeer = hmsStore.subscribe(handlePeersAndScreenShare, selectLocalPeer);
        return () => {
            unsubscribePeers();
            unsubscribeScreenShare();
            unsubscribeLocalPeer();
        };
    }, []);

    // Handle connection state (unchanged)
    useEffect(() => {
        const onConnection = (connected) => {
            setIsConnected(connected);
        };
        const unsubscribeConnection = hmsStore.subscribe(onConnection, selectIsConnectedToRoom);
        return () => unsubscribeConnection();
    }, []);

    // Subscribe to messages (modified to include email)
    useEffect(() => {
        const handleMessages = (messages) => {
            setMessages(messages);
            if (chatContainerRef.current) {
                chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
            }
        };
        const unsubscribeMessages = hmsStore.subscribe(handleMessages, selectHMSMessages);
        return () => unsubscribeMessages();
    }, []);

    // Send a message (unchanged)
    const sendMessage = async (e) => {
        // e.preventDefault();
        if (!newMessage.trim()) return;

        try {
            await hmsActions.sendBroadcastMessage(newMessage);
            setNewMessage('');
        } catch (error) {
            console.error('Error sending message:', error);
            alert('Failed to send message. Please try again.');
        }
    };

    // Toggle audio (unchanged)
    const toggleAudio = async () => {
        try {
            const audioEnabled = !hmsStore.getState(selectIsLocalAudioEnabled);
            await hmsActions.setLocalAudioEnabled(audioEnabled);
            setIsAudioEnabled(audioEnabled);
        } catch (error) {
            console.error('Error toggling audio:', error);
        }
    };

    // Toggle video (unchanged)
    const toggleVideo = async () => {
        try {
            const videoEnabled = !hmsStore.getState(selectIsLocalVideoEnabled);
            await hmsActions.setLocalVideoEnabled(videoEnabled);
            setIsVideoEnabled(videoEnabled);
        } catch (error) {
            console.error('Error toggling video:', error);
        }
    };

    // Get screen-sharing peers (unchanged)
    const screenSharingPeers = peers.filter((peer) =>
        hmsStore.getState(selectScreenShareByPeerID(peer.id))
    );


    useEffect(() => {
        if (id) {
            let data = JSON.parse(atob(id))
            if (data) {
                setMeetingID(data?.id);
                if (data?.email) {
                    setEmail(data?.email);
                    setEmailDisable(true);
                } else {
                    setEmailDisable(false);
                }
                setRoomCode(data?.code);
                dispatch(getMeetingOperationIDAPI({ params: `?meeting_id=${data?.id}` }));

            }
        }
    }, [id])

    useEffect(() => {
        if (meeting_id && isHost) {
            dispatch(putMeetingOperationAPI({
                "meeting_id": meeting_id,
                "action": "ongoing"
            }))
        }
    }, [meeting_id, isHost])

    useEffect(() => {
        if (meeting_id && peerID) {
            dispatch(putParticipantOperationAPI({
                "email": email,
                "meeting_id": meeting_id,
                "join_status": "joined",
                "peer_id": peerID,
                "joined_at": moment(new Date()).format('yyyy-MM-dd hh:mm:ss')
            }));
        }
    }, [meeting_id, peerID])

    useEffect(() => {
        if (getMeetingOperationIDData) {
            setGuestCode(getMeetingOperationIDData?.roles?.find(i => i?.role === "guest")?.code);
            setRoomID(getMeetingOperationIDData?.roles?.[0]?.room_id);
            setMeetingStatus(getMeetingOperationIDData?.status)
        }
    }, [getMeetingOperationIDData])


    useEffect(() => {
        if (candidateProfileData?.first_name) {
            setUserName(candidateProfileData?.first_name)
        }
    }, [candidateProfileData])



    const handleClosePopup = () => {
        setIsPopupOpen(false);
    };

    const handleChatToggle = () => {
        setIsPeopleOpen(false);
        const wasChatOpen = isChatOpen;
        setIsChatOpen(!isChatOpen);
        if (!wasChatOpen && messages.length > 0) {
            // Update last seen message ID when opening chat
            const latestMessageId = messages[messages.length - 1].id;
            setLastSeenMessageId(latestMessageId);
            // Mark all current messages as seen
            messages.forEach((msg) => messageIdsRef.current.add(msg.id));
            setNewMessageNotification(false); // Clear notification when chat is opened
        }
    };
    const handlePeopleToggle = () => {
        setIsChatOpen(false);
        setIsPeopleOpen(!isPeopleOpen);
    };


    return (
        <div>
            <MeetingHeader name={userName} isHost={isHost} />
            <div className='join-room-css' style={{ paddingTop: "50px" }}>

                <div className="app">


                    <div className='d-flex justify-content-center align-items-center'>

                        <JoinRoomForm
                            isConnected={isConnected}
                            userName={userName}
                            setUserName={setUserName}
                            roomCode={roomCode}
                            setRoomCode={setRoomCode}
                            email={email}
                            setEmail={setEmail}
                            emailDisable={emailDisable}
                            joinRoom={joinRoom}
                            meetingStatus={meetingStatus}
                        />

                    </div>

                    {!showConference && isConnected ? (
                        <WaitingRoom />
                    ) : (
                        <>
                            <div className={`meet-container ${isConnected ? '' : 'hide'}`}>
                                <div className={`video-area ${(isChatOpen && screenSharingPeers.length > 0) ? 'doubleshifted' : (isPeopleOpen && screenSharingPeers.length > 0) ? 'doubleshifted' : (isChatOpen || isPeopleOpen || screenSharingPeers.length > 0) ? 'shifted' : ''}`}>
                                    <div className="video-placeholder">
                                        <div className="ms-main-content">
                                            {screenSharingPeers.length > 0 ? (
                                                <div className="screen-share-layout" style={{ height: `${window.innerHeight - 140}px` }}>
                                                    <div id="screen-share-container" style={{ height: `${window.innerHeight - 140}px` }}>
                                                        {screenSharingPeers.map((peer) => (
                                                            <ScreenShareVideo key={`screen-${peer.id}`} peer={peer} />
                                                        ))}
                                                    </div>
                                                </div>
                                            ) : (
                                                <>
                                                    <div id="peers-container">
                                                        {peers
                                                            .filter((peer) => peer.videoTrack)
                                                            .map((peer) => (
                                                                <PeerVideo key={peer.id} peer={peer} />
                                                            ))}
                                                    </div>
                                                </>
                                            )}
                                        </div>
                                        {/* <div id="conference" >
                                        </div> */}
                                    </div>
                                    {isPopupOpen && <div className="meeting-popup">
                                        <div className='d-flex justify-content-between'>
                                            <span>Your meeting's ready</span>
                                            <img src={CloseIcon} height={24} onClick={() => handleClosePopup()} />
                                        </div>
                                        <p>Share this meeting link with others that you want in the meeting</p>
                                        <div className='p-2 d-flex gap-2 justify-content-between my-3 rounded rounded-1' style={{ background: "#f1f3f4" }}>
                                            <div style={{ fontSize: "13px", color: "#555", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{window.location.origin + `/instructor/room/${window.btoa(JSON.stringify({ id: meeting_id, code: guestCode, email: '' }))}`}</div>
                                            <div>
                                                <FaCopy size={24} color='#9e9e9e' className='cursor-pointer' onClick={() => navigator.clipboard.writeText(window.location.origin + `/instructor/room/${window.btoa(JSON.stringify({ id: meeting_id, code: guestCode, email: '' }))}`)} />
                                            </div>
                                        </div>
                                    </div>}


                                </div>
                                <div id="controls" className={`control-bar ${showConference ? '' : 'hide'}`}>
                                    <button id={'mic-btn'} className="mic-btn d-flex justify-content-center" onClick={toggleAudio}>
                                        <img src={isAudioEnabled ? MUTE_BTN : UNMUTE_BTN} height={22} />
                                    </button>
                                    <UncontrolledTooltip
                                        placement="top"
                                        target={'mic-btn'}
                                    >
                                        {isAudioEnabled ? "Turn off microphone" : "Turn off microphone"}
                                    </UncontrolledTooltip >
                                    <button id='cam-btn' className="cam-btn" onClick={toggleVideo}>
                                        <img src={isVideoEnabled ? VIDEO_BTN : VIDEO_OFF_BTN} height={22} />
                                    </button>
                                    <UncontrolledTooltip
                                        placement="top"
                                        target='cam-btn'
                                    >
                                        {isVideoEnabled ? "Turn off camera" : "Turn on camera"}
                                    </UncontrolledTooltip >
                                    {isHost && (
                                        <>
                                            <button className="screen-share-btn" id="screen-share-btn" onClick={toggleScreenShare}>
                                                <img src={SHARE_BTN} height={22} />
                                            </button>
                                            <UncontrolledTooltip
                                                placement="top"
                                                target='screen-share-btn'
                                            >
                                                {isScreenSharing ? "Stop sharing" : "Share screen"}
                                            </UncontrolledTooltip >
                                            <button id='recording-btn' className="screen-share-btn" onClick={toggleScreenRecording}>
                                                <img src={isScreenRecording ? RECORD_OFF_BTN : RECORD_BTN} height={22} />
                                            </button>
                                            <UncontrolledTooltip
                                                placement="top"
                                                target='recording-btn'
                                            >
                                                {isScreenRecording ? "Turn off recording" : "Turn on recording"}
                                            </UncontrolledTooltip >
                                        </>
                                    )}
                                    <button id='chat-btn' className="chat-btn position-relative" onClick={handleChatToggle}>
                                        <img src={CHAT_BTN} height={22} />
                                        {newMessageNotification && (
                                            <span className="notification-dot" style={{
                                                position: 'absolute',
                                                top: '-4px',
                                                right: '-4px',
                                                width: '10px',
                                                height: '10px',
                                                backgroundColor: 'red',
                                                borderRadius: '50%',
                                            }}></span>
                                        )}
                                    </button>
                                    <UncontrolledTooltip
                                        placement="top"
                                        target='chat-btn'
                                    >
                                        {'Chat with everyone'}
                                    </UncontrolledTooltip >
                                    <button id='people-btn' className="chat-btn" onClick={handlePeopleToggle}>
                                        <img src={PEOPLE_BTN} height={22} />
                                    </button>
                                    <UncontrolledTooltip
                                        placement="top"
                                        target='people-btn'
                                    >
                                        {'Participants'}
                                    </UncontrolledTooltip >
                                    <button className="leave-btn" onClick={() => leaveRoom(true)}>Leave</button>
                                </div>

                                {screenSharingPeers.length > 0 && (
                                    <div className="peers-window" style={{ right: (isChatOpen || isPeopleOpen) ? "310px" : "0px" }}>
                                        <div id="side-peers-container">
                                            {peers
                                                .filter((peer) => peer.videoTrack)
                                                .map((peer) => (
                                                    <SidePeerVideo key={peer.id} peer={peer} />
                                                ))}
                                        </div>
                                    </div>
                                )}
                                {isChatOpen && (
                                    <div className="chat-window">

                                        <div className='d-flex justify-content-between gap-3 px-4 py-3 border-bottom' >
                                            <div className="">Chat Window</div>
                                            <img src={CloseIcon} height={20} onClick={() => handleChatToggle()} />
                                        </div>
                                        <div className="chat-content">
                                            <div className='chat-message' ref={chatContainerRef}>
                                                {messages.map((msg, index) => {
                                                    const senderPeer = peers.find((peer) => peer.name === msg.senderName);
                                                    const senderEmail = senderPeer?.metadata
                                                        ? JSON.parse(senderPeer.metadata)?.email
                                                        : '';
                                                    return (
                                                        <div className='py-1' key={index} >
                                                            <div className='d-flex gap-2'>
                                                                <div className='name'>
                                                                    {msg.senderName || 'Unknown'}
                                                                </div>
                                                                <div className='time'>
                                                                    {new Date(msg.time).toLocaleTimeString()}
                                                                    {/* {senderEmail && <span> ({senderEmail})</span>} */}
                                                                </div>
                                                            </div>
                                                            <div className='msg'>
                                                                {msg.message}
                                                            </div>
                                                        </div>

                                                    );
                                                })}

                                            </div>

                                            <div className='chat-bottom w-100 border-top'>
                                                <div className="d-flex align-items-center bg-white  w-100">
                                                    <div className='border border-1 rounded rounded-5 d-flex justify-content-between py-2 px-3 w-100'>
                                                        <input
                                                            className=""
                                                            placeholder={`💬 Send a message`}
                                                            value={newMessage}
                                                            onChange={(e) => setNewMessage(e.target.value)}
                                                            disabled={!isConnected}
                                                            onKeyDown={(e) => {
                                                                if (e?.key === 'Enter' && !e?.shiftKey) {
                                                                    e.preventDefault();
                                                                    sendMessage();
                                                                }
                                                            }}
                                                        />
                                                        <div className='my-auto'>
                                                            <img src={SEND_BTN} height={16} className='cursor-pointer' onClick={sendMessage} />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                    </div>
                                )}
                                {isPeopleOpen && (
                                    <div className="chat-window">

                                        <div className='d-flex justify-content-between gap-3 px-4 py-3 border-bottom' >
                                            <div className="">People</div>
                                            <img src={CloseIcon} height={20} onClick={() => handleChatToggle()} />
                                        </div>
                                        <div className="chat-content">
                                            <div className='chat-message' >
                                                {peers
                                                    .filter((peer) => peer.videoTrack)
                                                    .map((peer) => (
                                                        <div className='py-1' key={peer.id} >
                                                            <div className='d-flex gap-2'>
                                                                <div className='name'>
                                                                    {peer.name || 'Unknown'}
                                                                </div>
                                                                <div className='time'>
                                                                    {/* {new Date(msg.time).toLocaleTimeString()} */}
                                                                </div>
                                                            </div>
                                                            <div className='msg'>
                                                                {peer?.metadata ? JSON.parse(peer.metadata)?.email : ''}
                                                            </div>
                                                        </div>
                                                    ))}


                                            </div>

                                        </div>

                                    </div>
                                )}
                            </div>

                        </>
                    )}

                </div>
            </div>
        </div>
    );
};

export default JoinRoom;