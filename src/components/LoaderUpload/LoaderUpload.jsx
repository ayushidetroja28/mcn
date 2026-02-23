import React from "react";
import "./LoaderUpload.styles.scss";

const LoaderUpload = () => {
  return (
    <div>
      <div className="loding-div">
        <div className="loading-overlay d-flex flex-column">
          <div className="loading-spinner"></div>
          <p className="text-dark fw-bold mb-0 pb-0 mt-1" >We are uploading your resume and extracting </p>
          <p className="text-dark fw-bold"> your profile information. Please wait.</p>
        </div>
      </div>
    </div>
  );
};

export default LoaderUpload;
