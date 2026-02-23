import { useEffect } from "react";
import closeIcon from "../../assets/images/survey/close@3x.png";
import { ButtonPrimaryOutlined } from "../../components/Buttons/Buttons";
import addIcon from "../../assets/images/survey/add-icon-blue.png";
import { useState } from "react";
import EditQuestionListModal from "../QuestionListModal/EditQuestionListModal";

export default function SingleChoice({
  question,
  options,
  counter,
  handleQuestionChange,
  handleOptionChange,
  addMoreOptions,
  removeOption,
  removeQuestion,
  editQuestion,
  form,
}) {
  const [editOptions, setEditOptions] = useState([]);
  const [editingQuestion, setEditingQuestion] = useState(question);
  const [processing, setProcessing] = useState(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    let tmp_opt = {
      name: "",
      placeholder: "",
      value: "",
    };
    let tmp_arr = [];
    if (options) {
      let keys = Object.keys(options);
      let values = Object.values(options);
      for (let i = 0; i < keys.length; i++) {
        let tmp = { ...tmp_opt };
        tmp.name = keys[i];
        tmp.placeholder = `Option ${i + 1}`;
        tmp.value = values[i];
        tmp_arr.push(tmp);
      }
    } else {
      tmp_arr = [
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
      ]
    }
    setEditOptions(tmp_arr);
    setProcessing(false);
  }, [options]);

  useEffect(() => {
    setEditingQuestion(question);
  }, [question]);

  return (
    <>
      {!processing && (
        <div className="single-choice-container">
          <input
            className="single-choice-question-input header-2"
            type="text"
            value={editingQuestion}
            placeholder="Type your Question here"
            onChange={(e) => handleQuestionChange(counter, e.target.value)}
          />
          <p
            style={{ visibility: editingQuestion?.length < 10 ? "" : "hidden" }}
            className="create-survey-name-validation-text single-choice-question-validation-text"
          >
            Survey question should be atleast 10 characters long
          </p>
          <div className="single-choice-options-container">
            {editOptions.map((option, index) => (
              <div
                className="single-choice-input-close-container"
                key={option.name}
              >
                <input
                  value={option.value}
                  type="text"
                  className="single-input-option text-1"
                  name={option.name}
                  placeholder={option.placeholder}
                  onChange={(e) =>
                    handleOptionChange(counter, option.name, e.target.value)
                  }
                />
                {editOptions.length > 2 && (
                  <img
                    src={closeIcon}
                    alt="close"
                    className="single-option-close-icon"
                    onClick={() => removeOption(index, editOptions)}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="single-choice-add-more-button single-choice-add-more-button">
            <ButtonPrimaryOutlined
              title="add more options"
              backgroundColor="blue-blue"
              outlined
              backImage={addIcon}
              onClick={() => addMoreOptions(editOptions.length)}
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
        </div>
      )}
    </>
  );
}
