import React, { useState } from "react";
import "./Slider.styles.scss";
import Slider from "rc-slider";
import 'rc-slider/assets/index.css';

const SliderComponent = ({ onChange, min, max, defaultValue, step }) => {
  const [value, setValue] = useState(defaultValue);
  return (
    <div className="slider-div slider-components">
      <Slider
        progress
        step={step ? step : 1}
        min={min}
        max={max}
        defaultValue={defaultValue}
        // onChange={onChange}
        onChange={(value) => {
          onChange(value);
          setValue(value);
        }}
      />
      <div className="d-flex justify-content-between">
        <label>{min}</label>
        {value ? <label>{value}</label> : <></>}
        <label>{max}</label>
      </div>
    </div>
  );
};

export default SliderComponent;
