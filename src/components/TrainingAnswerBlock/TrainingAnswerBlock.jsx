import "./TrainingAnswerBlock.css";
import checkIcon from "../../assets/images/survey/check-copy-6@3x.png";

export default function TrainingAnswerBlock(props) {
  return (
    <div
      className={`training-answer-block-container ${props.disabled ? "disabled" : ""} ${props.selected ? "selected" : ""
        }`}
      onClick={() => props.onClick(props.index)}
    >
      {props.selected && (
        <img
          className="answer-block-check-icon"
          src={checkIcon}
          alt="check icon"
        />
      )}
      <div className="answer-block-header-container">
        <h1 className="text-2 answer-block-text">{props.option}</h1>
      </div>
    </div>
  );
}
