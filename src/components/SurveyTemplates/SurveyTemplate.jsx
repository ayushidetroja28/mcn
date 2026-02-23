import "../SurveyContainer/surveyContainer.css";
import Survey from "../Survey/Survey.react";

export default function SurveyTemplate({ data, edit, onClick }) {
  return (
    <div className="survey-grid-container">
      {data?.map((survey) => {
        return (
          <div className="survey-container-item" key={survey.id}>
            <Survey data={survey} buttonTitle="Choose template" edit={edit} onClick={() => onClick(survey.id)} />
          </div>
        );
      })}
    </div>
  );
}
