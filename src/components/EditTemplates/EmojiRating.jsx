import { useState } from "react";
import ImageAnswerBlock from "../ImageAnswerBlock/ImageAnswerBlock";
import { emojiRatingProps } from "../Survey/utilities/helpers";
import EditQuestionListModal from "../QuestionListModal/EditQuestionListModal";
import { ButtonPrimaryOutlined } from "../Buttons/Buttons";

export default function EmojiRating({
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
        <ImageAnswerBlock data={emojiRatingProps} disabled />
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
