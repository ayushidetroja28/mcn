import React from "react";

const TextError = (props) => {
  return <div id={`error_${props.id ? props.id : ""}`} className="error">{props.children}</div>;
};

const ErrorDisplay = (props) => {
  return <div id={`error_${props.id ? props.id : ""}`} className="error-others">{props.children}</div>;
};

export { TextError, ErrorDisplay };
