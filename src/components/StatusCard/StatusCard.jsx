import React from "react";
import { AiFillStar } from "react-icons/ai";
import "./StatusCard.style.scss";

const StatusCard = ({
  title,
  subText,
  rating,
  status,
  subTitle,
  icon,
  onClick,
  button,
  feedbackRating,
  connections,
  btn1,
  btn2,
}) => {
  const statusClass = status === "Pending" ? "pending" : "completed";
  return (
    <div className="status-card-div">
      <div className="status-card-text">
        <h2 onClick={onClick}>{title}</h2>

        {subTitle && <div className="sub-title"> | &nbsp;{subTitle}</div>}

        {subText && (
          <p className="subtext">
            {icon} {subText}
          </p>
        )}

        {(rating || rating === 0) && (
          <div className="rating">
            <AiFillStar /> {rating}
          </div>
        )}
        {connections && <div className="connections">{connections}</div>}
      </div>
      <div className="view-btn">{button}</div>
      <div className="upi-btn">
        <div className="Rectangle-btn1">
          {" "}
          <div className="res-btn1">{btn1}</div>{" "}
        </div>
        <div className="Rectangle-btn2">
          <div className="res-btn2">{btn2}</div>
        </div>
      </div>

      {status && (
        <div>
          <div className={`status-card-status ${statusClass}`}>{status}</div>
        </div>
      )}

      {feedbackRating && (
        <div className="rating">
          <AiFillStar /> {feedbackRating}
        </div>
      )}
    </div>
  );
};

export default StatusCard;
