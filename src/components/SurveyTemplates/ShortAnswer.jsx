import { useContext, useEffect } from "react";
import "./singleChoice.css";
import { AddQuestionContext } from "../../pages/Survey/QuestionContainer/QuestionContainer.react";
import { ButtonPrimaryOutlined } from "../Buttons/Buttons";
import QuestionListModal from "../QuestionListModal/QuestionListModal";
import { useState } from "react";

export default function ShortAnswer() {
  const [showModal, setShowModal] = useState(false);
  const { edit, question, setQuestion, setOptions, questionValue } =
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

  const handleQuestion = (e) => {
    setQuestion(e.target.value);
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
      <div>
        <div className="question-list-button-container question-list-star-rating-container">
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
  );
}
