import madhuri from "../../assets/images/survey/group-40@3x.png";
import closeIcon from "../../assets/images/survey/close@3x.png";
import dialogImage from "../../assets/images/survey/dialog-image.png";
import "./QuestionTip.css";

export default function QuestionTip(props) {
  let map = {
    single_choice: "Select one option",
    MCQ: "Your can select Multiple options here",
    emoji_rating: "Select one option to Rate",
    star_rating: "Select one option to Rate",
    number_rating: "Rate 1 to 10",
    yes_no: "Select Yes or No",
    short_answer: "Write Short Answer",
    long_answer: "Write Long Answer",
  };

  return (
    <div className="question-tip-container">
      <div className="question-tip-text-container">
        <div className="question-tip-close-icon-container">
          <img
            className="question-tip-close-icon"
            src={closeIcon}
            alt="close"
            onClick={() => props.onClick(false)}
          />
        </div>
        <div className="question-tip-text-wrapper">
          <img
            className="question-tip-dialog-image"
            src={dialogImage}
            alt="dialog"
          />
          <p className="text-3 question-tip-text">{map[props.questionType]}</p>
        </div>
      </div>
      <img className="question-tip-image" src={madhuri} alt="madhuri" />
    </div>
  );
}
