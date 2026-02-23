import React from "react";
import { Progress } from "rsuite";
import "./LineProgress.styles.scss";

const FeedbackLineProgress = ({ name, rating, displayType, imgUrl }) => {
  const percentage = (rating) => {
    return (rating / 5) * 100;
  };

  return (
    <div className="line-progress-div">
      <h6 className="h6-vertical">{name}</h6>

      <div className="d-flex">

        <>
          <Progress.Line
            style={{ height: "3px", width: "116px" }}
            percent={percentage(rating)}
            strokeColor="#f4c92d"
            strokeWidth={3}
            showInfo={false}
          />
          <span>{rating && rating.toFixed(1)}</span>
        </>
      </div>
    </div>
  );
};

export default FeedbackLineProgress;