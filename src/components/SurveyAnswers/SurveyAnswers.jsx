import AnswerBlock from "../AnswerBlock/AnswerBlock";
import ImageAnswerBlock from "../ImageAnswerBlock/ImageAnswerBlock";
import InputAnswer from "../InputAnswer/InputAnswer";
import NumberAnswer from "../NumberAnswer/NumberAnswer";
import {
  emojiRatingProps,
  starRatingProps,
  yesNoProps,
} from "../Survey/utilities/helpers";
import "./SurveyAnswers.css";

export default function SurveyAnswers(props) {
  const getTemplate = () => {
    let jsx;
    if (
      props.question_type === "single_choice" ||
      props.question_type === "MCQ"
    ) {
      let optionArr = [];
      for (let option in props.options) {
        optionArr.push(props.options[option]);
      }
      jsx = optionArr.map((option, index) => (
        <AnswerBlock
          disabled
          option={option}
          selected={props.response?.includes(index)}
          key={index}
        />
      ));
    }
    if (props.question_type === "emoji_rating") {
      jsx = (
        <ImageAnswerBlock
          showCase
          data={emojiRatingProps}
          selected={props.response}
          disabled
        />
      );
    }
    if (props.question_type === "star_rating") {
      jsx = (
        <ImageAnswerBlock
          showCase
          data={starRatingProps}
          selected={props.response}
          disabled
        />
      );
    }
    if (props.question_type === "yes_no") {
      jsx = (
        <ImageAnswerBlock
          showCase
          data={yesNoProps}
          selected={props.response}
          disabled
        />
      );
    }
    if (props.question_type === "number_rating") {
      jsx = <NumberAnswer response={props.response} disabled />;
    }
    if (
      props.question_type === "short_answer" ||
      props.question_type === "long_answer"
    ) {
      jsx = (
        <InputAnswer
          response={props.response}
          disabled
          questionType={props.question_type}
        />
      );
    }
    return jsx;
  };

  // console.log(props);
  return (
    <div className="survey-response-answer-container">
      <div className="survey-response-header-question-container">
        <h1 className="text-3 survey-response-question">{`Question ${props.index}`}</h1>
        <h1 className="header-1">{props.question}</h1>
      </div>
      <div className="survey-response-answer-inner-container">
        {getTemplate()}
      </div>
    </div>
  );
}
