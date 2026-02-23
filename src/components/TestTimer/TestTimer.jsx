import { CountdownCircleTimer } from "react-countdown-circle-timer";
import "./TestTimer.css";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { setRemainingTime } from "../../services/slices/testSlice";
import { useEffect, useState } from "react";

const convertToSeconds = (remainingTestTime) => {
  let hms = remainingTestTime;
  let a = hms.split(":");
  let seconds = +a[0] * 60 * 60 + +a[1] * 60 + +a[2];
  return seconds
};

export default function TestTimer(props) {
  const { testTime, remainingTestTime } = useSelector((state) => state.test);
  const [time, setTime] = useState(
    remainingTestTime ? convertToSeconds(remainingTestTime) : testTime
  );
  const dispatch = useDispatch();

  const getTime = (minutes, seconds) => {
    let newMinutes = minutes;
    let newSeconds = seconds;
    if (minutes < 10) {
      newMinutes = `0${minutes}`;
    }
    if (seconds < 10) {
      newSeconds = `0${seconds}`;
    }

    return `${newMinutes}:${newSeconds}`;
  };

  const children = ({ remainingTime }) => {
    const minutes = Math.floor(remainingTime / 60);
    const seconds = remainingTime % 60;
    // setRemainingTimeLocal(remainingTime)
    // console.log(remainingTime)
    return (
      <div className="timer-container">
        <div id='timer' className="value header-2 test-timer-time-text">
          {getTime(minutes, seconds)}
        </div>
        <div className="text btn-text-4 test-timer-text" id='be_calm'>Be Calm</div>
      </div>
    );
  };

  return (
    <div className="test-timer-container">
      <div className="timer-wrapper">
        <CountdownCircleTimer
          id='countdown_circle_timer'
          strokeWidth={8}
          size={110}
          isPlaying
          duration={testTime}
          initialRemainingTime={time}
          colors={[["#1f6bd9"]]}
          onComplete={() => props.onComplete()}
          onUpdate={(data) => dispatch(setRemainingTime(data))}
        >
          {children}
        </CountdownCircleTimer>
      </div>
    </div>
  );
}
