import ResponseBlock from "../ResponseBlock/ResponseBlock";
import UserNameBlock from "../UserNameBlock/UserNameBlock";
import "./ResponseContainer.css";

export default function ResponseContainer(props) {
  let shortAnswers = [];
  let longAnswers = [];
  let singleChoiceArr = [];
  let singleChoiceOpt = [];
  let multipleChoiceArr = [];
  let multipleChoiceOpt = [];
  let emojiRatingArr = [0, 0, 0, 0, 0];
  let startRatingArr = [0, 0, 0, 0, 0];
  let yesNoArr = [0, 0];
  let numberRatingArr = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

  if (props.questionType === "single_choice") {
    for (let option in props.options) {
      singleChoiceArr.push(0);
      singleChoiceOpt.push(props.options[option]);
    }
  }
  if (props.questionType === "MCQ") {
    for (let option in props.options) {
      multipleChoiceArr.push(0);
      multipleChoiceOpt.push(props.options[option]);
    }
  }

  props.userResponse.forEach((response) => {
    if (response?.survey_form?.[props.index]?.question_type === "short_answer") {
      shortAnswers.push(response?.survey_form?.[props.index]?.response);
    }
    if (response?.survey_form?.[props.index]?.question_type === "long_answer") {
      longAnswers.push(response?.survey_form?.[props.index]?.response);
    }
    if (response?.survey_form?.[props.index]?.question_type === "single_choice") {
      response?.survey_form?.[props.index]?.response?.forEach((tmpIndex) => {
        singleChoiceArr[tmpIndex]++;
      });
    }
    if (response?.survey_form?.[props.index]?.question_type === "MCQ") {
      response?.survey_form?.[props.index]?.response?.forEach((tmpIndex) => {
        multipleChoiceArr[tmpIndex]++;
      });
    }
    if (response?.survey_form?.[props.index]?.question_type === "emoji_rating") {
      response?.survey_form?.[props.index]?.response?.forEach((tmpIndex) => {
        emojiRatingArr[tmpIndex]++;
      });
    }
    if (response?.survey_form?.[props.index]?.question_type === "yes_no") {
      response?.survey_form?.[props.index]?.response?.forEach((tmpIndex) => {
        yesNoArr[tmpIndex]++;
      });
    }
    if (response?.survey_form?.[props.index]?.question_type === "star_rating") {
      response?.survey_form?.[props.index]?.response?.forEach((tmpIndex) => {
        startRatingArr[tmpIndex]++;
      });
    }
    if (response?.survey_form?.[props.index]?.question_type === "number_rating") {
      response?.survey_form?.[props.index]?.response?.forEach((tmpIndex) => {
        numberRatingArr[tmpIndex]++;
      });
    }
  });

  return (
    <div className="response-container-wrapper">
      <h1 className="text-3 response-container-question-text">{`Question ${props.index + 1
        }`}</h1>
      <h1 className="header-1">{props.question}</h1>
      <div className="response-container-response-block">
        <ResponseBlock
          questionType={props.questionType}
          shortAnswers={shortAnswers}
          longAnswers={longAnswers}
          singleChoiceArr={singleChoiceArr}
          singleChoiceOpt={singleChoiceOpt}
          multipleChoiceArr={multipleChoiceArr}
          multipleChoiceOpt={multipleChoiceOpt}
          emojiRatingArr={emojiRatingArr}
          startRatingArr={startRatingArr}
          yesNoArr={yesNoArr}
          numberRatingArr={numberRatingArr}
        />
        <UserNameBlock
          userResponse={props.userResponse}
          numberOfResponses={props.userResponse.length}
        />
      </div>
    </div>
  );
}
