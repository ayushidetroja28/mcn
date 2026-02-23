import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { FEMALE1, FEMALE2, HEYGEN_AVATAR_1, HEYGEN_AVATAR_2, HEYGEN_AVATAR_3, HEYGEN_AVATAR_4, HEYGEN_AVATAR_5, MALE1, MALE2, MALE3, PAUSE, PLAY_DISABLE, PLAY_ENABLE, USER, Upload } from '../../../assets';
import AnswerWithVoiceGraph from './AnswerWithVoiceGraph';
import _ from "lodash";
import { ButtonComponent } from '../../../components';
import * as Icon from "react-feather";
import { TaskType } from '@heygen/streaming-avatar';

const ResumeChat = ({ mainAvatar, item, voices, isPlay, name, setPlayQuestion, playQuestion, currentQuestionIndex, index, setCurrentQuestion }) => {
  const playButton = (e) => (
    e === false ? PLAY_ENABLE : PAUSE
  )
  const flow = localStorage.getItem('flow');
  const { candidateProfileData } = useSelector((state) => state.auth);

  const handleSpeak = async (text, value) => {
    isPlay.current = false;
    if (flow === 'heygen') {
      if (!value) {
        setPlayQuestion(true);
        setCurrentQuestion(index);
      }
      if (mainAvatar && text) {
        isPlay.current = false;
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
          handleStop();
        };
        speechSynthesis.speak(utterance);
      } catch (error) {
        console.error('Speech synthesis error:', error);
      }
    }
  };

  const handleStop = () => {
    setPlayQuestion(false);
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

  const dummyImage = () => {
    return "AI"
  }
  return (
    <div className="">
      <div className='p-4'>
        <div className='d-flex justify-content-between'>
          <div className='d-flex'>
            {name === "AI" ? <div><div
              style={{ padding: "4px 6px", height: "36px", width: "36px" }}
              className="text-center rounded-5 border-3 border-dark border-opacity-50 text-white border bg-primary">
              {dummyImage()}
            </div></div> : <img
              alt=""
              className="rounded-5 border-3 border-dark border-opacity-50 border object-fit-cover"
              src={avatar()}
              height="45"
              width="45"
            />}
            <img
              alt=""
              className="mx-2 mt-2 cursor-pointer"
              src={currentQuestionIndex === index ? playButton(playQuestion) : PLAY_ENABLE}
              height="24"
              width="24"
              // onClick={() => isPlay.current && handleSpeak(item?.question || "")}
              onClick={() => playQuestion ? handleStop() : handleSpeak(item?.question || "")}
            />
            <div className='header-1'>
              {item?.question || ""}
            </div>
          </div>
        </div>
        {!_.isEmpty(item?.question_feedback) && <div className='d-flex justify-content-start mt-3 mx-5'>
          <ButtonComponent
            name={item?.question_feedback?.relevant === true ? "RELEVANT" : "NOT RELEVANT"}
            variant="primary"
            iconBack={item?.question_feedback?.relevant === true ? <Icon.ThumbsUp className="ficon me-2" size={16} /> : <Icon.ThumbsDown className="ficon me-2" size={16} />}
          />
        </div>}
        {item?.answer && <div className='my-4'>
          <div className='d-flex justify-content-end align-items-end'>
            <div>
              <AnswerWithVoiceGraph voices={voices} text={item?.answer} image={candidateProfileData} isPlay={isPlay} timer={item?.time_taken} isAvatar={false} item={item} />
            </div>
          </div>
        </div>}
        {item?.reply && <div>
          <div className='d-flex justify-content-start align-items-start'>
            <div>
              {flow === 'heygen' ? <AnswerWithVoiceGraph voices={voices} text={item?.reply} image={avatar()} isPlay={isPlay} isAvatar={true} name="AI" handleSpeak={handleSpeak} /> : <AnswerWithVoiceGraph voices={voices} text={item?.reply} image={avatar()} isPlay={isPlay} isAvatar={true} name="AI" />}
            </div>
          </div>
        </div>}
      </div>
      <hr />
    </div >
  )
}

export default ResumeChat