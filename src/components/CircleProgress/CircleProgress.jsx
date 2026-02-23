import React from "react";
import { Progress } from "rsuite";
import star from "../../assets/images/icons/shape.png";
import "./CircleProgress.styles.scss";

const CircleProgress = ({ rating }) => {
  const percentage = (rating) => {
    return (rating / 5) * 100;
  };

  return (
    <div className="circle-progress-div">
      <Progress.Circle
        percent={percentage(rating)}
        strokeColor="#1f6bd9"
        strokeWidth={5}
        showInfo={false}
      />
      <div className="rating-info">
      <img src={star} className="star"/>
        <h3>{rating}</h3>
        <p>out of 5</p>
      </div>
      <div className="avg-text">Average Rating</div>
    </div>
  );
};

export default CircleProgress;
