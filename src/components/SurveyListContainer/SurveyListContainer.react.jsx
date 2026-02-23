import { getTime, getDate } from "../Survey/utilities/helpers";
import "./surveyListContainer.css";
import calender from "../../assets/images/survey/date-and-time@3x.png";
import ellipsesV from "../../assets/images/survey/ellipsis-vertical.svg";
import { ButtonPrimary } from "../Buttons/Buttons";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  getSurveyForm,
  setRowId,
  setSurveyIdAndName,
} from "../../services/slices/surveySlice";
import moment from "moment";

export default function SurveyListContainer({ data, onClick }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleEdit = (survey) => {
    // dispatch(getSurveyForm({ survey_id: survey.id }));
    dispatch(setRowId(survey.id));
    navigate("/survey/edit_survey/" + survey.id);
  };

  const handleShare = (survey) => {
    dispatch(
      setSurveyIdAndName({
        row_id: survey.id,
        survey_name: survey.survey_name,
        survey_description: survey?.survey_description || survey.survey_name,
      })
    );
    navigate("/survey/share_survey/" + survey.id);
  };

  return (
    <div className="survey-list-container">
      {data?.map((survey) => {
        return (
          <div className="survey-list-item-container" key={survey.id}>
            <div className="header-options-container">
              <h3 className="header-4 survey-list-header">
                {survey.survey_name}
              </h3>
              <div className="v-ellipsis-container">
                <img
                  className="survey-ellipsis-icon"
                  src={ellipsesV}
                  alt="options"
                />
                <div className="survey-drop-down-container">
                  <h1
                    className="title-7 survey-drop-down-item"
                    onClick={() => handleEdit(data)}
                  >
                    Edit
                  </h1>
                  <h1
                    className="title-7 survey-drop-down-item"
                    onClick={() => handleShare(data)}
                  >
                    Share
                  </h1>
                </div>
              </div>
            </div>
            <div className="date-button-container">
              <div className="data-image-container">
                <img
                  className="data-image-container-image"
                  src={calender}
                  alt="dummy"
                />
                <p className="date-1 survey-list-date">
                  {/* {getDate(survey.survey_update_date)}{" "}
                  {getTime(survey.survey_update_date)} */}
                  {moment
                    .utc(survey.survey_update_date)
                    .local()
                    .format("DD MMM YYYY")}{" "}
                  at{" "}
                  {moment
                    .utc(survey.survey_update_date)
                    .local()
                    .format("hh:mm a")}
                </p>
              </div>
              <div className="survey-list-button-container">
                <ButtonPrimary
                  backgroundColor="blue-blue"
                  title="view responses"
                  onClick={() => onClick(survey)}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
