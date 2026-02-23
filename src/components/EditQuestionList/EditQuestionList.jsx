import clockImage from "../../assets/images/survey/undraw-season-change-f-99-v-2@3x.png";
import closeIcon from "../../assets/images/survey/mask@3x.png";
import { AiFillEdit } from "react-icons/ai";

export default function EditQuestionList(props) {
  return (
    <div
      className={`edit-question-list-container ${props.modal ? "edit-question-list-modal-container" : ""
        }`}
    >
      <div className="question-list-wrapper">
        <div className="question-list-header-container">
          <h5 className="question-list-header header-6">question list</h5>
        </div>
        <div className="question-list-container">
          {props.form ? null : (
            <p className="question-list-tip text-3">
              Questions asked will be visible here
            </p>
          )}

          {props.form.map((question, i) => {
            return (
              question["Q" + (i + 1)] && <div className="question-list-item" key={Math.random()}>
                <p className="question-list-item-text text-3">
                  {question["Q" + (i + 1)]}
                </p>
                <div className="d-flex flex-column gap-1 my-auto text-warning">

                  <AiFillEdit className='cursor-pointer' id={`edit_btn_${i}`} onClick={() => {
                    props.editQuestion(i);
                  }} />
                  <img
                    className="question-list-close-icon"
                    src={closeIcon}
                    alt="close icon"
                    onClick={() => {
                      props.removeQuestion(i);
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
