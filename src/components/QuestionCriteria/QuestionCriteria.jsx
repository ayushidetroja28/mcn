import "./QuestionCriteria.css";
import questionCriteriaImage from "../../assets/images/survey/undraw-season-change-f-99-v-2@3x.png";

export default function QuestionCriteria() {
  return (
    <div className="question-criteria-container">
      <h1 className="header-6 question-criteria-header" id='header_QuestionCriteria'>Questions Criteria</h1>
      <div className="question-criteria-legends-container">
        <div className="question-criteria-legends">
          <div className="question-criteria-legends-wrapper">
            <div className="question-criteria-color question-criteria-color-1"></div>
            <h1 className="btn-text-3" id='completed'>Completed</h1>
          </div>
          <div className="question-criteria-legends-wrapper">
            <div className="question-criteria-color question-criteria-color-2"></div>
            <h1 className="btn-text-3" id='skipped'>Skipped</h1>
          </div>
          <div className="question-criteria-legends-wrapper">
            <div className="question-criteria-color question-criteria-color-3"></div>
            <h1 className="btn-text-3" id='pending'>Pending</h1>
          </div>
          <div className="question-criteria-legends-wrapper">
            <div className="question-criteria-color question-criteria-color-4"></div>
            <h1 className="btn-text-3" id='flagged'>Flagged</h1>
          </div>
        </div>
        <img
          id="question-criteria-image"
          src={questionCriteriaImage}
          alt=""
          className="question-criteria-image"
        />
      </div>
    </div>
  );
}
