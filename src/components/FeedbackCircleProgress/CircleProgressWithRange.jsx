import React from "react";
import { Progress } from "rsuite";
import "./CircleProgress.styles.scss";

const CircleProgressWithRange = ({ rating, outOf, displayOutOf, text, color }) => {
  const percentage = (rating) => {
    return (Number(rating) * 100) / Number(outOf);
  };

  return (
    <div className={text === "Relevance Score" ? "circle-progress-job-div-relevance" : "circle-progress-job-div"}>
      <Progress.Circle
        percent={percentage(rating)}
        strokeColor={color}
        showInfo={false}
        strokeWidth={4}
      // primaryColor={['#1f6bd9', '#1f6bd9']}
      // secondaryColor={['#f2f2f2']}
      />
      <div className="rating-info">
        <h3>{text === "Skill" ? Math.trunc((Number(rating) * 100) / outOf) : Math.trunc(Number(rating))}</h3>
        <p>out of {displayOutOf}</p>
      </div>
      <div className="d-flex justify-content-center align-items-center">
        <div className="avg-text">{text}</div>
      </div>
    </div>
  );
};

export default CircleProgressWithRange;
