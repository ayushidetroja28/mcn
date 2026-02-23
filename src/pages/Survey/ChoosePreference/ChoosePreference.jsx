import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Preference from "../../../components/Preference/Preference";
import Notepad from "../../../assets/images/survey/notepad@3x.png";
import TexTemplate from "../../../assets/images/survey/tex-template@3x.png";
import "../../../components/Preference/preference.css";
import SurveyFooter from "../../../components/SurveyFooter/SurveyFooter";

const ChoosePreference = () => {
  const navigate = useNavigate();
  const [preference, setPreference] = useState("");

  const handleClick = (preference) => {
    setPreference(preference);
  };

  const handleNext = () => {
    if (preference === "scratch") {
      navigate("/survey/create_surveys");
    } else {
      navigate("/survey/templates");
    }
  };

  return (
    <div className="create-survey-container component-left">
      <div className="choose-preference-wrapper">
        <h3 className="mb-0 create-survey-header header-1">
          Choose what is preferable to you
        </h3>
        <div className="preference-main-container">
          <Preference
            name="scratch"
            title="START FROM SCRATCH"
            image={Notepad}
            selected={preference === "scratch"}
            onClick={handleClick}
          />
          <Preference
            name="template"
            title="CHOOSE TEMPLATE"
            image={TexTemplate}
            selected={preference === "template"}
            onClick={handleClick}
          />
        </div>
      </div>
      <SurveyFooter
        title="next"
        backgroundColor="blue-blue"
        disabled={!preference}
        onClick={handleNext}
      />
    </div>
  );
};

export default ChoosePreference;
