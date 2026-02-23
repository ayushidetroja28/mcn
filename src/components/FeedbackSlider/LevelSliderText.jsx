import React from "react";
import "./FeedbackSlider.styles.scss";
import Slider from "rc-slider";

const LevelSliderText = ({ setValue, name, defaultValue, heightMarks }) => {

  return (
    <div className='level-slider'>
      <div style={{ width: 520, fontSize: "10px" }} className='position-relative mt-3 d-flex justify-content-between'>
        <div style={{ width: "10%" }}>Beginner</div>
        <div style={{ width: "10%" }}>Novice</div>
        <div style={{ width: "7%" }}>Junior</div>
        <div style={{ width: "13%" }} className="text-start">Intermediate</div>
        <div style={{ width: "10%" }} className="text-center">Competent</div>
        <div style={{ width: "11%" }} className="text-center">Proficient</div>
        <div style={{ width: "8%" }} className="text-end">Advanced</div>
        <div style={{ width: "10%" }} className="text-end">Expert</div>
        <div style={{ width: "10%" }} className="text-end">Master</div>
        <div style={{ width: "10%" }} className="text-end">Guru</div>
      </div>
    </div>
  );
};

export default LevelSliderText;