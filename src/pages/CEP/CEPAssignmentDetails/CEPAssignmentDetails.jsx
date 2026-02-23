import { useState } from "react";
import CEPDetails from "../../../components/CEPDetails/CEPDetails";
import leftArrow from "../../../assets/images/survey/left-arrow-blue.png";

export default function CEPAssignmentDetails() {
  return (
    <div className="cep-assignment-details-container">
      <div className="create-survey-layout-header-container view-your-response-layout-header-container">
        <div
          className="results-back-image-container"
          // onClick={() => navigate("/requested_surveys")}
        >
          <img className="results-back-image" src={leftArrow} alt="back" />
        </div>
        <div className="breadcrumb-open-sans">
          Home / Career Enhancement Plan / Assignment /{" "}
          <span className="results-colored-text">Assignment Details</span>
        </div>
      </div>
      <CEPDetails assignment />
    </div>
  );
}
