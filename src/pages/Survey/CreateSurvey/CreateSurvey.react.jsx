import { useState, useEffect } from "react";
import "./createSurvey.css";
import { useNavigate, useParams } from "react-router-dom";
import SurveyFooter from "../../../components/SurveyFooter/SurveyFooter";
import { useDispatch } from "react-redux";
import { createSurvey, postSurveyForm } from "../../../services/slices/surveySlice";
import { getSurveyForm } from "../../../services/slices/surveySlice";
import { Loader } from "../../../components";
import { useSelector } from "react-redux";

export default function CreateSurvey() {
  const [survey, setSurvey] = useState("");
  const [surveyValidation, setSurveyValidation] = useState("");
  const [description, setDescription] = useState("");
  const [descriptionValidation, setDescriptionValidation] = useState("");
  const [surveyForm, setSurveyForm] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { id } = useParams();

  const { loading } = useSelector((store) => store.survey);

  useEffect(() => {
    if (id) {
      dispatch(getSurveyForm({ survey_id: id })).then((res) => {
        if (res?.data?.statusCode === 200) {
          setSurvey(res?.data?.response?.survey_name)
          setDescription(res?.data?.response?.survey_description)
          setSurveyForm(res?.data?.response?.survey_form)
        }
      })
    }
  }, [id])


  function setSurveyContext() {
    if (survey.length <= 9) {
      setSurveyValidation(true);
      return;
    }
    if (description.length <= 34) {
      setDescriptionValidation(true);
      return;
    }
    let user_id = localStorage.getItem("user_id");
    if (survey && description) {
      if (id) {
        dispatch(postSurveyForm({ survey_name: survey, survey_description: description, survey_form: surveyForm, row_id: id })).then((res) => {
          navigate("/survey/create_surveys/edit_questions/" + id);
        })
      } else {
        dispatch(createSurvey({ survey_name: survey, survey_description: description, survey_creator_id: user_id })).then((res) => {
          if (res?.data?.status === 200) {
            navigate("/survey/create_surveys/create_questions/" + res?.data?.id);
          }
        })
      }
      // navigate("/survey/create_surveys/create_questions");
    }
  }

  return (
    <div className="create-survey-container">
      {loading && <Loader />}
      <div className="upper-create-suvey-container">
        <h2 className="header-1 create-survey-header">
          Survey Subject & Description
        </h2>
        <div className="create-survey-name-container">
          <p
            style={{ visibility: survey ? "visible" : "hidden" }}
            className="create-survey-name-label label-1 create-survey-label"
          >
            Survey Name
          </p>
          <input
            type="text"
            className={`create-survey-name create-survey-input text-1 ${survey ? "create-survey-input-value" : ""
              }`}
            placeholder="Survey Name"
            value={survey}
            onChange={(e) => setSurvey(e.target.value)}
          />
          {surveyValidation && (
            <p className="create-survey-name-validation-text">
              Survey name should be atleast 10 characters long
            </p>
          )}
        </div>
        <div className="create-survey-description-container">
          <p
            style={{ visibility: description ? "visible" : "hidden" }}
            className="create-survey-description-label label-1 create-survey-label"
          >
            Describe your survey
          </p>
          <textarea
            rows="4"
            cols="50"
            className={`create-survey-description create-survey-input text-1 ${description ? "create-survey-input-value" : ""
              }`}
            value={description}
            placeholder="Describe your survey"
            onChange={(e) => setDescription(e.target.value)}
          />
          {descriptionValidation && (
            <p className="create-survey-name-validation-text create-survey-description-validation-text">
              Survey description should be atleast 35 characters long
            </p>
          )}
        </div>
      </div>
      <SurveyFooter
        title="next"
        backgroundColor="blue-blue"
        disabled={!(survey && description)}
        onClick={setSurveyContext}
      />
    </div>
  );
}
