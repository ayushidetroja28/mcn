import AnswerBlock from "../AnswerBlock/AnswerBlock";
import ImageAnswerBlock from "../ImageAnswerBlock/ImageAnswerBlock";
import InputAnswer from "../InputAnswer/InputAnswer";
import { starRatingProps } from "../Survey/utilities/helpers";
import "./TakeFeedbackWrapper.css";

export default function TakeFeedbackWrapper(props) {
  const getOptionsTemplate = (
    options,
    response,
    onClick,
    onChange,
    textResponse
  ) => {
    let jsx;
    if (props.question === 0 || props.question === 1 || props.question === 2) {
      let optionArr = [];
      for (let option in options) {
        optionArr.push(options[option]);
      }
      jsx = optionArr.map((option, index) => (
        <AnswerBlock
          option={option}
          selected={response?.includes(index)}
          index={index}
          key={index}
          onClick={onClick}
        />
      ));
    } else if (props.question === 3) {
      jsx = (
        <div className="take-feedback-last-question-wrapper">
          <div className="take-feedback-input-container">
            {/* <h1 className="text-3">Any suggestions for improving the course</h1> */}
            <textarea
              value={props.textResponse}
              className={`input-answer-textfield text-2b ${props.disabled ? "disabled" : ""
                } ${props.response ? "response" : ""}`}
              cols={70}
              rows={5}
              placeholder="Your Answer..."
              onChange={(e) => onChange(e.target.value)}
            ></textarea>
          </div>
        </div>
      );
    } else {
      jsx = (
        <div className="take-feedback-last-question-wrapper">
          <ImageAnswerBlock
            data={starRatingProps}
            selected={props.response ? props.response : []}
            onClick={props.onClick}
          />
          <div className="take-feedback-input-container">
            <h1 className="text-3">Other Feedback</h1>
            <textarea
              value={props.textResponse}
              className={`input-answer-textfield text-2b ${props.disabled ? "disabled" : ""
                } ${props.response ? "response" : ""}`}
              cols={70}
              rows={5}
              placeholder="Your Answer..."
              onChange={(e) => onChange(e.target.value)}
            ></textarea>
          </div>
        </div>
      );
    }

    return jsx;
  };

  return (
    <div className="take-feedback-wrapper-container">
      <h1 className="text-2a take-feedback-training-question-text">
        {props.activeQuestion[`Q${props.question + 1}`]}
      </h1>
      <div className="take-feedback-options-container">
        {getOptionsTemplate(
          props.activeQuestion.options,
          props.response,
          props.onClick,
          props.onChange,
          props.textResponse
        )}
      </div>
    </div>
  );
}
