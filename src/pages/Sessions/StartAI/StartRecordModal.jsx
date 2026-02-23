import axios from "axios";
import React, { useEffect, useRef, useState } from "react";
import Countdown from "react-countdown";
import Lottie from "react-lottie";
import { useDispatch } from "react-redux";
import { Modal, ModalBody } from "reactstrap";
import animationData from "../../../assets/lotties/animation-2.json";
import ButtonComponent from "../../../components/Button/Button";
import {
  getSignedURLApi
} from "../../../services/slices/profileSlice";
import {
  AiInterviewFeedback,
  doneInterviewSessionAPI,
} from "../../../services/slices/sessionSlice";
import { readFileAsync } from "../../../utils/utils";

const StartRecordModal = ({
  modal,
  setModal,
  onClickSubmit,
  videoURL,
  setVideoUrl,
  index,
  id,
}) => {
  const [count, setCount] = useState(5);
  const videoRef = useRef(null);
  const dispatch = useDispatch();
  const [timerKey, setTimerKey] = useState(1);
  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: animationData,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };

  const [isLast, setIsLast] = useState(
    "Your next question will start shortly."
  );
  const [submitDone, setSubmitDone] = useState(false);
  const [timer1, setTimer1] = useState(false);
  const text = useRef("");
  const interval = useRef(null);
  // const [dummyText, setDummyText] = useState("");

  let recordedChunks = [];
  const mediaRecorderRef = useRef(null);
  let recognition = useRef(null);

  useEffect(() => {
    let a = 5;
    startRecord();
    interval.current = setInterval(() => {
      a = a - 1;
      setCount(a);
      if (a === 0) {
        clearInterval(interval.current);
        startRecording();
        startListening();
      }
    }, 1000);

    return () => {
      if (a === 0) {
        clearInterval(interval.current);
      }
    };
  }, []);

  const startSecondTimer = () => {
    setTimerKey((prevKey) => prevKey + 1);
    setTimer1(true);
  };

  const submitAnswer = (url) => {
    let a = [...videoURL];
    stopListening();
    a[index].answer = url;
    a[index].answer_text = text.current;
    console.log("--text.current--", text.current);
    setVideoUrl(a);
    dispatch(
      doneInterviewSessionAPI({
        path: "/interview-requests",
        data: {
          id: Number(id),
          status: index === videoURL?.length - 1 ? "done" : "ongoing",
          interviewer_id: 411,
          question_answers: a,
        },
      })
    ).then((response) => {
      if (index === videoURL?.length - 1) {
        dispatch(AiInterviewFeedback({ id: id }));
      }
      if (response?.data?.statusCode === 200) {
        onClickSubmit();
      }
    });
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
        // setDummyText(transcript);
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

  const startListening = () => {
    if (recognition.current) {
      // setStart(true);
      recognition.current.start();
    }
  };

  const stopListening = () => {
    if (recognition.current) {
      // setStart(false);
      recognition?.current?.stop();
    }
  };

  const startRecording = () => {
    recordedChunks = [];
    const mediaRecorder = new MediaRecorder(videoRef.current.srcObject);

    mediaRecorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        recordedChunks.push(event.data);
      }
    };

    mediaRecorderRef.current = mediaRecorder;

    mediaRecorder.onstop = async () => {
      const recordedBlob = new Blob(recordedChunks, { type: "video/webm" });
      const mp4File = new File([recordedBlob], `demo.mp4`, {
        type: "video/mp4",
      });
      const fileContent = await readFileAsync(mp4File);
      dispatch(
        getSignedURLApi({
          filename: mp4File?.name || "ML-Q22.mp4",
          tag: "projects",
        })
      ).then((res) => {
        let url = res?.data?.response?.generated_url;
        if (res?.data?.statusCode === 200) {
          axios
            .put(url, fileContent, {
              headers: {
                "Content-Type": "application/octet-stream",
              },
            })
            .then(() => {
              submitAnswer(url.split("?")[0]);
              console.log(`File uploaded successfully to S3:`);
            })
            .catch((error) => {
              submitAnswer("");
              console.error("Error uploading file to S3:", error);
            });
        }
      });
    };

    mediaRecorder.start();
  };

  const submit = () => {
    setSubmitDone(true);
    if (index === videoURL?.length - 1) {
      setIsLast("Interview completed.");
    }
    mediaRecorderRef?.current?.stop();
  };

  const startRecord = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: true,
      });
      if (videoRef.current && stream) {
        videoRef.current.srcObject = stream;
      }
    } catch (error) {
      console.error("Error accessing media devices:", error);
    }
  };

  const onClickStartRecord = () => {
    clearInterval(interval.current);
    setCount(0);
    startRecording();
    startListening();
  }

  return (
    <Modal
      isOpen={modal}
      // toggle={() => {
      //     setModal(!modal);
      // }}
      backdrop={true}
      className="modal-dialog-centered modal-md start-record-modal"
    >
      <ModalBody className="pb-3 px-sm-3 start-record-modal give-feedback">
        <div className="d-flex justify-content-between">
          <div className="modal-name my-3 text-start">Recorder</div>

          <div className="my-auto">
            {!timer1 ? (
              <>
                {/* <Countdown key={timerKey} date={Date.now() + 15000} onComplete={() => startSecondTimer()}> */}
                <Countdown
                  key={timerKey}
                  date={
                    Date.now() +
                    (videoURL[index].time_limit
                      ? videoURL[index].time_limit * 60000
                      : 60000)
                  }
                  onComplete={() => startSecondTimer()}
                >
                  <span className="mb-0 my-auto text-success">
                    We are giving you 2 more minutes to complete your answer.
                  </span>
                </Countdown>
              </>
            ) : (
              <>
                <Countdown
                  key={timerKey + 1}
                  autoStart={true}
                  date={Date.now() + 120000}
                  onComplete={() => submit()}
                >
                  <span className="mb-0 my-auto text-danger">Time up!</span>
                </Countdown>
              </>
            )}
          </div>
        </div>
        <div className="text-start modal-description">
          {submitDone
            ? isLast
            : count === 0
              ? "Your answer is being recorded. Click 'Submit' once your answer is completed."
              : !submitDone && count !== 0
                ? "Start answering to the question once the countdown ends."
                : ""}
        </div>
        <div className="text-start modal-description">
          {submitDone && (
            <div className="count-div">
              <Lottie options={defaultOptions} height={350} width={350} />
            </div>
          )}
          <div hidden={count !== 0 || submitDone} className="count-div">
            <video ref={videoRef} autoPlay muted className="w-100" />

          </div>
          {/* <div hidden={count !== 0 || submitDone} className="mt-1">
            <div className="other-feedback-textarea">
              <textarea style={{ height: "75px" }} disabled key="random1" name="displayName" className="other-feedback" defaultValue={dummyText} />
            </div>
          </div> */}
          {count !== 0 && (
            <div className="count-div">
              <span className="counter">{count}</span>
            </div>
          )}
        </div>
        {console.log(videoRef?.current?.srcObject)}
        <div className="mt-4 d-flex justify-content-between">
          <div>
            {timer1 && (
              <span className="mb-0 my-auto text-success">
                We are giving you 2 more minutes to complete your answer.
              </span>
            )}
            {count !== 0 && (
              <ButtonComponent
                disabled={!videoRef?.current?.srcObject}
                className="confirm-btn ms-2"
                name="START RECORDING"
                onClick={() => onClickStartRecord()}
              />
            )}
          </div>
          {!submitDone && (
            <ButtonComponent
              disabled={count > 0}
              className="confirm-btn ms-2"
              name="SUBMIT"
              onClick={() => submit()}
            />
          )}
        </div>
      </ModalBody>
    </Modal>
  );
};

export default StartRecordModal;
