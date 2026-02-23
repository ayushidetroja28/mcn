import { useContext } from "react";
import "./questionList.css";
import { AddQuestionContext } from "../../pages/Survey/QuestionContainer/QuestionContainer.react";
import clockImage from "../../assets/images/survey/undraw-season-change-f-99-v-2@3x.png";
import closeIcon from "../../assets/images/survey/mask@3x.png";
import { useDispatch, useSelector } from "react-redux";
import { createForm } from "../../services/slices/surveySlice";
import { AiFillEdit } from "react-icons/ai";

export default function QuestionList(props) {
  // const { surveyForm } = useContext(SurveyContext);
  const { setQuestionValue } = useContext(AddQuestionContext);
  const dispatch = useDispatch()
  const { survey_form } = useSelector((state) => state.survey);

  const removeQuestion = (question, i) => {
    // let qRemoved = i + 1;
    let tmp = [...survey_form]
    let tmp_arr = []
    let newArr = tmp.filter((q) => {
      return q["Q" + (i + 1)] === question["Q" + (i + 1)];
    });
    for (let i = 0; i <= newArr.length - 1; i++) {
      let tmp_obj = {}
      let tmp_values = Object.values(newArr[i])
      tmp_obj["Q" + (i + 1)] = tmp_values[0]
      if (newArr[i].question_type === "single_choice" || newArr[i].question_type === "MCQ") {
        tmp_obj.options = newArr[i].options;
      }
      tmp_obj.question_type = newArr[i].question_type
      tmp_obj.required = newArr[i].required
      tmp_arr.push(tmp_obj)
    }
    dispatch(
      createForm({
        survey_form: tmp_arr,
      })
    );
  };

  const editQuestion = (index) => {
    props.setActiveQuestion(index);
    props.setEdit(true);
  }

  return (
    <div className={`question-list-wrapper ${props.modal ? "question-list-modal-wrapper" : ""}`}>
      <div className="question-list-header-container">
        <h5 className="question-list-header header-6">question list</h5>
      </div>
      <div className="question-list-container">
        {survey_form.length ? null : (
          <p className="question-list-tip text-3">
            Questions asked will be visible here
          </p>
        )}
        {survey_form.length ? (
          survey_form.map((question, i) => {
            return (
              <div className="question-list-item" key={Math.random()}>
                <p className="question-list-item-text text-3">
                  {question["Q" + (i + 1)]}
                </p>

                <div className="d-flex flex-column gap-1 text-warning my-auto">

                  <AiFillEdit className="cursor-pointer" id={`edit_btn_${i}`} onClick={() => {
                    editQuestion(i);
                  }} />
                  <img
                    className="question-list-close-icon"
                    src={closeIcon}
                    alt="dummy"
                    onClick={() => {
                      removeQuestion(question["Q" + (i + 1)], i);
                      setQuestionValue((p) => p - 1);
                    }}
                  />
                </div>
              </div>
            );
          })
        ) : (
          <div className="question-list-image-container">
            <img
              className="question-list-girl-clock"
              src={clockImage}
              alt="dummy"
            />
          </div>
        )}
      </div>
    </div>
  );
}
