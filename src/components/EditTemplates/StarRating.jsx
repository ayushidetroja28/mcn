import { useState } from "react";
import { ButtonPrimaryOutlined } from "../Buttons/Buttons";
import ImageAnswerBlock from "../ImageAnswerBlock/ImageAnswerBlock";
import EditQuestionListModal from "../QuestionListModal/EditQuestionListModal";
import { starRatingProps } from "../Survey/utilities/helpers";
import { useEffect } from "react";

export default function StarRating({
  question,
  counter,
  handleQuestionChange,
  form,
  removeQuestion,
  editQuestion
}) {
  const [showModal, setShowModal] = useState(false);


  return (
    <div className="single-choice-container">
      <input
        className="single-choice-question-input header-2"
        type="text"
        placeholder="Type your Question here"
        value={question}
        onChange={(e) => handleQuestionChange(counter, e.target.value)}
      />
      <p
        style={{ visibility: question?.length < 10 ? "" : "hidden" }}
        className="create-survey-name-validation-text single-choice-question-validation-text"
      >
        Survey question should be atleast 10 characters long
      </p>
      <div className="emoji-container">
        <ImageAnswerBlock data={starRatingProps} disabled />
      </div>
      <div>
        <div className="question-list-button-container question-list-button-star-rating-container">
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
