import questionIcon from "../../assets/images/survey/question-mark.png";
import durationIcon from "../../assets/images/survey/duration.png";
import marksIcon from "../../assets/images/survey/duration.png";
import calendarIcon from "../../assets/images/survey/calendar-dark.png";
import "./AttemptedTestCard.css";
import { ButtonPrimary } from "../Buttons/Buttons";

export default function AttemptedTestCard(props) {
  return (
    <div className="attempted-test-card-container">
      <div className="attempted-test-wrapper">
        <div>
          <h1 id='test_name' className="header-3 attempted-test-card-header">
            {props.header}
          </h1>
          <div className="attempted-test-question-container">
            <img
              id='question_count_icon'
              className="attempted-test-image"
              src={questionIcon}
              alt="question"
            />
            <h1 className="text-tiny-normal" id='question_count' >{props.question} Questions</h1>
          </div>
          <div className="attempted-test-marks-container">
            <img
              id='test_mark_icon'
              className="attempted-test-image"
              src={marksIcon}
              alt="question"
            />
            <h1 className="text-tiny-normal" id='test_mark'>{props.marks} Marks</h1>
          </div>
          <div className="attempted-test-minutes-container">
            <img
              id='test_duration_icon'
              className="attempted-test-image"
              src={durationIcon}
              alt="question"
            />
            <h1 id='test_duration' className="text-tiny-normal">{props.mins} Mins</h1>
          </div>
          <div className="attempted-test-date-container">
            <img
              id='test_date_icon'
              className="attempted-test-image"
              src={calendarIcon}
              alt="question"
            />
            <h1 id='test_date' className="text-tiny-normal">{props.date}</h1>
          </div>
        </div>
        <ButtonPrimary
          id={`btn_${props.btnText}`}
          fullWidth
          disabled={props.disabled}
          backgroundColor="blue-blue"
          title={props.btnText}
          onClick={props.onClick}
        />
      </div>
    </div>
  );
}
