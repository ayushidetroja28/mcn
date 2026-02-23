import AnswerBlock from "../AnswerBlock/AnswerBlock";
import ImageAnswerBlock from "../ImageAnswerBlock/ImageAnswerBlock";
import InputAnswer from "../InputAnswer/InputAnswer";
import NumberAnswer from "../NumberAnswer/NumberAnswer";
import {
  emojiRatingProps,
  starRatingProps,
  yesNoProps,
} from "../Survey/utilities/helpers";
import "../SurveyAnswers/SurveyAnswers.css";
import "./TakeSurveyWrapper.css";
import QuestionTip from "../QuestionTip/QuestionTip";

export default function TakeSurveyWrapper(props) {
  const getQuestionType = (questionType) => {
    if (questionType === "single_choice") {
      return "Single choice";
    }
    if (questionType === "MCQ") {
      return "Multiple choice";
    }
    if (questionType === "emoji_rating") {
      return "Emoji Rating";
    }
    if (questionType === "star_rating") {
      return "Star Rating";
    }
    if (questionType === "number_rating") {
      return "Number Rating";
    }
    if (questionType === "yes_no") {
      return "Yes No";
    }
    if (questionType === "short_answer") {
      return "Short Answer";
    }
    if (questionType === "long_answer") {
      return "Long Answer";
    }
  };

  const getOptionsTemplate = (options, response, onClick, onChange) => {
    let jsx;
    if (
      props.activeQuestion?.question_type === "single_choice" ||
      props.activeQuestion?.question_type === "MCQ"
    ) {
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
    }
    if (props.activeQuestion?.question_type === "emoji_rating") {
      jsx = (
        <ImageAnswerBlock
          data={emojiRatingProps}
          selected={props.response ? props.response : []}
          onClick={props.onClick}
        />
      );
    }
    if (props.activeQuestion?.question_type === "star_rating") {
      jsx = (
        <ImageAnswerBlock
          data={starRatingProps}
          selected={props.response ? props.response : []}
          onClick={props.onClick}
        />
      );
    }
    if (props.activeQuestion?.question_type === "yes_no") {
      jsx = (
        <ImageAnswerBlock
          data={yesNoProps}
          selected={props.response ? props.response : []}
          onClick={props.onClick}
        />
      );
    }
    if (
      props.isDisplayBox === true && (props.activeQuestion?.question_type === "short_answer" ||
        props.activeQuestion?.question_type === "long_answer")
    ) {
      jsx = (
        <InputAnswer
          questionType={props.activeQuestion?.question_type}
          response={response ? response : ""}
          onChange={onChange}
        />
      );
    }
    if (props.activeQuestion?.question_type === "number_rating") {
      jsx = (
        <NumberAnswer onClick={onClick} response={response ? response : []} />
      );
    }
    return jsx;
  };

  return (
    <div className="survey-response-answer-container">
      <div className="survey-response-header-question-container">
        <h1 className="text-3 survey-response-question">{`Question ${props.question + 1
          } - `}</h1>
        <span className="text-3 survey-response-question survey-response-question-type">
          {getQuestionType(props.activeQuestion?.question_type)}
          {props.activeQuestion.required && (
            <span className="take-survey-required-question-asterix">*</span>
          )}
        </span>
        <h1 className="header-1">
          {props.activeQuestion[`Q${props.question + 1}`]}
        </h1>
      </div>
      <div className="survey-response-answer-inner-container">
        {getOptionsTemplate(
          props.activeQuestion?.options,
          props.response,
          props.onClick,
          props.onChange
        )}
      </div>
      <div className="survey-response-tip-container">
        {props.showTip && (
          <QuestionTip
            questionType={props.activeQuestion?.question_type}
            onClick={props.setShowTip}
          />
        )}
      </div>
    </div>
  );
}
