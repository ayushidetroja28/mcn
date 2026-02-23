import React, { useEffect, useState } from 'react'
import { Col } from 'react-bootstrap';
import { FEMALE1, FEMALE2, HEYGEN_AVATAR_1, HEYGEN_AVATAR_2, HEYGEN_AVATAR_3, HEYGEN_AVATAR_4, HEYGEN_AVATAR_5, MALE1, MALE2, MALE3, PAUSE, PLAY_DISABLE, PLAY_ENABLE, USER, Upload } from '../../../assets';
import { ButtonPrimary, ButtonPrimaryOutlined } from '../../../components/Buttons/Buttons';
import AnswerWithVoiceGraph from './AnswerWithVoiceGraph';
import { useSelector } from 'react-redux';
import UserLiveAnswerWithVoiceGraph from './UserLiveAnswerWithVoiceGraph';
import * as Icon from "react-feather";
import { ButtonComponent } from '../../../components';
import IrrelevanteModal from './IrrelevanteModal';
import SkipConfirmModal from './SkipConfirmModal';
import { useAudioRecorder } from "react-audio-voice-recorder";
import axios from 'axios';
import { getSignedURL } from '../../../services/slices/testSlice';
import { useDispatch } from 'react-redux';
import { TaskType } from '@heygen/streaming-avatar';

const ResumeCurrentChat = ({ mainAvatar, item, voices, isPlay, handleSkip, handleNextQuestion, handleRecording, start_state, candidate_answer, timer, setTimer, name, response, setDisable, disable, isLastStep, setPlayQuestion, playQuestion, currentQuestionIndex, index, setCurrentQuestion, displayRelevant, handleIrrelevante, displaySkip, clickReAttempt }) => {
  const flow = localStorage.getItem('flow');
  const playButton = (e) => (
    e === false ? PLAY_ENABLE : PAUSE
  )
  const { candidateProfileData } = useSelector((state) => state.auth);
  const [isStarted, setIsStarted] = useState(false);
  const [relevant, setRelevant] = useState();
  const { loading } = useSelector((state) => state.session);
  const [modal, setModal] = useState(false);
  const [skipModal, setSkipModal] = useState(false);

  let skip = item?.skipped;

  const handleSpeak = async (text, value) => {
    isPlay.current = false;
    setDisable(true);
    if (flow === 'heygen') {
      if (!value) {
        setPlayQuestion(true);
        setCurrentQuestion(index);
      }
      if (mainAvatar && text) {
        await mainAvatar.speak({
          text: text,
          task_type: TaskType.REPEAT,
        });
      }
    } else {
      setPlayQuestion(true);
      setCurrentQuestion(index);
      try {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.voice = voices;
        utterance.onend = () => {
          isPlay.current = true;
          // setPlayQuestion(false);
          handleStopS();
        };
        speechSynthesis.speak(utterance);
      } catch (error) {
        console.error('Speech synthesis error:', error);
      }
    }
  };

  useEffect(() => {
    if (isStarted) {
      const interval = setInterval(() => {
        setTimer((prevTimer) => {
          const [minutes, seconds] = prevTimer.split(":");
          let newSeconds = parseInt(seconds) + 1;
          let newMinutes = parseInt(minutes);
          if (newSeconds === 60) {
            newSeconds = 0;
            newMinutes += 1;
          }
          return `${newMinutes.toString().padStart(2, "0")}:${newSeconds
            .toString()
            .padStart(2, "0")}`;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isStarted]);

  const handleStart = () => {
    setIsStarted(true);
  };

  const handleStop = () => {
    setIsStarted(false);
  };

  const handleStopS = () => {
    setPlayQuestion(false);
    setDisable(false);
    if (flow === 'heygen') {
      mainAvatar.interrupt();
    } else {
      speechSynthesis?.cancel();
    }
  }

  const startQuestion = () => {
    handleSpeak(item?.question || "")
  }

  const avatar = () => (name === "MALE1" ? MALE1 : name === "MALE2" ? MALE2 : name === "MALE3" ? MALE3 : name === "FEMALE1" ? FEMALE1 : name === "FEMALE2" ? FEMALE2 : name === "Wayne" ? HEYGEN_AVATAR_1 : name === "Silas" ? HEYGEN_AVATAR_2 : name === "Anastasia" ? HEYGEN_AVATAR_3 : name === "June" ? HEYGEN_AVATAR_4 : name === "Judy" ? HEYGEN_AVATAR_5 : MALE1)

  useEffect(() => {
    if (relevant === true) {
      item.question_feedback = { relevant: true }
    } else if (relevant === false) {
      setModal(true);
    }
  }, [relevant])

  const clickOnSKIP = () => {
    item.skipped = true;
    setSkipModal(false);
    handleSkip();
  }
  const clickOnIrrelevante = (value) => {
    if (value === "answer_captured_correctly") {
      item.question_feedback = { relevant: false, answer_captured_correctly: false }
    } else {
      item.question_feedback = { relevant: false }
    }
    setModal(false);
    handleIrrelevante(value);
  }

  const { startRecording, stopRecording, recordingBlob } = useAudioRecorder();
  const dispatch = useDispatch();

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

    blobToBase64(recordingBlob).then((data) => {
      dispatch(
        getSignedURL({
          tag: "questions",
          filename: `audio-recording-${item?.id}.mp3`,
        })
      ).then((resData) => {
        let urlData = resData?.data?.response?.generated_url;
        if (resData?.data?.statusCode === 200) {
          axios.put(urlData, data, {
            headers: {
              'Content-Type': "application/octet-stream",
            }
          }).then(() => {
            item.answer_audio = urlData?.split("?")?.[0];
            handleRecording();
          }).catch(error => {
            console.error('Error uploading file to S3:', error);
          });
        }

      });
    });

  }, [recordingBlob]);

  return (
    <div className="" style={{ height: `${window.innerHeight - 150}px` }}>
      {modal && <IrrelevanteModal modal={modal} setModal={setModal} submit={clickOnIrrelevante} />}
      {skipModal && <SkipConfirmModal modal={skipModal} setModal={setSkipModal} submit={clickOnSKIP} />}
      <div className='p-4'>
        <div className='d-flex justify-content-between'>
          <div className='d-flex'>
            <img
              alt=""
              className="rounded-5 border-3 border-dark border-opacity-50 border object-fit-cover"
              src={avatar()}
              height="45"
              width="45"
            />
            <img
              alt=""
              className="mx-2 mt-2 cursor-pointer"
              src={currentQuestionIndex === index ? playButton(playQuestion === true) : PLAY_ENABLE}
              height="24"
              width="24"
              // onClick={() => isPlay.current && handleSpeak(item?.question || "")}
              onClick={() => playQuestion === true ? handleStopS() : handleSpeak(item?.question || "")}
            />
            <div className='header-1'>
              {item?.question}
            </div>
          </div>


        </div>
        {/* {console.log("--------------response--------", response)}
        {console.log("--------------start_state--------", start_state)}
        {console.log("--------------disable--------", disable)}
        {console.log("--------------displaySkip--------", displaySkip)}
        {console.log("--------------item?.reply--------", item?.reply)}
        {console.log("--------------displayRelevant--------", displayRelevant)} */}
        {!loading && <div className='d-flex justify-content-between'>
          <div className='d-flex justify-content-start mt-3 ms-5'>
            {!response && <ButtonPrimary
              disabled={disable}
              backgroundColor="blue-blue"
              title={start_state ? "Stop recording" : "start recording"}
              onClick={() =>
                start_state ? (handleStop(), stopRecording()) : (handleStart(), handleRecording())
              }
            />}
            {(!response) && (!start_state && (displaySkip && <div className='ms-2'><ButtonPrimaryOutlined
              backgroundColor="blue-blue"
              disabled={disable}
              title={"SKIP"}
              onClick={() => setSkipModal(true)}
            /></div>))}
          </div>
          <div className='d-flex'>
            <div className='d-flex justify-content-start mt-3 me-2'>
              <ButtonComponent
                onClick={() => clickReAttempt()}
                name="RE-ATTEMPT"
                disabled={!item?.reply}
                variant={'primary'}
              />
            </div>
            {(displayRelevant === true && (!response) && (!start_state && <div className='d-flex justify-content-start mt-3'>

              <ButtonComponent
                onClick={() => setRelevant(true)}
                name="RELEVANT"
                disabled={disable}
                variant={relevant === false ? "outline-primary" : relevant === true ? "primary" : "outline-primary"}
                iconBack={<Icon.ThumbsUp className="ficon me-2" size={16} />}
              />
              <ButtonComponent
                onClick={() => setRelevant(false)}
                className="ms-2"
                name="IRRELEVANT"
                disabled={disable}
                variant={relevant === true ? "outline-primary" : relevant === false ? "primary" : "outline-primary"}
                iconBack={<Icon.ThumbsDown className="ficon me-2" size={16} />}
              />
            </div>))}
          </div>
        </div>}

        <div className='my-4'>
          <div className='d-flex justify-content-end align-items-end'>
            <div>
              {item?.answer ? (flow === 'heygen' ? <>
                <AnswerWithVoiceGraph voices={voices} text={item?.answer} image={candidateProfileData} isPlay={isPlay} timer={timer} isAvatar={false} item={item} handleSpeak={handleSpeak} />
              </> : <>
                <AnswerWithVoiceGraph voices={voices} text={item?.answer} image={candidateProfileData} isPlay={isPlay} timer={timer} isAvatar={false} item={item} />
              </>) : <UserLiveAnswerWithVoiceGraph voices={voices} start_state={start_state} text={candidate_answer} image={candidateProfileData} isPlay={isPlay} timer={timer} startRecording={startRecording} />}
            </div>
          </div>
        </div>
        {item?.reply && <div>
          <div className='d-flex justify-content-start align-items-start'>
            <div>
              <AnswerWithVoiceGraph voices={voices} text={item?.reply} image={avatar()} isPlay={isPlay} start_play={true} setDisable={setDisable} isAvatar={true} />
            </div>
          </div>
        </div>}

        {/* {response && <div className='d-flex justify-content-end align-items-end mt-3'>
          <ButtonPrimary
            disabled={disable}
            backgroundColor="blue-blue"
            title={isLastStep ? "Submit" : "Next Question"}
            // title={"Next Question"}
            onClick={handleNextQuestion}
          />
        </div>} */}

        {isLastStep ? <div className='d-flex justify-content-end align-items-end mt-3'>
          <ButtonPrimary
            disabled={disable}
            backgroundColor="blue-blue"
            title={isLastStep ? "Submit" : "Next Question"}
            // title={"Next Question"}
            onClick={handleNextQuestion}
          />
        </div> : (response && <div className='d-flex justify-content-end align-items-end mt-3'>
          <ButtonPrimary
            disabled={disable}
            backgroundColor="blue-blue"
            title={isLastStep ? "Submit" : "Next Question"}
            // title={"Next Question"}
            onClick={handleNextQuestion}
          />
        </div>)}
      </div>
      <hr />
    </div >
  )
}

export default ResumeCurrentChat