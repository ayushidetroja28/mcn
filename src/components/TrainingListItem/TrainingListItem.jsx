import coin from "../../assets/images/icons/coin.png";
import duration from "../../assets/images/survey/duration.png";
import confirmed from "../../assets/images/icons/confirmed.png";

import { ButtonPrimary, ButtonPrimaryOutlined } from "../Buttons/Buttons";
import "./TrainingListItem.css";

export default function TrainingListItem(props) {
  return (
    <div className="training-list-item-container">
      <h1 className="header-3 training-list-item-header">{props.title}</h1>
      <div className="coin-duration-training-list-item-container">
        <div className="coin-duration-training-list-item-sub-container">
          <div className="training-list--item-duration-container">
            <img
              src={confirmed}
              alt="duration"
              className="training-list-item-duration-image"
            />
            <p className="training-card-duration-text training-card-duration-value training-list-item-duration-value">
              {props.duration} hrs.
            </p>
          </div>
          <div className="coin-container">
            <img src={coin} alt="" className="coin-image" />
            <h1 className="header-6 coin-image-text">{props.coins}</h1>
          </div>
        </div>
        {props?.buttonText && <ButtonPrimaryOutlined
          title={props?.buttonText}
          backgroundColor="blue-blue"
          onClick={props?.onClick}
        />}
      </div>
    </div>
  );
}
