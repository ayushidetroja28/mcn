import madhuri from "../../assets/images/survey/group-40@3x.png";
import closeIcon from "../../assets/images/survey/close@3x.png";
import dialogImage from "../../assets/images/survey/dialog-image.png";
import "./CEPTip.css"

export default function CEPTip(props) {
  return (
    <div className="cep-tip-container">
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
          <div className="text-3 question-tip-text">{props.tip}</div>
        </div>
      </div>
      <img className="question-tip-image" src={madhuri} alt="madhuri" />
    </div>
  );
}
