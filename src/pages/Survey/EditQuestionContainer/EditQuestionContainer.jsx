import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import arrow from "../../../assets/images/survey/right-arrow.png";
import { Loader } from "../../../components";
import { ButtonSecondary } from "../../../components/Buttons/Buttons";
import EditQuestionList from "../../../components/EditQuestionList/EditQuestionList";
import EditQuestionWrapper from "../../../components/EditQuestionWrapper/EditQuestionWrapper";
import SurveyFormConfirmation from "../../../components/SurveyFormConfirmation/SurveyFormConfirmation";
import {
  editSurveyForm,
  getSurveyForm,
  postSurveyForm,
} from "../../../services/slices/surveySlice";
import "./EditQuestionContainer.css";
import { toast } from "react-toastify";

export default function EditQuestionContainer() {
  const { response_form, row_id } = useSelector((state) => state.survey);
  const dispatch = useDispatch();
  const [form, setForm] = useState([]);
  const [activeQuestion, setActiveQuestion] = useState(null);
  const [counter, setCounter] = useState(0);
  const [loading, setLoading] = useState(true);
  const [openConfirmation, setOpenConfirmation] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    dispatch(getSurveyForm({ survey_id: id }));
  }, [id])

  useEffect(() => {
    if (response_form?.length) {
      setForm(response_form);
      setActiveQuestion(response_form[counter]);
    }
  }, [response_form]);

  useEffect(() => {
    if (form.length) {
      setLoading(false);
    }
  }, [form]);

  useEffect(() => {
    // if (counter) {
    setActiveQuestion(response_form[counter]);
    // }
  }, [counter]);

  const removeQuestion = (index) => {
    let tmp_form = JSON.parse(JSON.stringify(form));
    let sliceStart = tmp_form.slice(0, index);
    let sliceEnd = tmp_form.slice(index + 1);
    let newArr = [...sliceStart, ...sliceEnd];
    let tmp_arr = [];
    for (let i = 0; i <= newArr.length - 1; i++) {
      let tmp_obj = {};
      let tmp_values = Object.values(newArr[i]);
      tmp_obj["Q" + (i + 1)] = tmp_values[0];
      if (
        newArr[i].question_type === "single_choice" ||
        newArr[i].question_type === "MCQ"
      ) {
        tmp_obj.options = newArr[i].options;
      }
      tmp_obj.question_type = newArr[i].question_type;
      tmp_obj.required = newArr[i].required;
      tmp_arr.push(tmp_obj);
    }
    dispatch(editSurveyForm(tmp_arr));
    tmp_form = "";
  };

  const editQuestion = (index) => {
    setCounter(index);
  }

  return (
    <>
      {loading && <Loader />}
      {!loading && (
        <div className="edit-question-container-main">
          <EditQuestionWrapper
            form={form}
            setForm={setForm}
            activeQuestion={activeQuestion}
            counter={counter}
            removeQuestion={removeQuestion}
            editQuestion={editQuestion}
          />
          <EditQuestionList form={form} removeQuestion={removeQuestion} editQuestion={editQuestion} />
        </div>
      )}
      {openConfirmation && (
        <div className="editquestion-share-form-confirmation-modal-container">
          <SurveyFormConfirmation
            header="Survey form saved"
            onClick={() => setOpenConfirmation(false)}
            redirect={() => navigate("/survey")}
          />
        </div>
      )}
      <div className="question-container-footer edit-question-container-footer">
        <div className="question-next-button-container">
          <ButtonSecondary
            title="next"
            backgroundColor="blue-blue"
            frontImage={arrow}
            disabled={counter === form.length - 1}
            onClick={() => setCounter((p) => p + 1)}
          />
        </div>
        <div className="question-share-button-container">
          <ButtonSecondary
            title="save survey"
            backgroundColor="blue-blue"
            onClick={() => {
              dispatch(
                postSurveyForm({ survey_form: response_form, row_id: id })
              ).then((res) => {
                if (res?.data?.status === 200) {
                  toast.success("Survey save successfully.")
                  setOpenConfirmation(true);
                }
              });
            }}
          />
        </div>
      </div>
    </>
  );
}
