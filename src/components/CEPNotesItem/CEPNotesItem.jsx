import { getDate, getTime } from "../Survey/utilities/helpers";
import calender from "../../assets/images/survey/date-and-time@3x.png";
import "./CEPNotesItem.css"

export default function CEPNotesItem(props) {
  return (
    <div className="cep-notes-item-container">
      <h1 className="title-4">
        {props.note}
      </h1>
      {props.date && <div className="date-button-container">
        <div className="data-image-container">
          <img
            className="data-image-container-image"
            src={calender}
            alt="calender"
          />
          <p className="date-1 survey-list-date">
            {getDate(props.date)} at {getTime(props.date)}
          </p>
        </div>
      </div>}
    </div>
  );
}
