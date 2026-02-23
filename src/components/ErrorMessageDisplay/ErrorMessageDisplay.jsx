import React from "react";

const ErrorMessageDisplay = ({ errorMessage, id }) => {
  return (
    <>
      {errorMessage && (
        <div id={id ? id : ""} className="error-others" style={{ marginBottom: "10px" }}>
          {errorMessage}
        </div>
      )}
    </>
  );
};

export default ErrorMessageDisplay;
