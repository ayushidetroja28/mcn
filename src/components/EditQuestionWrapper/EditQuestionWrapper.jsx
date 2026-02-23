import { useEffect, useState } from "react";
import dropDown from "../../assets/images/survey/clip-1346-copy-3@3x.png";
import "../../components/QuestionWrapper/questionWrapper.css";
import SingleChoice from "../EditTemplates/SingleChoice";
import { templates } from "../Survey/utilities/helpers";
import "./EditQuestionWrapper.css";
import { useDispatch } from "react-redux";
import { editSurveyForm } from "../../services/slices/surveySlice";
import ShortAnswer from "../EditTemplates/ShortAnswer";
import LongAnswer from "../EditTemplates/LongAnswer";
import StarRating from "../EditTemplates/StarRating";
import EmojiRating from "../EditTemplates/EmojiRating";
import YesNo from "../EditTemplates/YesNo";
import NumberRating from "../EditTemplates/NumberRating";

export default function EditQuestionWrapper(props) {
  const dispatch = useDispatch();
  const [templateName, setTemplateName] = useState(null);

  useEffect(() => {
    for (let i = 0; i < templates.length; i++) {
      if (props.activeQuestion.question_type === templates[i].value) {
        setTemplateName(templates[i].text);
      }
    }
  }, [props.activeQuestion]);

  const handleQuestionChange = (index, value) => {
    let tmp_arr = [...props.form];
    let tmp_question = { ...props.form[index] };
    tmp_question[`Q${index + 1}`] = value;
    tmp_arr[index] = tmp_question;
    dispatch(editSurveyForm(tmp_arr));
  };

  const handleOptionChange = (index, name, value) => {
    let tmp_arr = JSON.parse(JSON.stringify(props.form));
    let tmp_question = tmp_arr[index];

    tmp_question.options[name] = value;
    tmp_arr[index] = tmp_question;
    dispatch(editSurveyForm(tmp_arr));
    tmp_arr = "";
  };

  const handleRequired = (checked) => {
    let tmp_arr = [...props.form];
    let tmp_question = { ...props.form[props.counter] };
    tmp_question.required = checked;
    tmp_arr[props.counter] = tmp_question;
    dispatch(editSurveyForm(tmp_arr));
  };

  const handleQuestionType = (index) => {
    let tmp_arr = [...props.form];
    let tmp_question = { ...props.form[props.counter] };
    if (templates[index].value === "single_choice" || templates[index].value === "MCQ") {
      if (!tmp_question?.options) {
        tmp_question.options = {
          "option1": "",
          "option2": ""
        }
      }
    }
    tmp_question.question_type = templates[index].value;
    tmp_arr[props.counter] = tmp_question;
    dispatch(editSurveyForm(tmp_arr));
  };

  const addMoreOptions = (index) => {
    let tmp_arr = JSON.parse(JSON.stringify(props.form));
    let tmp_question = tmp_arr[props.counter];
    tmp_question.options[`option${index + 1}`] = "";
    tmp_arr[props.counter] = tmp_question;
    dispatch(editSurveyForm(tmp_arr));
    tmp_arr = "";
  };

  const removeOption = (index, options) => {
    let sliceStart = [...options].slice(0, index);
    let sliceEnd = [...options].slice(index + 1);
    let tmp_arr = [...sliceStart, ...sliceEnd];
    for (let i = 0; i < tmp_arr.length; i++) {
      tmp_arr[i].name = `option${i + 1}`;
      tmp_arr[i].placeholder = `Option ${i + 1}`;
    }
    let tmp_options = {};
    for (let option of tmp_arr) {
      tmp_options[option.name] = option.value;
    }
    let tmp_form = JSON.parse(JSON.stringify(props.form));
    let tmp_question = tmp_form[props.counter];
    tmp_question.options = tmp_options;
    dispatch(editSurveyForm(tmp_form));
    tmp_form = "";
  };

  const getTemplate = () => {
    if (
      props.activeQuestion.question_type === "single_choice" ||
      props.activeQuestion.question_type === "MCQ"
    ) {
      return (
        <SingleChoice
          question={props.activeQuestion[`Q${props.counter + 1}`]}
          options={props.activeQuestion.options}
          counter={props.counter}
          handleQuestionChange={handleQuestionChange}
          handleOptionChange={handleOptionChange}
          addMoreOptions={addMoreOptions}
          removeOption={removeOption}
          removeQuestion={props.removeQuestion}
          editQuestion={props.editQuestion}
          form={props.form}
        />
      );
    }
    if (props.activeQuestion.question_type === "short_answer") {
      return (
        <ShortAnswer
          question={props.activeQuestion[`Q${props.counter + 1}`]}
          counter={props.counter}
          handleQuestionChange={handleQuestionChange}
          removeQuestion={props.removeQuestion}
          editQuestion={props.editQuestion}
          form={props.form}
        />
      );
    }
    if (props.activeQuestion.question_type === "long_answer") {
      return (
        <LongAnswer
          question={props.activeQuestion[`Q${props.counter + 1}`]}
          counter={props.counter}
          handleQuestionChange={handleQuestionChange}
          removeQuestion={props.removeQuestion}
          editQuestion={props.editQuestion}
          form={props.form}
        />
      );
    }
    if (props.activeQuestion.question_type === "star_rating") {
      return (
        <StarRating
          question={props.activeQuestion[`Q${props.counter + 1}`]}
          counter={props.counter}
          handleQuestionChange={handleQuestionChange}
          removeQuestion={props.removeQuestion}
          editQuestion={props.editQuestion}
          form={props.form}
        />
      );
    }
    if (props.activeQuestion.question_type === "emoji_rating") {
      return (
        <EmojiRating
          question={props.activeQuestion[`Q${props.counter + 1}`]}
          counter={props.counter}
          handleQuestionChange={handleQuestionChange}
          removeQuestion={props.removeQuestion}
          editQuestion={props.editQuestion}
          form={props.form}
        />
      );
    }
    if (props.activeQuestion.question_type === "yes_no") {
      return (
        <YesNo
          question={props.activeQuestion[`Q${props.counter + 1}`]}
          counter={props.counter}
          handleQuestionChange={handleQuestionChange}
          removeQuestion={props.removeQuestion}
          editQuestion={props.editQuestion}
          form={props.form}
        />
      );
    }
    if (props.activeQuestion.question_type === "number_rating") {
      return (
        <NumberRating
          question={props.activeQuestion[`Q${props.counter + 1}`]}
          counter={props.counter}
          handleQuestionChange={handleQuestionChange}
          removeQuestion={props.removeQuestion}
          editQuestion={props.editQuestion}
          form={props.form}
        />
      );
    }
  };

  return (
    <div className="edit-question-wrapper-main">
      <div className="question-wrapper-main">
        <div className="question-wrapper-upper">
          <div>
            <p className="question-wrapper-text text-3">
              question {props.counter + 1}
            </p>
          </div>
          <div className="question-wrapper-toggle-selector">
            <div className="reqired-toggle-container">
              <p className="question-wrapper-text question-wrapper-required-text text-3">
                required
              </p>
              <label className="switch">
                <input
                  type="checkbox"
                  checked={props?.activeQuestion?.required}
                  onChange={(e) => handleRequired(e.target.checked)}
                />
                <span className="slider round"></span>
              </label>
            </div>
            <div className="template-selector-conatiner-main">
              <div className="template-selector-container">
                {templateName && (
                  <p className="template-selected-value text-1">
                    {templateName}
                  </p>
                )}
                <img
                  className="template-selection-drop-down-image"
                  src={dropDown}
                  alt="dummy"
                />
              </div>
              <div className="template-selector-options">
                {templates.map((template, index) => (
                  <p
                    key={template.text}
                    className="template-option"
                    onClick={() => handleQuestionType(index)}
                  >
                    {template.text}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="question-wrapper-lower">{getTemplate()}</div>
      </div>
    </div>
  );
}
