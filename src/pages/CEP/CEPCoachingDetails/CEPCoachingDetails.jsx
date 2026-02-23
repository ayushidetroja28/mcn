import { useState } from "react";
import CEPDetails from "../../../components/CEPDetails/CEPDetails";
import leftArrow from "../../../assets/images/survey/left-arrow-blue.png";
import CEPInterviewerDetails from "../../../components/CEPInterviewerDetails/CEPInterviewerDetails";

export default function CEPCoachingDetails() {
  const [activeIndex, setActiveIndex] = useState(0);
  let buttonText = ["Coaching Session Details", "Coach Details"];

  return (
    <div className="cep-coaching-details-container">
      <div className="create-survey-layout-header-container view-your-response-layout-header-container">
        <div
          className="results-back-image-container"
          // onClick={() => navigate("/requested_surveys")}
        >
          <img className="results-back-image" src={leftArrow} alt="back" />
        </div>
        <div className="breadcrumb-open-sans">
          Home / Career Enhancement Plan / Coaching Sessions /{" "}
          <span className="results-colored-text">
            Coaching Sessions Details
          </span>
        </div>
      </div>
      <div className="cep-detail-top-button-container">
        {buttonText.map((data, index) => {
          return (
            <button
              className={`cep-detail-top-button btn-text-2 cep-detail-top-button-${
                index + 1
              } ${activeIndex === index ? "cep-detail-top-button-active" : ""}`}
              onClick={() => setActiveIndex(index)}
            >
              {data}
            </button>
          );
        })}
      </div>
      {activeIndex === 0 ? <CEPDetails /> : <CEPInterviewerDetails />}
    </div>
  );
}
