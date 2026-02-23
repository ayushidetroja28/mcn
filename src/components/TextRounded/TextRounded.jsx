import React from "react";
import "./TextRounded.styles.scss";

const TextRounded = ({ text, subText, id }) => {
  return (
    <div className="text-rounded-div">
      <h5 id={id ? id : ``}>{text}</h5>
      {subText && <span id={id ? "sub_" + id : ``}>{subText}</span>}
    </div>
  );
};

export default TextRounded;
