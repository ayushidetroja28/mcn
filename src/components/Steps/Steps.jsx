import React from "react";
import "./Steps.styles.scss";

const Steps = ({ count, title, description }) => {
  return (
    <div className="steps-main">
      <div className="step-count">step {count}</div>
      {title && <div className="step-title">{title} </div>}
      {description && <div className="step-desc">{description} </div>}
    </div>
  );
};

export default Steps;
