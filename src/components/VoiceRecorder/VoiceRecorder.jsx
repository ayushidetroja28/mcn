import { useEffect, useRef } from "react";
import { useState } from "react";
import { useAudioRecorder } from "react-audio-voice-recorder";
import { ButtonPrimary, ButtonPrimaryOutlined } from "../Buttons/Buttons";
import check from "../../assets/images/survey/shape@3x.png";
import "./VoiceRecorder.css";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { setDisabledNext } from "../../services/slices/testSlice";
import { useTimer } from "use-timer";
import { readFileAsync } from "../../utils/utils";

export default function VoiceRecorder(props) {
  const { startRecording, stopRecording, recordingBlob } = useAudioRecorder();
  const [baseAudio, setBaseAudio] = useState(null);
  const [start_state, setStart] = useState(false);
  const dispatch = useDispatch();

  // useEffect(() => {
  //   if (props.response) {
  //     setBaseAudio(props.response);
  //   }
  // }, [props.response])

  const { time, start, pause, reset, status } = useTimer({
    initialTime: 0,
    timerType: "INCREMENTAL",
    onTimeUpdate: (time) => {
      if (time === 120) {
        stopRecording();
        setStart(false);
        pause();
        reset();
      }
    },
  });
  const text = useRef("");
  const [dummyText, setDummyText] = useState("");
  let recognition = useRef(null);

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
    if (!recordingBlob) return;

    const blobToBase64 = (blob) => {
      const mp4File = new File([blob], `demo-${new Date()}.mp3`, { type: 'audio/mp3' })
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (event) => {
          resolve(event.target.result);
        };
        reader.onerror = (error) => {
          reject(error);
        };

        reader.readAsArrayBuffer(mp4File);
      });
    };

    const blobToBase641 = (blob) => {
      const reader = new FileReader();
      reader.readAsDataURL(blob);
      return new Promise((resolve) => {
        reader.onloadend = () => {
          resolve(reader.result);
        };
      });
    };

    blobToBase64(recordingBlob).then((data) => {

      props.handleVoice(data);
      props.handleAudioEnd(dummyText || text.current);
    });

    blobToBase641(recordingBlob).then((data) => {
      setBaseAudio(data);
    });
  }, [recordingBlob]);

  const handleRecording = () => {
    if (start_state) {
      stopListening();
      stopRecording();
      setStart(false);
      pause();
      reset();
    } else {
      startRecording();
      startListening();
      start();
      setStart(true);
      dispatch(setDisabledNext(true));
    }
  };

  return (
    <div className="d-flex flex-column">
      <div className="voice-recorder-container">
        {!recordingBlob && (
          <div className="voice-recorder-sub-wrapper">
            <ButtonPrimary
              id={start_state ? "btn_stop_recording" : "btn_start_recording"}
              backgroundColor="blue-blue"
              title={start_state ? "Stop recording" : "start recording"}
              onClick={handleRecording}
            />
            {start_state ? (
              <div id='voice_is_recorder' className="voice-recorder-recording-text text-1b">
                Voice is being recorded
              </div>
            ) : (
              ""
            )}
          </div>
        )}
        {baseAudio && (
          <div className="voice-recorder-audio-player">
            <audio controls src={baseAudio}></audio>
            <div
              className={`voice-recorder-text-container ${!start_state ? "" : "hide-container"
                }`}
            >
              <h1 className="text-1b voice-recorder-text" id='recording_saved'>Recording saved</h1>
              <img
                id='check_img'
                className="voice-recorder-text-check-image"
                src={check}
                alt="check"
              />
            </div>
          </div>
        )}
        <div className="voice-recorder-record-again-button-container">
          {recordingBlob && (
            <div className="voice-recorder-sub-wrapper">
              <ButtonPrimaryOutlined
                id={start_state ? "btn_stop_recording" : "btn_record_again"}
                backgroundColor="blue-blue"
                title={start_state ? "stop recording" : "record again"}
                onClick={handleRecording}
              />
              {start_state ? (
                <div id='voice_is_recorded' className="voice-recorder-recording-text text-1b">
                  Voice is being recorded
                </div>
              ) : (
                ""
              )}
            </div>
          )}
        </div>
      </div>
      {/* <div className="mt-2">
        <div className="other-feedback-textarea">
          <textarea style={{ height: "75px" }} disabled key="random1" name="displayName" className="other-feedback" defaultValue={dummyText} />
        </div>
      </div> */}
    </div>
  );
}
