import React from "react";
import { Progress } from "rsuite";
import "./FeedbackSlider.styles.scss";
import Slider from "rc-slider";

const FeedbackSlider = ({ setValue, name, defaultValue }) => {
  const heightMarks = {
    1: "Poor",
    2: "Fair",
    3: "Good",
    4: "Very Good",
    5: "Excellent",
  };

  return (
    <div className='feedback-slider'>
      <div className='heading'>
        {name || ""}
      </div>
      <div className='position-relative mt-3'>
        <Slider
          defaultValue={defaultValue || 1}
          min={1}
          max={5}
          step={1}
          onChange={(e) => setValue(e)}
          marks={heightMarks}
        />
      </div>
    </div>
  );
};

export default FeedbackSlider;