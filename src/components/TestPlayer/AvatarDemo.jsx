import React, { useState, useEffect, useRef } from "react";
import StreamingAvatar, { AvatarQuality, StreamingEvents, TaskType } from "@heygen/streaming-avatar";
import { HEYGEN_X_API_KEY } from "../../utils/utils";

const AvatarDemo = () => {
  const [avatar, setAvatar] = useState(null); // State for avatar instance
  const [sessionData, setSessionData] = useState(null); // State for session data
  const [isSessionStarted, setIsSessionStarted] = useState(false); // State to track session status
  const videoElement = useRef(null); // Ref for video element
  const userInput = useRef(null); // Ref for user input element
  const [text, setText] = useState("Explain the significance of the adjusted R-squared value in multiple linear regression analysis.")
  useEffect(() => {
    initializeAvatarSession();
  }, [])
  // Helper function to fetch access token
  const fetchAccessToken = async () => {
    const apiKey = HEYGEN_X_API_KEY; // Use REACT_APP_ prefix for environment variables in React
    const response = await fetch("https://api.heygen.com/v1/streaming.create_token", {
      method: "POST",
      headers: { "x-api-key": apiKey || "" },
    });
    const { data } = await response.json();
    return data.token;
  };

  useEffect(() => {
    if (userInput.current) {
      userInput.current.value = 'Explain the significance of the adjusted R-squared value in multiple linear regression analysis.';
    }
  }, [])

  // Initialize streaming avatar session
  const initializeAvatarSession = async () => {
    try {
      const token = await fetchAccessToken();
      const avatarInstance = new StreamingAvatar({ token });

      const session = await avatarInstance.createStartAvatar({
        quality: AvatarQuality.Low,
        avatarName: "josh_lite3_20230714",//hoody boy
        // avatarName: "336b72634e644335ad40bd56462fc780",//hoody boy
        backgroundImage: "https://s3mcnfiles.s3.amazonaws.com/1365/candidate-profile/awards/0806b609d4fe4f5fbd6386c180270e95-white_board.png",
        background: "#ffffff",
      });

      setAvatar(avatarInstance); // Set avatar instance in state
      setSessionData(session); // Set session data in state
      setIsSessionStarted(true); // Mark session as started

      // Attach event listeners to the avatar instance
      avatarInstance.on(StreamingEvents.STREAM_READY, handleStreamReady);
      avatarInstance.on(StreamingEvents.STREAM_DISCONNECTED, handleStreamDisconnected);
      avatarInstance.on(StreamingEvents.AVATAR_START_TALKING, handleStartTaking);
      avatarInstance.on(StreamingEvents.AVATAR_STOP_TALKING, handleStopTaking);

    } catch (error) {
      console.log("---error-----", error.message);

    }
  };

  const handleStartTaking = (event) => {
    if (event.detail) {
      console.log("---start-----", event);

    }
  }
  const handleStopTaking = (event) => {
    if (event.detail) {
      console.log("---stop-----", event);
    }
  }

  // Handle when avatar stream is ready
  const handleStreamReady = (event) => {
    console.log("---ready-----", event);

    if (event.detail && videoElement.current) {
      videoElement.current.srcObject = event.detail; // Set the video source to the avatar stream
      videoElement.current.onloadedmetadata = () => {
        videoElement.current.play().catch(console.error); // Play the video once metadata is loaded
      };
    } else {
      console.error("Stream is not available");
    }
  };

  // Handle stream disconnection
  const handleStreamDisconnected = () => {
    console.log("Stream disconnected");
    if (videoElement.current) {
      videoElement.current.srcObject = null; // Clear the video source
    }
    setIsSessionStarted(false); // Mark session as ended
    initializeAvatarSession();
  };

  // End the avatar session
  const terminateAvatarSession = async () => {
    if (!avatar || !sessionData) return;

    await avatar.stopAvatar(); // Stop the avatar session
    if (videoElement.current) {
      videoElement.current.srcObject = null; // Clear video source
    }
    setAvatar(null); // Reset avatar instance in state
    setIsSessionStarted(false); // Mark session as ended
  };

  // Handle speaking event
  const handleSpeak = async () => {
    setText(userInput.current.value);
    if (avatar && userInput.current.value) {
      await avatar.speak({
        text: userInput.current.value,
        // text: "Explain the significance of the adjusted R-squared value in multiple linear regression analysis.",
        task_type: TaskType.REPEAT,
      });
      userInput.current.value = ""; // Clear input after speaking
    }
  };

  // Clean up avatar session on component unmount
  useEffect(() => {
    return () => {
      terminateAvatarSession(); // Terminate session on unmount
    };
  }, []);

  return (
    <div className="container" style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <h1>Interactive Avatar Demo</h1>
      <div className="bg-white border border-1 rounded rounded-1" >
        <div className="logo cursor-pointer" >
          <span className="text-primary heading" id="header_mycareernext">
            my<span className="text-warning">CareerNext</span>
          </span>
        </div>
        <div className="d-flex justify-content-around gap-3 mt-3 p-5 w-100">
          <div className="d-flex flex-column my-auto w-75">
            <h1 className="header-1">
              {text || ''}
            </h1>
          </div>
          <div className="w-25" style={{ width: "280px", height: "280px" }}>

            {/* Video element */}
            <video
              ref={videoElement}
              id="avatarVideo"
              autoPlay
              playsInline
              style={{
                width: "100%",
                height: "100%",
                borderRadius: "10px",
                backgroundColor: '#ffffff',
                objectFit: "cover",
              }}
            ></video>
          </div>
        </div>

      </div>


      {/* Controls Section */}
      <section className="mt-3">
        <section className="gap-3" role="group">
          <button onClick={handleSpeak} disabled={!isSessionStarted}>
            Start
          </button>
          <button onClick={terminateAvatarSession} disabled={!isSessionStarted}>
            End
          </button>
        </section>

        <section role="group" className="mt-3">
          <input
            style={{ width: "300px" }}
            type="text"
            ref={userInput}
            id="userInput"
            placeholder="Type something to talk to the avatar..."
            aria-label="User input"
          />
          {/* <button onClick={handleSpeak} role="button">
            Speak
          </button> */}
        </section>
      </section>
    </div>
  );
};

export default AvatarDemo;