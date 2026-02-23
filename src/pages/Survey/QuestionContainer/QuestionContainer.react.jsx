import QuestionList from "../../../components/QuestionList/QuestionList.react";
import QuestionWrapper from "../../../components/QuestionWrapper/QuestionWrapper.react";
import "./questionContainer.css";
import { createContext, useCallback, useEffect, useRef, useState } from "react";
import { createOptions } from "../../../components/Survey/utilities/helpers";
import ShareFormModal from "../../../components/ShareFormModal/ShareFormModal";
import { ButtonSecondary } from "../../../components/Buttons/Buttons";
import { useNavigate, useParams } from "react-router-dom";
import SurveyFormConfirmation from "../../../components/SurveyFormConfirmation/SurveyFormConfirmation";
import addIcon from "../../../assets/images/survey/add-icon-white.png";
import addIconInactive from "../../../assets/images/survey/add-icon-grey.png";
import { useDispatch, useSelector } from "react-redux";
import {
  createForm,
  getSurveyForm,
  postSurveyForm,
  shareSurvey,
} from "../../../services/slices/surveySlice";
import questionList from "../../../assets/images/survey/assignment-white.png";
import QuestionListModal from "../../../components/QuestionListModal/QuestionListModal";
import { toast } from "react-toastify";
import { Loader } from "../../../components";

export const AddQuestionContext = createContext();
export default function QuestionContainer() {
  const [activeQuestion, setActiveQuestion] = useState(null);
  const [edit, setEdit] = useState(false);
  const [active, setActive] = useState(false);
  const [questionValue, setQuestionValue] = useState(1);
  const [checked, setChecked] = useState(true);
  const [question, setQuestion] = useState("");
  const [questionType, setQuestionType] = useState("single_choice");
  const [options, setOptions] = useState([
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
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { survey_form, row_id, loading } = useSelector((state) => state.survey);
  const { id } = useParams();

  useEffect(() => {
    dispatch(getSurveyForm({ survey_id: id }));
  }, [id])

  const checkForActive = useCallback(() => {
    if (question.length <= 5) {
      setActive(false);
      return;
    }
    if (questionType === "single_choice" || questionType === "MCQ") {
      for (let option of options) {
        if (!option.value) {
          setActive(false);
          return;
        }
      }
    }
    setActive(true);
  }, [options, question.length, questionType]);

  useEffect(() => {
    checkForActive();
  }, [options, question, checkForActive]);

  // console.log("----options----", options);
  // console.log("----question----", question);
  // console.log("----questionType----", questionType);

  useEffect(() => {
    if (edit === true) {
      let index = activeQuestion;
      let tmp_surveyForm = [...survey_form];
      setQuestion(tmp_surveyForm[index]?.["Q" + (activeQuestion + 1)]);
      setQuestionValue(activeQuestion + 1);
      setQuestionType(tmp_surveyForm[index]?.question_type);
      setChecked(tmp_surveyForm[index]?.required);
      if (tmp_surveyForm[index]?.question_type === "single_choice" || tmp_surveyForm[index]?.question_type === "MCQ") {
        const output = Object.keys(tmp_surveyForm[index]?.options).map((key, i) => {
          return {
            name: key,
            placeholder: "Option " + (i + 1),
            value: tmp_surveyForm?.[index]?.options?.[key] || "",
          };
        });
        // console.log("----output----", output);

        setOptions(output);
      }
    }
  }, [edit, activeQuestion])

  const createFormState = () => {
    let tmp = {};
    let tmp_surveyForm = [...survey_form];
    tmp["Q" + questionValue] = question;
    if (questionType === "single_choice" || questionType === "MCQ") {
      let surveyOptions = createOptions(options);
      tmp.options = surveyOptions;
    }
    tmp.question_type = questionType;
    tmp.required = checked;
    tmp_surveyForm.push(tmp);
    dispatch(
      createForm({
        survey_form: tmp_surveyForm,
      })
    );
    setQuestionValue((p) => p + 1);
    setChecked(true);
  };
  const editFormState = () => {
    let tmp_surveyForm = JSON.parse(JSON.stringify(survey_form));
    tmp_surveyForm[activeQuestion]["Q" + questionValue] = question;
    if (questionType === "single_choice" || questionType === "MCQ") {
      let surveyOptions = createOptions(options);
      tmp_surveyForm[activeQuestion].options = surveyOptions;
    }
    tmp_surveyForm[activeQuestion].question_type = questionType;
    tmp_surveyForm[activeQuestion].required = checked;
    dispatch(
      createForm({
        survey_form: tmp_surveyForm,
      })
    );
    setQuestionValue(tmp_surveyForm?.length + 1);
    setChecked(true);
    setEdit(false);
  };

  const postSurvey = () => {
    console.log(active);
    if (active) {
      let tmp = {};
      let tmp_surveyForm = [...survey_form];
      tmp["Q" + questionValue] = question;
      if (questionType === "single_choice" || questionType === "MCQ") {
        let surveyOptions = createOptions(options);
        tmp.options = surveyOptions;
      }
      tmp.question_type = questionType;
      tmp.required = checked;
      tmp_surveyForm.push(tmp);
      dispatch(
        createForm({
          survey_form: tmp_surveyForm,
        })
      ).then(() => {
        setQuestionValue((p) => p + 1);
        setChecked(true);
        dispatch(postSurveyForm({ survey_form: tmp_surveyForm, row_id: id }));
        navigate("/survey/share_survey/" + id);
      });
    } else {
      dispatch(postSurveyForm({ survey_form, row_id: id }));
      navigate("/survey/share_survey/" + id);
    }
  };
  const saveSurvey = () => {
    console.log(active);
    if (active) {
      let tmp = {};
      let tmp_surveyForm = [...survey_form];
      tmp["Q" + questionValue] = question;
      if (questionType === "single_choice" || questionType === "MCQ") {
        let surveyOptions = createOptions(options);
        tmp.options = surveyOptions;
      }
      tmp.question_type = questionType;
      tmp.required = checked;
      tmp_surveyForm.push(tmp);
      dispatch(
        createForm({
          survey_form: tmp_surveyForm,
        })
      ).then(() => {
        setQuestionValue((p) => p + 1);
        setChecked(true);
        dispatch(postSurveyForm({ survey_form: tmp_surveyForm, row_id: id })).then((res) => {
          if (res?.data?.status === 200) {
            toast.success("Survey save successfully.")
          }

        })
      });
    } else {
      dispatch(postSurveyForm({ survey_form, row_id: id })).then((res) => {
        if (res?.data?.status === 200) {
          toast.success("Survey save successfully.")
        }
      })
    }
  };

  return (
    <div className="question-container-main">
      {loading && <Loader />}
      {/* {openModal && (
        <ShareFormModal
          closeModal={setOpenModal}
          onShare={(surveyName, row_id, names) =>
            handleShareSurvey(surveyName, row_id, names)
          }
        />
      )}
      {openSentModal && (
        <SurveyFormConfirmation
          header="Servey Sent Successfully"
          text="Your Servey sent successfully to your selected connections"
          onClick={setOpenSentModal}
        />
      )} */}
      <div className="question-container-center">
        <AddQuestionContext.Provider
          value={{
            edit,
            questionValue,
            question,
            options,
            checked,
            setEdit,
            setQuestion,
            setOptions,
            setQuestionType,
            setQuestionValue,
            setChecked,
          }}
        >
          <div className="question-wrapper-container">
            <QuestionWrapper edit={edit} activeQuestion={activeQuestion} />
          </div>
          <div className="question-list-container">
            <QuestionList setActiveQuestion={setActiveQuestion} setEdit={setEdit} />
          </div>
        </AddQuestionContext.Provider>
      </div>
      <div className="question-container-footer">
        <div className="question-next-button-container">
          {edit ? <>
            <ButtonSecondary
              title="edit question"
              backgroundColor="blue-blue"
              disabled={!active}
              // backImage={active ? addIcon : addIconInactive}
              onClick={editFormState}
            />
          </> : <ButtonSecondary
            title="add question"
            backgroundColor="blue-blue"
            disabled={!active}
            backImage={active ? addIcon : addIconInactive}
            onClick={createFormState}
          />}
        </div>
        <div className="d-flex gap-2">
          <div className="question-share-button-container">
            <ButtonSecondary
              title="save survey"
              disabled={!survey_form.length}
              backgroundColor="blue-blue"
              onClick={() => {
                saveSurvey();
              }}
            />
          </div>
          <div className="question-share-button-container">
            <ButtonSecondary
              title="share survey"
              disabled={!survey_form.length}
              backgroundColor="blue-blue"
              onClick={() => {
                postSurvey();
              }}
            />
          </div>

        </div>
      </div>
    </div>
  );
}
