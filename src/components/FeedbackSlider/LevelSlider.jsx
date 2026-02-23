import React from "react";
import "./FeedbackSlider.styles.scss";
import Slider from "rc-slider";

const LevelSlider = ({ setValue, name, defaultValue, heightMarks }) => {

  return (
    <div className='level-slider'>
      <div className='heading'>
        {name || ""}
      </div>
      <div style={{ width: window.innerWidth < 560 ? window.innerWidth - 60 : 500 }} className='position-relative mt-1 ms-2'>
        <Slider
          defaultValue={defaultValue || 1}
          min={1}
          max={10}
          step={1}
          onChange={(e) => {
            setValue(e)
          }}
          marks={heightMarks}
          style={{ width: "100%" }}
        />
      </div>
    </div>
  );
};

export default LevelSlider;