import { useState } from "react";
import { ButtonPrimaryOutlined } from "../Buttons/Buttons";
import EditQuestionListModal from "../QuestionListModal/EditQuestionListModal";

export default function ShortAnswer({
  question,
  counter,
  handleQuestionChange,
  form,
  removeQuestion,
  editQuestion,
}) {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="single-choice-container">
      <input
        className="single-choice-question-input header-2"
        type="text"
        value={question}
        placeholder="Type your Question here"
        onChange={(e) => handleQuestionChange(counter, e.target.value)}
      />
      <p
        style={{ visibility: question?.length < 10 ? "" : "hidden" }}
        className="create-survey-name-validation-text single-choice-question-validation-text"
      >
        Survey question should be atleast 10 characters long
      </p>
      <div>
        <div className="question-list-button-container">
          <ButtonPrimaryOutlined
            title="show question list"
            backgroundColor="blue-blue"
            onClick={() => setShowModal(true)}
          />
        </div>
        <div className="question-list-modal-container">
          <EditQuestionListModal
            form={form}
            removeQuestion={removeQuestion}
            editQuestion={editQuestion}
            modal={showModal}
            setModal={() => setShowModal(false)}
          />
        </div>
      </div>
    </div>
  );
}
