import React from "react";
import "./FeedbackSlider.styles.scss";
import Slider from "rc-slider";

const LevelSlider2 = ({ setValue, name, defaultValue, heightMarks }) => {
  return (
    <div className="level-slider">
      <div className="heading">{name || ""}</div>
      <div style={{ width: 500 }} className="position-relative mt-3">
        <Slider
          defaultValue={defaultValue || 1}
          min={1}
          max={10}
          step={1}
          onChange={(e) => setValue(e)}
          marks={heightMarks}
          style={{ width: "100%" }}
        />
      </div>
    </div>
  );
};

export default LevelSlider2;
