import AnswerBlock from "../AnswerBlock/AnswerBlock";
// import ImageAnswerBlock from "../ImageAnswerBlock/ImageAnswerBlock";
// import NumberAnswer from "../NumberAnswer/NumberAnswer";
import { useDispatch, useSelector } from "react-redux";
import "./TrainingTestWrapper.css";
import TrainingAnswerBlock from "../TrainingAnswerBlock/TrainingAnswerBlock";

export default function TrainingTestWrapper(props) {
  // const { next_array } = useSelector(
  //   (state) => state.test
  // );
  let dispatch = useDispatch();
  // console.log("---props--", props);

  const getQuestionType = (questionType) => {
    if (questionType === "Single Choice") {
      return "Single choice question";
    }
    if (questionType === "Multiple Choice") {
      return "Multiple choice question";
    }
  };

  const getOptionsTemplate = (
    optionsString,
    user_answer,
    onClick,
  ) => {
    // console.log("-----user_answer-----", user_answer);
    let jsx;
    let options = JSON.parse(optionsString);
    if (
      props.activeQuestion.question_type === "Single Choice" ||
      props.activeQuestion.question_type === "Multiple Choice"
    ) {
      let optionArr = [];
      for (let option in options) {
        optionArr.push(options[option]);
      }
      jsx = optionArr.map((option, index) => (
        <TrainingAnswerBlock
          option={option}
          selected={user_answer?.includes(index)}
          index={index}
          key={index}
          // onClick={next_array[props.question] ? () => { } : onClick}
          onClick={onClick}
        />
      ));
    }
    return jsx;
  };

  return (
    <div className="take-training-test-wrapper-container">
      <div className="take-training-test-wrapper-question-container">
        <div className="take-test-header-question-container">
          <div className="take-test-header-container">
            <h1 className="text-3 survey-response-question">{`Question ${props.question + 1
              } - `}</h1>
            <h1 className="text-3 survey-response-question survey-response-question-type">
              {getQuestionType(props.activeQuestion?.question_type)}
            </h1>
          </div>
          <div className="take-test-header-wrapper">
            {(
              <div className="take-test-question-header-container">
                <h1 className="header-2 take-test-question">
                  {props.activeQuestion?.question}
                </h1>
              </div>
            )}

          </div>
        </div>
        <div
          className={`training-response-answer-inner-container training-response-answer-inner-container`}
        >
          {props.activeQuestion?.options && getOptionsTemplate(
            props.activeQuestion.options,
            props.user_answer,
            props.onClick,
          )}
        </div>
      </div>
    </div>
  );
}
