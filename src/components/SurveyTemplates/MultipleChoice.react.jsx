import { useContext, useEffect } from "react";
import "./singleChoice.css";
import { AddQuestionContext } from "../../pages/Survey/QuestionContainer/QuestionContainer.react";
import closeIcon from "../../assets/images/survey/close@3x.png";
import { ButtonPrimaryOutlined } from "../../components/Buttons/Buttons";
import { useState } from "react";
import addIcon from "../../assets/images/survey/add-icon-blue.png";
import QuestionListModal from "../QuestionListModal/QuestionListModal";

export default function MultipleChoice() {
  const [showModal, setShowModal] = useState(false);
  const { edit, question, options, setQuestion, setOptions, questionValue } =
    useContext(AddQuestionContext);

  useEffect(() => {
    if (edit === false) {
      setQuestion("");
      setOptions([
        {
          name: "option1",
          placeholder: "Option 1",
          value: "",
        },
        {
          name: "option2",
          placeholder: "Option 2",
          value: "",
        },
      ]);
    }
  }, [questionValue, setQuestion, setOptions]);

  const handleOptionInput = (e) => {
    setOptions((p) => {
      let tmp_options = [...p];
      for (let option of tmp_options) {
        if (option.name === e.target.name) {
          option.value = e.target.value;
        }
      }
      return tmp_options;
    });
  };

  const handleQuestion = (e) => {
    setQuestion(e.target.value);
  };

  const addMoreOptions = () => {
    setOptions((p) => {
      let tmp_obj = {
        name: `option${options.length + 1}`,
        placeholder: `Option ${options.length + 1}`,
        value: "",
      };
      return [...p, tmp_obj];
    });
  };

  const handleRemove = (name) => {
    setOptions((p) => {
      let counter = 1;
      let tmp = p;
      let tmp_options = tmp.filter((option) => option.name !== name);
      for (let option of tmp_options) {
        option.name = `option${counter}`;
        option.placeholder = `Option ${counter}`;
        counter++;
      }
      return tmp_options;
    });
  };

  return (
    <div className="single-choice-container">
      <input
        className="single-choice-question-input header-2"
        type="text"
        value={question}
        placeholder="Type your Question here"
        onChange={handleQuestion}
      />
      <p
        style={{ visibility: question?.length < 10 ? "" : "hidden" }}
        className="create-survey-name-validation-text single-choice-question-validation-text"
      >
        Survey question should be atleast 10 characters long
      </p>
      <div className="single-choice-options-container">
        {options.map((option) => (
          <div key={option.name}>
            <p className="single-choice-input-placeholder label-1">
              {option.placeholder}
            </p>
            <div className="single-choice-input-close-container">
              <input
                value={option.value}
                type="text"
                className="single-input-option text-1"
                name={option.name}
                placeholder={option.placeholder}
                onChange={(e) => handleOptionInput(e)}
              />
              {options.length > 2 && (
                <img
                  src={closeIcon}
                  alt="close"
                  className="single-option-close-icon"
                  onClick={() => handleRemove(option.name)}
                />
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="single-choice-add-more-button single-choice-add-more-button">
        <ButtonPrimaryOutlined
          title="add more options"
          backgroundColor="blue-blue"
          outlined
          backImage={addIcon}
          onClick={addMoreOptions}
        />
        <div>
          <div className="question-list-button-container">
            <ButtonPrimaryOutlined
              title="show question list"
              backgroundColor="blue-blue"
              onClick={() => setShowModal(true)}
            />
          </div>
          <div className="question-list-modal-container">
            <QuestionListModal
              modal={showModal}
              setModal={() => setShowModal(false)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
