import { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import addIconInactive from "../../../assets/images/survey/add-icon-grey.png";
import addIcon from "../../../assets/images/survey/add-icon-white.png";
import arrow from "../../../assets/images/survey/right-arrow.png";
import { Loader } from "../../../components";
import { ButtonSecondary } from "../../../components/Buttons/Buttons";
import EditQuestionList from "../../../components/EditQuestionList/EditQuestionList";
import EditQuestionWrapper from "../../../components/EditQuestionWrapper/EditQuestionWrapper";
import { createOptions } from "../../../components/Survey/utilities/helpers";
import SurveyFormConfirmation from "../../../components/SurveyFormConfirmation/SurveyFormConfirmation";
import {
  editSurveyForm,
  getSurveyForm,
  postSurveyForm,
} from "../../../services/slices/surveySlice";
import "./EditTemplateQuestionContainer.css";


export default function EditTemplateQuestionContainer() {
  const { response_form, row_id, loading } = useSelector((state) => state.survey);
  const dispatch = useDispatch();
  const [form, setForm] = useState([]);
  const [activeQuestion, setActiveQuestion] = useState(null);
  const [counter, setCounter] = useState(0);
  const [loadingInner, setLoading] = useState(true);
  const [openConfirmation, setOpenConfirmation] = useState(false);
  const [active, setActive] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    dispatch(getSurveyForm({ survey_id: id }));
  }, [id])

  // console.log("-----activeQuestion-----", activeQuestion);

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
    setActiveQuestion(form[counter]);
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
      console.log("---i-----", i, "------", newArr);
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

  const editCounterQuestion = () => {
    setCounter((p) => p + 1);
  }

  const checkForActive = useCallback(() => {
    if (activeQuestion) {
      console.log("----activeQuestion-----", activeQuestion);
      if (activeQuestion?.[`Q${counter + 1}`]?.length <= 10) {
        setActive(false);
        return;
      }
      if (activeQuestion?.question_type === "single_choice" || activeQuestion?.question_type === "MCQ") {
        let op = activeQuestion?.options;
        if (!activeQuestion?.options) {
          op = {
            "option1": "",
            "option2": ""
          }
        }
        const hasInvalidValue = Object?.values(op)?.some(value => value === null || value === '');
        setActive(!hasInvalidValue);
        return;
      }
      setActive(true);
    }
  }, [activeQuestion?.options, activeQuestion?.[`Q${counter + 1}`]?.length, activeQuestion?.question_type]);

  useEffect(() => {
    checkForActive();
  }, [activeQuestion?.options, activeQuestion?.[`Q${counter + 1}`], checkForActive]);

  const createFormState = () => {
    if (form[form?.length - 1]?.["Q" + form?.length]) {
      let tmp = {};
      let tmp_surveyForm = [...form];
      tmp["Q" + (form?.length + 1)] = "";
      let surveyOptions = createOptions([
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
      tmp.options = surveyOptions;
      tmp.question_type = "single_choice";
      tmp.required = true;
      // tmp_surveyForm.push(tmp);
      tmp_surveyForm.splice(counter + 1, 0, tmp);
      let tmp_arr = [];
      for (let i = 0; i <= tmp_surveyForm.length - 1; i++) {
        let tmp_obj = {};
        let tmp_values = Object.values(tmp_surveyForm[i]);
        tmp_obj["Q" + (i + 1)] = tmp_values[0];
        if (
          tmp_surveyForm[i].question_type === "single_choice" ||
          tmp_surveyForm[i].question_type === "MCQ"
        ) {
          tmp_obj.options = tmp_surveyForm[i].options;
        }
        tmp_obj.question_type = tmp_surveyForm[i].question_type;
        tmp_obj.required = tmp_surveyForm[i].required;
        tmp_arr.push(tmp_obj);
      }
      dispatch(editSurveyForm(tmp_arr));
      setForm(tmp_arr)
      setCounter((p) => p + 1);
    }

  };

  const shareSurvey = () => {
    let a = [];
    let tmp_arr = []
    for (let i = 0; i <= form.length - 1; i++) {
      let tmp_obj = {};
      if (form[i]["Q" + (i + 1)]) {
        let tmp_values = Object.values(form[i]);
        tmp_obj["Q" + (i + 1)] = tmp_values[0];
        if (
          form[i].question_type === "single_choice" ||
          form[i].question_type === "MCQ"
        ) {
          tmp_obj.options = form[i].options;
        }
        tmp_obj.question_type = form[i].question_type;
        tmp_obj.required = form[i].required;
        tmp_arr.push(tmp_obj);
      }
    }
    console.log("----tmp_arr---", tmp_arr);
    dispatch(postSurveyForm({ survey_form: tmp_arr, row_id: id }));
    navigate("/survey/share_survey/" + id);
  }
  const saveSurvey = () => {
    let a = [];
    let tmp_arr = []
    for (let i = 0; i <= form.length - 1; i++) {
      let tmp_obj = {};
      if (form[i]["Q" + (i + 1)]) {
        let tmp_values = Object.values(form[i]);
        tmp_obj["Q" + (i + 1)] = tmp_values[0];
        if (
          form[i].question_type === "single_choice" ||
          form[i].question_type === "MCQ"
        ) {
          tmp_obj.options = form[i].options;
        }
        tmp_obj.question_type = form[i].question_type;
        tmp_obj.required = form[i].required;
        tmp_arr.push(tmp_obj);
      }
    }
    console.log("----tmp_arr---", tmp_arr);
    dispatch(postSurveyForm({ survey_form: tmp_arr, row_id: id })).then((res) => {
      if (res?.data?.status === 200) {
        toast.success("Survey save successfully.")
      }
    })
  }

  return (
    <>
      {loadingInner && <Loader />}
      {loading && <Loader />}
      {!loadingInner && (
        <div className="edit-question-container-main">
          {activeQuestion && <EditQuestionWrapper
            form={form}
            setForm={setForm}
            activeQuestion={activeQuestion}
            counter={counter}
            removeQuestion={removeQuestion}
            editQuestion={editQuestion}
          />}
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
          <div className="d-flex gap-2">
            {/* <ButtonSecondary
              title="back"
              backgroundColor="blue-blue"
              frontImage={arrow}
              disabled={counter === 0}
              onClick={() => setCounter((p) => p - 1)}
            /> */}
            <>
              <ButtonSecondary
                title="next"
                backgroundColor="blue-blue"
                frontImage={arrow}
                disabled={counter === form.length - 1 || !active}
                onClick={() => setCounter((p) => p + 1)}
              />
              <ButtonSecondary
                title="add new question"
                backgroundColor="blue-blue"
                disabled={!active}
                // disabled={counter !== form.length - 1 || !active}
                backImage={active ? addIcon : addIconInactive}
                onClick={createFormState}
              />
            </>

          </div>
        </div>
        <div className="d-flex gap-2">
          <div className="question-share-button-container">
            <ButtonSecondary
              title="save survey"
              backgroundColor="blue-blue"
              onClick={() => {
                saveSurvey();
              }}
            />
          </div>
          <div className="question-share-button-container">
            <ButtonSecondary
              title="share survey"
              backgroundColor="blue-blue"
              onClick={() => {
                shareSurvey()
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
}
