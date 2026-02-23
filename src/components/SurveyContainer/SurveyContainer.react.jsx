import "./surveyContainer.css";
import Survey from "../Survey/Survey.react";

export default function SurveyContainer({ requested_survey, data, onClick }) {
 
  return (
    <div className="survey-grid-container">
      {data?.map((survey) => {
        return (
          <div className="survey-container-item" key={survey.id}>
            <Survey
              data={survey}
              buttonTitle={
                requested_survey
                  ? survey.survey_status === 2
                    ? "VIEW YOUR RESPONSE"
                    : "COMPLETE SURVEY"
                  : "VIEW RESPONSE"
              }
              requested_survey={requested_survey}
              onClick={() => onClick(survey)}
            />
          </div>
        );
      })}
    </div>
  );
}
