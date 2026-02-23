import React from "react";
import { Progress } from "rsuite";
import "./LineProgress.styles.scss";

const LineProgress = ({ name, rating, displayType, imgUrl }) => {
  const percentage = (rating) => {
    return (rating / 5) * 100;
  };

  return (
    <div className="line-progress-div">
      {displayType !== "horizontal" && displayType !== "icon-vertical" && (
        <h6 className="h6-vertical">{name}</h6>
      )}
      <div className="d-flex">
        {displayType === "horizontal" && (
          <h6 className="h6-horizontal">{name}</h6>
        )}

        {displayType === "icon-vertical" && <img src={imgUrl} />}

        {displayType === "icon-vertical" ? (
          <div className="icon-vertical-div">
            {displayType === "icon-vertical" && (
              <h6 className="h6-horizontal">{name}</h6>
            )}
            <Progress.Line
              percent={percentage(rating)}
              strokeColor="#f4c92d"
              strokeWidth={6}
              showInfo={false}
            />
            <span>{rating && rating.toFixed(1)}</span>
          </div>
        ) : (
          <>
            <Progress.Line
              percent={percentage(rating)}
              strokeColor="#f4c92d"
              strokeWidth={6}
              showInfo={false}
            />
            <span>{rating && rating.toFixed(1)}</span>
          </>
        )}
      </div>
    </div>
  );
};

export default LineProgress;