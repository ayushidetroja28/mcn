import { useState } from "react";
import CEPDetails from "../../../components/CEPDetails/CEPDetails";
import leftArrow from "../../../assets/images/survey/left-arrow-blue.png";

export default function CEPProjectDetails() {
  const [activeIndex, setActiveIndex] = useState(0);
  let buttonText = ["Coaching Session Details", "Coach Details"];

  return (
    <div className="project-details-container">
      <div className="create-survey-layout-header-container view-your-response-layout-header-container">
        <div
          className="results-back-image-container"
          // onClick={() => navigate("/requested_surveys")}
        >
          <img className="results-back-image" src={leftArrow} alt="back" />
        </div>
        <div className="breadcrumb-open-sans">
          Home / Career Enhancement Plan / Project /{" "}
          <span className="results-colored-text">
            Project Details
          </span>
        </div>
      </div>
      <CEPDetails project/>
    </div>
  );
}
