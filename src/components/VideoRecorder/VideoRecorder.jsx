import VideoRecorder from "react-video-recorder-18";
import { setDisabledNext } from "../../services/slices/testSlice";
import { useDispatch } from "react-redux";
import "./VideoRecorder.css";
import { readFileAsync } from "../../utils/utils";
import { useEffect, useRef, useState } from "react";
import { ButtonPrimary } from "../Buttons/Buttons";

export default function VideoRecorderComponent(props) {
  const dispatch = useDispatch();
  const text = useRef("");
  const [dummyText, setDummyText] = useState("");
  const [recording, setRecording] = useState(false);
  const [videoBlob, setVideoBlob] = useState(null);
  const [videoUrl, setVideoUrl] = useState(null);
  const mediaRecorderRef = useRef(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  let recognition = useRef(null);
  const handleBase64 = async (blob) => {
    const mp4File = new File([blob], `demo-${new Date()}.mp4`, { type: 'video/mp4' })
    const fileContent = await readFileAsync(mp4File);
    stopListening();
    props.handleVideo(fileContent);
    props.handleAudioEnd(text?.current || dummyText);
  };

  const startListening = () => {
    if (recognition.current) {
      recognition.current.start();
    }
  };

  const stopListening = () => {
    if (recognition.current) {
      recognition?.current?.stop();
    }
  };

  useEffect(() => {
    if (props.init === "next") {
      setDummyText("");
      setRecording(false);
      setVideoBlob(null);
      mediaRecorderRef.current = null;
      videoRef.current.srcObject = null;
      videoRef.current.src = null;
      streamRef.current = null;

      return () => {
        if (mediaRecorderRef.current) {
          mediaRecorderRef.current.stop();
        }
        if (streamRef.current) {
          streamRef.current.getTracks().forEach(track => track.stop());
        }
      };
    }
  }, [props.init])

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognition.current = new SpeechRecognition();
      recognition.current.continuous = true;
      recognition.current.interimResults = true;
      recognition.current.onresult = (event) => {
        const transcript = Array.from(event.results)
          .map((result) => result[0])
          .map((result) => result.transcript)
          .join('');
        text.current = transcript;
        setDummyText(transcript);
      };
    } else {
      console.error('Speech recognition.current is not available in this browser.');
    }
    return () => {
      if (recognition.current) {
        recognition.current.stop();
      }
    };
  }, []);


  useEffect(() => {
    if (props.response) {
      videoRef.current.src = props.response;
    }
  }, [props.response])

  const handleStart = async () => {
    startListening();
    const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
    streamRef.current = stream;
    videoRef.current.srcObject = stream;
    videoRef.current.play();

    mediaRecorderRef.current = new MediaRecorder(stream);
    const chunks = [];

    mediaRecorderRef.current.ondataavailable = (event) => {
      if (event.data.size > 0) {
        chunks.push(event.data);
      }
    };

    mediaRecorderRef.current.onstop = () => {
      const blob = new Blob(chunks, { type: 'video/webm' });
      setVideoBlob(blob);
      const videoURL = URL.createObjectURL(blob);
      setVideoUrl(videoURL);
      videoRef.current.srcObject = null;
      videoRef.current.src = videoURL;
      // videoRef.current.play();
      handleBase64(blob);
    };

    mediaRecorderRef.current.start();
    setRecording(true);
  };

  const handleStop = () => {
    mediaRecorderRef.current.stop();
    streamRef.current.getTracks().forEach(track => track.stop());
    setRecording(false);
  };

  return (
    <div className="d-flex flex-column position-relative">
      <div className="video-recorder-container d-flex justify-content-center" style={{ height: "500px" }}>
        <video ref={videoRef} muted controls style={{ height: "100%", width: "100%" }}></video>

        <div className='button-container'>
          {!recording && !videoBlob && (
            <ButtonPrimary onClick={handleStart} title='Start Recording' />
          )}
          {recording && (
            <ButtonPrimary onClick={handleStop} title='Stop Recording' />
          )}
          {!recording && videoBlob && (
            <>
              <ButtonPrimary onClick={handleStart} title='Re-record the answer' />
            </>
          )}
        </div>
        {/* <VideoRecorder
          id='video_recorder'
          showReplayControls
          replayVideoAutoplayAndLoopOff
          width="70%"
          onStartRecording={() => { startListening(); dispatch(setDisabledNext(true)) }}
          onRecordingComplete={(videoBlob) => {
            handleBase64(videoBlob);
          }}
        /> */}
      </div>
      {/* <div className="mt-2">
        <div className="other-feedback-textarea">
          <textarea style={{ height: "75px" }} disabled key="random1" name="displayName" className="other-feedback" defaultValue={dummyText} />
        </div>
      </div> */}
    </div>
  );
}
