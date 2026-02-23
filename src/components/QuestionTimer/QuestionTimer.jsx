import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTimer } from "use-timer";
import timerImage from "../../assets/images/survey/countdown-time@3x.png";
import {
  setQuestionTimeArray
} from "../../services/slices/testSlice";
import "./QuestionTimer.css";

function getSeconds(time) {
  let hms = time;
  let a = hms.split(":");
  let seconds = +a[0] * 60 * 60 + +a[1] * 60 + +a[2];
  return seconds;
}

export default function QuestionTimer() {
  const { questionTime, questionCounter, questions_set, next_array } =
    useSelector((state) => state.test);
  const dispatch = useDispatch();
  const [timeData, setTimeData] = useState(
    getSeconds(
      questionTime[questionCounter] ? questionTime[questionCounter] : "00:00"
    )
  );
  const [showTimer, setShowTimer] = useState(
    questionTime[questionCounter]
      ? getTimer(questionTime[questionCounter])
      : "00:00"
  );
  const { time, start, pause, reset, status } = useTimer({
    initialTime: 0,
    timerType: "INCREMENTAL",
    onTimeUpdate: (time) => {
      let tmp = timeData - time;
      if (tmp !== 0) {
        if (!next_array[questionCounter]) {
          setShowTimer(new Date(tmp * 1000).toISOString().slice(14, 19));
          dispatch(
            setQuestionTimeArray(
              questionTime,
              questionCounter,
              `00:${showTimer}`
            )
          );
        }
      } else {
        pause();
        setShowTimer("00:00");
        dispatch(
          setQuestionTimeArray(questionTime, questionCounter, `00:00:00`)
        );
      }
    },
  });

  useEffect(() => {
    setShowTimer(getTimer(questionTime[questionCounter]));
    setTimeData(getSeconds(questionTime[questionCounter]));
    if (questionTime[questionCounter] !== "00:00:00") {
      reset();
      start();
    }
  }, [questionCounter]);

  useEffect(() => {
    if (questionTime[questionCounter] !== "00:00:00") {
      reset();
      start();
    }
  }, [timeData]);


  function getTimer(showTimer) {
    let split = showTimer.split(":");
    let minutes = split[split.length - 2];
    let seconds = split[split.length - 1];
    return `${minutes}:${seconds}`;
  }

  return (
    <div className="question-timer-container">
      <img className="question-timer-image" id='timer_image' src={timerImage} alt="timer" />
      <span className="header-5 question-timer-countdown" id='timer_value'>
        {showTimer === "00:00" ? "Time Up!" : showTimer}
      </span>
    </div>
  );
}
