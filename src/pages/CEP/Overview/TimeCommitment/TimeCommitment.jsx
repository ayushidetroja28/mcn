import hourglass from "../../../../assets/images/survey/hourglass-white.png";
import emoji from "../../../../assets/images/emoji.png";
import "./TimeCommitment.css";
import CEPSlider from "../../../../components/CEPSlider/CEPSlider";
import { useState } from "react";

export default function TimeCommitment(props) {
  const [sliderOne, setSliderOne] = useState(props.data.users_time_commitment.weekday_commitment);
  const [sliderTwo, setSliderTwo] = useState(props.data.users_time_commitment.weekend_commitment);

  return (
    <div className="cep-time-commitment-container">
      <div className="cep-overview-time-commitment-container">
        <h1 className="header-1a">Time Commitment</h1>
        <div className="cep-overview-time-commitment-card">
          <div className="cep-overview-time-commitment-main-header-container">
            <div className="cep-overview-time-commitment-header-container">
              <div className="cep-overview-course-hours-container">
                <div className="cep-time-commitment-hourglass-container">
                  <img
                    src={hourglass}
                    alt="hourglass"
                    className="cep-time-commitment-hourglass-image"
                  />
                </div>
                <div className="cep-time-commitment-text-container">
                  <h1 className="text-1c cep-time-commitment-text cep-time-commitment-text-header">
                    Total hrs for this plan
                  </h1>
                  <h1 className="title-7 cep-time-commitment-text">{props.data.total_course_duration_in_hours} Hrs</h1>
                </div>
              </div>
              <div className="cep-overview-avg-days-container"></div>
            </div>
            <div className="cep-overview-time-commitment-header-container">
              <div className="cep-overview-course-hours-container">
                <div className="cep-time-commitment-hourglass-container cep-time-commitment-hourglass-container-2">
                  <img
                    src={hourglass}
                    alt="hourglass"
                    className="cep-time-commitment-hourglass-image"
                  />
                </div>
                <div className="cep-time-commitment-text-container">
                  <h1 className="text-1c cep-time-commitment-text cep-time-commitment-text-header">
                    Average no. of days
                  </h1>
                  <h1 className="title-7 cep-time-commitment-text">{props.data.average_days_required} Days</h1>
                </div>
              </div>
              <div className="cep-overview-avg-days-container"></div>
            </div>
          </div>
          <div className="cep-overview-time-commitment-middle-container">
            <img
              src={emoji}
              alt="emoji"
              className="cep-overview-time-commitment-emoji-image"
            />
            <h1 className="btn-text-1 cep-overview-time-commitment-emoji-text">
              Superb!
            </h1>
            <h1 className="text-1bb cep-overview-time-commitment-emoji-text-sec">
              Number of days as per commitment
            </h1>
            <h1 className="header-4">{props.data.days_as_per_user_commitment} Days</h1>
          </div>
          <div className="cep-overview-time-commitment-lower-container">
            {/* <h1 className="text-medium-normal cep-overview-time-commitment-lower-header-text">
              You can change your weekend and weekday time commitment
            </h1> */}
            <div className="cep-overview-time-commitment-slider-one-container">
              <h1 className="btn-text-3">Weekday</h1>
              <div className="cep-overview-slider-one-container">
                <div className="cep-overview-slider-one-sub-container">
                  <CEPSlider
                    disabled
                    maxHours={120}
                    value={sliderOne}
                    onChange={(value) => setSliderOne(value)}
                  />
                </div>
                <div className="cep-overview-slider-one-value-container">
                  {sliderOne} HRS
                </div>
              </div>
            </div>
            <div className="cep-overview-time-commitment-slider-one-container">
              <h1 className="btn-text-3">Weekend</h1>
              <div className="cep-overview-slider-one-container">
                <div className="cep-overview-slider-one-sub-container">
                  <CEPSlider
                    disabled
                    maxHours={48}
                    value={sliderTwo}
                    onChange={(value) => setSliderTwo(value)}
                  />
                </div>
                <div className="cep-overview-slider-one-value-container">
                  {sliderTwo} HRS
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
