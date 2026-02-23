import { useEffect, useState } from "react";
import TakeSurveyWrapper from "../../../components/TakeSurveyWrapper/TakeSurveyWrapper";
import AttemptedQuestion from "../../../components/AttemptedQuestions/AttemptedQuestions";
import QuestionCriteria from "../../../components/QuestionCriteria/QuestionCriteria";
import SurveyFormConfirmation from "../../../components/SurveyFormConfirmation/SurveyFormConfirmation";
import SurveyFooter from "../../../components/SurveyFooter/SurveyFooter";
import { useDispatch, useSelector } from "react-redux";
import "./TakeSurvey.css";
import { getSurveyForm, submitSurveyResponse } from "../../../services/slices/surveySlice";
import { useNavigate, useParams } from "react-router-dom";
import TestResultModal from "../../../components/Modal/TestResultsModal";
import { Loader } from "../../../components";

export default function TakeSurvey() {
  const { response_form, response_survey_name } =
    useSelector((state) => state.survey);
  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);
  const [counter, setCounter] = useState(0);
  const [form, setForm] = useState([]);
  const [activeQuestion, setActiveQuestion] = useState(form?.[counter]);
  const [attemptedQuestion, setAttemptedQuestion] = useState(0);
  const [showTip, setShowTip] = useState(true);
  const [requiredModal, setRequiredModal] = useState(false);
  const [loader, setLoader] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  let { id } = useParams();

  let response_survey_id = window.atob(id).split(",")[1];
  let survey_id = window.atob(id).split(",")[0];

  useEffect(() => {
    if (survey_id) {
      dispatch(getSurveyForm({ survey_id: survey_id }))
    }
  }, [survey_id])
  const handleClick = (index) => {
    setShowTip(false);
    if (
      activeQuestion.question_type === "single_choice" ||
      activeQuestion.question_type === "emoji_rating" ||
      activeQuestion.question_type === "star_rating" ||
      activeQuestion.question_type === "yes_no" ||
      activeQuestion.question_type === "number_rating"
    ) {
      setForm((p) => {
        let tmp = [...p];
        tmp[counter].response = [index];
        return tmp;
      });
    }
    if (activeQuestion.question_type === "MCQ") {
      setForm((p) => {
        let tmp = [...p];
        if (tmp[counter].response) {
          if (tmp[counter].response.includes(index)) {
            let tmpresponse = tmp[counter].response.filter(
              (data) => data !== index
            );
            tmp[counter].response = tmpresponse;
            return tmp;
          }
          if (!tmp[counter].response.includes(index)) {
            tmp[counter].response.push(index);
          }
        } else {
          tmp[counter].response = [index];
        }
        return tmp;
      });
    }
  };

  useEffect(() => {
    setActiveQuestion(form?.[counter]);
  }, [counter, form]);

  useEffect(() => {
    setForm(JSON.parse(JSON.stringify(response_form)));
    setActiveQuestion(response_form?.[counter]);
    setLoading(false);
  }, [response_form]);

  const handleChange = (response) => {
    setShowTip(false);
    setForm((p) => {
      let tmp = [...p];
      tmp[counter].response = response;
      return tmp;
    });
  };

  const increment = (index) => {
    setCounter(index);
    if (index > attemptedQuestion) {
      setAttemptedQuestion(index);
    }
  };

  const handleNextClick = (index) => {
    if (counter === form.length - 1) {
      setLoader(true);
      dispatch(
        submitSurveyResponse({
          survey_form_response: form,
          row_id: response_survey_id,
        })
      ).then(() => {
        setOpenModal(true);
        setLoader(false);
        setAttemptedQuestion(index);
      });
    } else {
      increment(index);
    }
    setShowTip(true);
  };

  const checkForRequired = () => {
    if (activeQuestion.required) {
      if (form?.[counter].response) {
        return true;
      } else {
        return false;
      }
    } else {
      return true;
    }
  };

  return (
    <>
      {!loading && (
        <div className="take-survey-container">
          {openModal && (
            <SurveyFormConfirmation
              modal={openModal}
              header="Survey response sent successfully"
              onClick={setOpenModal}
              redirect={() => navigate("/requested_surveys")}
            />
          )}
          {requiredModal && (
            <TestResultModal
              text="This question is mandatory!"
              modal={requiredModal}
              onClick={() => {
                setRequiredModal(false);
              }}
            />
          )}
          <div className="take-survey-wrapper">
            <h1 className="header-1 take-survey-title">
              {response_survey_name}
            </h1>
            <div className="take-survey-divider"></div>
            <div className="take-survey-question-container">
              {activeQuestion && (
                <TakeSurveyWrapper
                  response={activeQuestion?.response}
                  activeQuestion={activeQuestion}
                  question={counter}
                  onClick={handleClick}
                  onChange={handleChange}
                  showTip={showTip}
                  setShowTip={setShowTip}
                  isDisplayBox={true}
                />
              )}
              <div className="take-survey-legends-navigation">
                <QuestionCriteria />
                <AttemptedQuestion
                  survey
                  currentQuestion={counter}
                  attemptedQuestion={attemptedQuestion}
                  questionCount={form?.length}
                  form={form}
                  onClick={increment}
                />
              </div>
            </div>
          </div>
          {loader && <Loader />}
          <SurveyFooter
            title={counter === form?.length - 1 ? "submit feedback" : "next"}
            backgroundColor="blue-blue"
            onClick={() => {
              if (!checkForRequired()) {
                setRequiredModal(true);
              } else {
                handleNextClick(counter + 1);
              }
            }}
          />
        </div>
      )}
    </>
  );
}
