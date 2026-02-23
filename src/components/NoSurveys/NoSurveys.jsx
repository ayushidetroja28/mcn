import { Link } from "react-router-dom";
import { NoFeedback } from "../../assets";
import "./NoSurveys.css";

export default function NoSurveys(props) {
  return (
    <div className="no-survey-container">
      <img className="no-survey-image" id={`no_data_img`} src={NoFeedback} alt="no surveys" />
      <h1 className="header-1" id={`no_data_text`}>{props.text}</h1>
      {props.buttonText && (
        <Link id={`button`} to={props.to} className="home-create-survey-button btn-text-2">
          {props.buttonText}
        </Link>
      )}
    </div>
  );
}
