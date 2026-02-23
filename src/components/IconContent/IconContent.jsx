import React from "react";
import { AiTwotoneStar } from "react-icons/ai";
import "./IconContent.styles.scss";

const IconContent = ({
  title,
  name,
  dateTime,
  bgColor,
  imgUrl,
  rating,
  height,
  width,
  id,
}) => {
  const styles = {
    height: height || "12px",
    // width: width || "10px",
  };

  return (
    <div className="icon-content-main">
      {imgUrl && (
        <div>
          <div className="card-icon d-flex justify-content-center align-items-center" style={{ backgroundColor: bgColor }}>
            <img style={styles} src={imgUrl} />
          </div>
        </div>
      )}
      <div className="card-icon-text">
        <p className="icon-title" id={id ? `${id}_title` : ``}>{title}</p>
        {rating && (
          <div className="content-rating">
            <span id={id ? `${id}_rating` : ``}>{rating}</span>
            <AiTwotoneStar />
          </div>
        )}
        {dateTime && <span className="content-datetime" id={id ? `${id}_datetime` : ``}>{dateTime}</span>}
        <p className="icon-text" id={id ? `${id}_value` : ``}>{name}</p>
      </div>
    </div>
  );
};

export default IconContent;
