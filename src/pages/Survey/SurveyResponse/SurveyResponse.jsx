import { useSelector } from "react-redux";
import ResponseContainer from "../../../components/ResponseContainer/ResponseContainer";
import exportCSV from "./export";
import "./SurveyResponse.css";
import { CSVLink } from "react-csv";
import { Loader } from "../../../components";
import NoSurveys from "../../../components/NoSurveys/NoSurveys";
import { userResponse } from "../dummyData";

export default function SurveyResponse() {
  const { survey_summary, survey_name, loading, completed, pending } =
    useSelector((state) => state.survey);

  return (
    <div className="survey-response-container">
      {loading && survey_summary.length !== 0 ? (
        <Loader />
      ) : (
        <>
          {!survey_summary[0]?.survey_form?.length && (
            <>
              <h1 className="home-header header-1">My Surveys</h1>
              <NoSurveys text="No responses yet" />
            </>
          )}
          {survey_summary[0]?.survey_form?.length && (
            <div className="survey-response-header-container">
              <div className="survey-response-header-wrapper">
                <h1 className="header-1">{survey_name}</h1>
              </div>
              <div className="survey-response-csv-link-container">
                <div className="survey-header-response-quantity-container">
                  <p className="text-3">{completed} Responses</p>
                </div>
                <div className="survey-header-pending-quantity-container">
                  <p className="text-3">{pending} Responses Pending</p>
                </div>
                <CSVLink
                  className="survey-response-csv-link-button"
                  data={exportCSV(survey_summary)}
                >
                  <div className="survey-response-csv-link-button-container">
                    EXPORT
                  </div>
                </CSVLink>
              </div>
            </div>
          )}
          <div className="survey-response-divider"></div>
          {survey_summary[0]?.survey_form?.length && (
            <div>
              {survey_summary[0]?.survey_form.map((data, index) => {
                return (
                  <ResponseContainer
                    question={data[`Q${index + 1}`]}
                    questionType={data.question_type}
                    options={data.options}
                    index={index}
                    userResponse={survey_summary}
                    key={index}
                    loading={loading}
                  />
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}
