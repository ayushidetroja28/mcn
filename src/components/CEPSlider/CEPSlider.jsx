import "./CEPSlider.scss";
import Slider from "rc-slider";
import 'rc-slider/assets/index.css';

export default function CEPSlider(props) {
  return (
    <div className="cep-slider-container cep-slider-display">

      <Slider
        disabled={props.disabled}
        progress
        max={props.maxHours}
        defaultValue={props.value}
        onChange={(value) => {
          props.onChange(value);
        }}
      />
      <div className="cep-slider-label-container">
        <div className="cep-slider-label cep-slider-left-label text-1bbb">
          0 HRS
        </div>
        {props.value ? <div className="d-flex justify-content-center align-items-center text-center">
          <div className="cep-slider-label cep-slider-left-label text-1bbb">
            {props.value} HRS
          </div>
        </div> : <></>}
        <div className="cep-slider-label cep-slider-right-label text-1bbb">
          {props.maxHours} HRS
        </div>
      </div>
    </div>
  );
}
