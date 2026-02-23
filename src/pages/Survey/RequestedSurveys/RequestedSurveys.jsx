import { useState } from "react";
import SurveyContainer from "../../../components/SurveyContainer/SurveyContainer.react";
import "./RequestedSurveys.css";
import {
  ButtonPrimary,
  ButtonPrimaryOutlined,
} from "../../../components/Buttons/Buttons";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  getAllRequestedSurveys,
  getMySurveyDetails,
  getSurveyForm,
  setResponseId,
} from "../../../services/slices/surveySlice";
import { useEffect } from "react";
import { Loader } from "../../../components";
import NoSurveys from "../../../components/NoSurveys/NoSurveys";
import leftArrow from "../../../assets/images/survey/previous-arrow.png";
import rightArrow from "../../../assets/images/survey/next-arrow.png";

export default function RequestedSurveys() {
  const { requested_surveys, loading, response_form } = useSelector(
    (state) => state.survey
  );
  const [surveyData, setSurveyData] = useState([]);
  const [selected, setSelected] = useState("all");
  const dispatch = useDispatch();
  let navigate = useNavigate();

  const getPending = () => {
    return requested_surveys.filter((survey) => survey.survey_status === 0)
      .length;
  };
  const getCompleted = () => {
    return requested_surveys.filter((survey) => survey.survey_status === 2)
      .length;
  };
  const filterSurvey = (filter) => {
    if (filter === "all") {
      setSurveyData(requested_surveys);
      setSelected("all");
    }
    if (filter === "pending") {
      let tmp = [...requested_surveys];
      let tmp_response = tmp.filter((survey) => survey.survey_status === 0);
      setSurveyData([...tmp_response]);
      setSelected("pending");
    }
    if (filter === "completed") {
      let tmp = [...requested_surveys];
      let tmp_response = tmp.filter((survey) => survey.survey_status === 2);
      setSurveyData([...tmp_response]);
      setSelected("completed");
    }
  };
  const redirect = (survey) => {
    if (survey.survey_status === 2) {
      dispatch(getMySurveyDetails({ survey_id: survey.survey_id }));
      navigate(`/requested_surveys/${survey.id}`);
    }
    if (survey.survey_status === 0) {
      dispatch(setResponseId(survey.id));
      dispatch(getSurveyForm({ survey_id: survey.survey_id }));
      navigate(`/take_survey/${window.btoa([survey.survey_id, survey.id])}`);
    }
  };

  useEffect(() => {
    dispatch(getAllRequestedSurveys());
  }, []);

  useEffect(() => {
    setSurveyData(requested_surveys);
  }, [requested_surveys]);

  const handleArrowClick = (direction) => {
    if (selected === "all" && direction === "next") {
      setSelected("pending");
      filterSurvey("pending");
    }
    if (selected === "pending" && direction === "next") {
      setSelected("completed");
      filterSurvey("completed");
    }
    if (selected === "completed" && direction === "next") {
      setSelected("all");
      filterSurvey("all");
    }
    if (selected === "all" && direction === "previous") {
      setSelected("completed");
      filterSurvey("completed");
    }
    if (selected === "pending" && direction === "previous") {
      setSelected("all");
      filterSurvey("all");
    }
    if (selected === "completed" && direction === "previous") {
      setSelected("pending");
      filterSurvey("pending");
    }
  };

  return (
    <div className="requested-survey-container">
      <h1 className="header-1">Requested Surveys</h1>
      {loading && <Loader />}
      {!loading && requested_surveys.length !== 0 && (
        <div className="requested-survey-filter-button-container">
          <div className="requested-survey-filter-button-wrapper-1">
            {selected === "all" ? (
              <ButtonPrimary
                rounded
                backgroundColor="blue-blue"
                title={`all (${requested_surveys.length})`}
                onClick={() => filterSurvey("all")}
              />
            ) : (
              <ButtonPrimaryOutlined
                rounded
                backgroundColor="blue-blue"
                title={`all (${requested_surveys.length})`}
                onClick={() => filterSurvey("all")}
              />
            )}
          </div>
          <div className="requested-survey-filter-button-wrapper-2">
            {selected === "pending" ? (
              <ButtonPrimary
                rounded
                backgroundColor="blue-blue"
                title={`pending (${getPending()})`}
                onClick={() => filterSurvey("pending")}
              />
            ) : (
              <ButtonPrimaryOutlined
                rounded
                backgroundColor="blue-blue"
                title={`pending (${getPending()})`}
                onClick={() => filterSurvey("pending")}
              />
            )}
          </div>
          <div className="requested-survey-filter-button-wrapper-3">
            {selected === "completed" ? (
              <ButtonPrimary
                rounded
                backgroundColor="blue-blue"
                title={`completed (${getCompleted()})`}
                onClick={() => filterSurvey("completed")}
              />
            ) : (
              <ButtonPrimaryOutlined
                rounded
                backgroundColor="blue-blue"
                title={`completed (${getCompleted()})`}
                onClick={() => filterSurvey("completed")}
              />
            )}
          </div>
        </div>
      )}
      <div className="requested-surveys-navigate-container">
        <img
          src={leftArrow}
          alt="arrow"
          className="rquested-survey-left-arrow requested-survey-arrow"
          onClick={() => handleArrowClick("previous")}
        />
        {selected === "all" ? (
          <ButtonPrimary
            rounded
            backgroundColor="blue-blue"
            title={`all (${requested_surveys.length})`}
          // onClick={() => filterSurvey("all")}
          />
        ) : selected === "pending" ? (
          <ButtonPrimary
            rounded
            backgroundColor="blue-blue"
            title={`pending (${getPending()})`}
          // onClick={() => filterSurvey("pending")}
          />
        ) : (
          <ButtonPrimary
            rounded
            backgroundColor="blue-blue"
            title={`completed (${getCompleted()})`}
          // onClick={() => filterSurvey("completed")}
          />
        )}
        <img
          src={rightArrow}
          alt="arrow"
          className="rquested-survey-right-arrow requested-survey-arrow"
          onClick={() => handleArrowClick("next")}
        />
      </div>
      {surveyData.length === 0 && (
        <div className="survey-grid-container-no-surveys">
          <NoSurveys to="choose" text="No surveys to display" />
        </div>
      )}
      <div className="requested-survey-grid">
        {!loading && (
          <SurveyContainer
            requested_survey
            data={surveyData}
            onClick={redirect}
          />
        )}
      </div>
    </div>
  );
}
