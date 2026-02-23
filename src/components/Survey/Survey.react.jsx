import "./survey.css";
import { getDate } from "./utilities/helpers";
import surveyGrid from "../../assets/images/survey/undraw-report-mx-0-a@3x.png";
import dateTime from "../../assets/images/survey/date-and-time@3x.png";
import ellipsesV from "../../assets/images/survey/ellipsis-vertical.svg";
import { ButtonPrimary } from "../Buttons/Buttons";
import { useDispatch } from "react-redux";
import {
  getSurveyForm,
  setRowId,
  setSurveyIdAndName,
} from "../../services/slices/surveySlice";
import { useNavigate } from "react-router-dom";
import moment from "moment";

export default function Survey({
  data,
  buttonTitle,
  requested_survey,
  onClick,
  edit
}) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleEdit = (survey) => {
    dispatch(getSurveyForm({ survey_id: survey.id })).then((res) => {
      dispatch(setRowId(survey.id)).then(() => {
        if (res?.data?.response?.survey_form?.length === 0) {
          navigate("/survey/create_surveys/create_questions/" + survey.id);
        } else {
          navigate("/survey/edit_survey/" + survey.id);
        }
      });
    });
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
    <div className="survey-container">
      <div className="survey-image-container">
        <img className="survey-image" src={surveyGrid} alt="survey" />
      </div>
      <h3 className="survey-header header-4">{data.survey_name}</h3>
      <div className="date-menu-container">
        <div className="date-container">
          <img src={dateTime} className="survey-date-time-image" alt="date" />
          <p className="survey-date date-2">
            {moment
              .utc(
                data.survey_update_date
                  ? data.survey_update_date
                  : data.survey_date
              )
              .local()
              .format("DD MMM YYYY")}
          </p>
        </div>
        {!requested_survey && (
          edit === 'no' ? <></> : (<div className="v-ellipsis-container">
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
          </div>)
        )}
      </div>
      <ButtonPrimary
        fullWidth
        backgroundColor="blue-blue"
        title={buttonTitle}
        onClick={onClick}
      />
    </div>
  );
}
