import React from "react";
import { Progress } from "rsuite";
import "./CircleProgress.styles.scss";

const FeedbackCircleProgress = ({ rating }) => {
  const percentage = (rating) => {
    return (rating / 5) * 100;
  };

  return (
    <div className="circle-progress-div">
      <Progress.Circle
        percent={percentage(rating)}
        strokeColor="#1f6bd9"
        showInfo={false}
        strokeWidth={4}
        // primaryColor={['#1f6bd9', '#1f6bd9']}
        // secondaryColor={['#f2f2f2']}
      />
      <div className="rating-info">
        <h3>{rating}</h3>
        <p>out of 5</p>
      </div>
      <div className="avg-text">Average Rating</div>
    </div>
  );
};

export default FeedbackCircleProgress;
