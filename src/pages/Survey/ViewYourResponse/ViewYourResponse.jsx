import "./ViewYourResponse.css";
import SurveyAnswers from "../../../components/SurveyAnswers/SurveyAnswers";
import { useSelector } from "react-redux";
import leftArrow from "../../../assets/images/survey/left-arrow-blue.png";
import { useNavigate } from "react-router-dom";

export default function ViewYourResponse() {
  const { survey_form, survey_name } = useSelector((state) => state.survey);
  const navigate = useNavigate();

  return (
    <>
      <div className="create-survey-layout-header-container view-your-response-layout-header-container">
        <div
          className="results-back-image-container"
          onClick={() => navigate("/requested_surveys")}
        >
          <img className="results-back-image" src={leftArrow} alt="back" />
        </div>
        <div className="breadcrumb-open-sans">
          Home / Survey / Requested Survey /{" "}
          <span className="results-colored-text">Your Response</span>
        </div>
      </div>
      <div className="survey-response-container">
        <h1 className="header-1">Your Response on {survey_name}</h1>
        <div className="survey-response-header"></div>
        {survey_form && (
          <div className="survey-response-answers-wrapper">
            {survey_form.map((data, index) => {
              return (
                <SurveyAnswers
                  index={index + 1}
                  question={data[`Q${index + 1}`]}
                  key={index}
                  options={data.options}
                  question_type={data.question_type}
                  response={data.response}
                  answer={data.answer}
                />
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
