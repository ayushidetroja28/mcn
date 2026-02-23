import { useNavigate } from "react-router-dom";
import calender from "../../assets/images/survey/date-and-time@3x.png";
import { ButtonPrimary, ButtonPrimaryOutlined } from "../Buttons/Buttons";
import { getDate, getTime } from "../Survey/utilities/helpers";
import "./CEPCardItem.css";
import moment from "moment";

export default function CEPCardItem(props) {
  const navigate = useNavigate();
  return (
    <div className="cep-card-item-container">
      <div className="survey-list-item-container cep-card-item-wrapper">
        <div className="cep-card-item-inner-wrapper">
          <div className="header-options-container">
            <h3 className="header-3 survey-list-header">{props.name}</h3>
          </div>
          <div className="date-button-container">
            <div className="data-image-container">
              <img
                className="data-image-container-image"
                src={calender}
                alt="calender"
              />
              <p className="date-1 survey-list-date">
                {moment.utc(props.date).local().format("DD MMM YYYY")} at{" "}
                {moment.utc(props.date).local().format("hh:mm a")}
              </p>
            </div>
          </div>
          <p className="label-1 cep-card-item-mentored-text">{props.footer}</p>
        </div>
        <div className="survey-list-button-container cep-card-item-button-container">
          <ButtonPrimaryOutlined
            backgroundColor="blue-blue"
            title="view"
            onClick={() => props.onClick()}
          />
        </div>
      </div>
    </div>
  );
}
