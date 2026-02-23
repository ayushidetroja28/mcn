import React from "react";
import { AiTwotoneStar } from "react-icons/ai";
import "./ReviewContent.styles.scss";

const ReviewContent = ({
  title,
  name,
  dateTime,
  bgColor,
  imgUrl,
  rating,
  height,
  width,
}) => {
  const styles = {
    height: height || "30px",
    // width: width || "10px",
  };

  return (
    <div className="review-content-main">
      <div className="card-icon d-flex justify-content-center align-items-center" style={{ backgroundColor: bgColor }}>
        <img style={styles} src={imgUrl} />
      </div>


      <div className="card-icon-text ms-3">
        <p className="icon-title">{title}</p>

        <div className="d-flex my-2">

          <div className="content-rating">
            <span className="m-auto">{rating}</span>
            <AiTwotoneStar className="m-auto" />
          </div>

          <span className="content-datetime ms-2">{dateTime}</span>
        </div>

        <p className="icon-text">{name}</p>
      </div>
    </div>
  );
};

export default ReviewContent;
