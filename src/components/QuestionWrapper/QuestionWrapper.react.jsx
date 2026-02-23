import { useContext, useEffect, useState } from "react";
import { templateSchema, templates } from "../Survey/utilities/helpers";
import { AddQuestionContext } from "../../pages/Survey/QuestionContainer/QuestionContainer.react";
import dropDown from "../../assets/images/survey/clip-1346-copy-3@3x.png"
import "./questionWrapper.css";

export default function QuestionWrapper({ edit, activeQuestion }) {
  const [template, setTemplate] = useState(templates[0]);
  const [currentTemplate, setCurrentTemplate] = useState(templateSchema[0]);
  const { questionValue, setQuestionType, checked, setChecked } = useContext(AddQuestionContext);

  useEffect(() => {
    setQuestionType(template.value);
  }, [template, setQuestionType]);

  const handleClick = (index) => {
    setTemplate(templates[index]);
    setCurrentTemplate(templateSchema[index]);
  };

  useEffect(() => {
    if (edit === true) {
      setTemplate(templates[activeQuestion]);
      setCurrentTemplate(templateSchema[activeQuestion]);
    }
  }, [edit, activeQuestion])

  return (
    <div className="question-wrapper-main">
      <div className="question-wrapper-upper">
        <div>
          <p className="question-wrapper-text text-3">
            question {questionValue}
          </p>
        </div>
        <div className="question-wrapper-toggle-selector">
          <div className="reqired-toggle-container">
            <p className="question-wrapper-text question-wrapper-required-text text-3">
              required
            </p>
            <label className="switch">
              <input type="checkbox" checked={checked} onChange={(e) => setChecked(e.target.checked)} />
              <span className="slider round"></span>
            </label>
          </div>
          <div className="template-selector-conatiner-main">
            <div className="template-selector-container">
              <p className="template-selected-value text-1">{template.text}</p>
              <img className="template-selection-drop-down-image" src={dropDown} alt="dummy" />
            </div>
            <div className="template-selector-options">
              {templates.map((template, index) => (
                <p
                  key={template.text}
                  className="template-option"
                  onClick={() => handleClick(index)}
                >
                  {template.text}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="question-wrapper-lower">{currentTemplate}</div>
    </div>
  );
}
