import React from "react";
import { Progress } from "rsuite";
import starImage from "../../assets/images/survey/star-image.png";
import "./ProjectCircleProgress.css";
import "../FeedbackCircleProgress/CircleProgress.styles.scss";

const ProjectCircleProgress = ({ rating, hideCircle }) => {
  const percentage = (rating) => {
    return (rating / 5) * 100;
  };

  return (
    <div className="circle-progress-div project-circle-progress-div">
      <Progress.Circle
        id='rating'
        percent={percentage(rating)}
        strokeColor="#1f6bd9"
        showInfo={false}
        strokeWidth={4}
      />
      <div className={`rating-info project-circle-progress-rating-info ${hideCircle ? "project-circle-hide-circle" : ""}`}>
        {!hideCircle && <img
          src={starImage}
          alt="star"
          className="project-circle-progress-star-image"
        />}
        <h3 id='h3_rating'>{rating}</h3>
        <p>out of 5</p>
      </div>
      <div className="avg-text" id='avg_score'>Average Score</div>
    </div>
  );
};

export default ProjectCircleProgress;
