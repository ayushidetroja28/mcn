import { useContext, useEffect } from "react";
import "./emojiRating.css";
import { AddQuestionContext } from "../../pages/Survey/QuestionContainer/QuestionContainer.react";
import ImageAnswerBlock from "../ImageAnswerBlock/ImageAnswerBlock";
import { emojiRatingProps } from "../Survey/utilities/helpers";
import { ButtonPrimaryOutlined } from "../Buttons/Buttons";
import QuestionListModal from "../QuestionListModal/QuestionListModal";
import { useState } from "react";

export default function EmojiRating() {
  const [showModal, setShowModal] = useState(false);
  const { edit, question, setQuestion, questionValue, setOptions } =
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
  }, [questionValue, setOptions, setQuestion]);

  return (
    <div className="single-choice-container">
      <input
        className="single-choice-question-input header-2"
        type="text"
        placeholder="Type your Question here"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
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
