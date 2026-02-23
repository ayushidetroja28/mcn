import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import SurveyContainer from "../../../components/SurveyContainer/SurveyContainer.react";
import SurveyListContainer from "../../../components/SurveyListContainer/SurveyListContainer.react";
import gridIcon from "../../../assets/images/survey/menu@3x.png";
import gridIconInactive from "../../../assets/images/survey/grid-inactive.png";
import listIcon from "../../../assets/images/survey/list-active.png";
import listIconInactive from "../../../assets/images/survey/group-12@3x.png";
import dropDown from "../../../assets/images/survey/clip-1346-copy-3@3x.png";
import { CoinCounter, Dollar } from "../../../assets";
import { useDispatch, useSelector } from "react-redux";
import {
  getSurveySummary,
  getSurveys,
  sortSureys,
} from "../../../services/slices/surveySlice";
import { Loader } from "../../../components";
import NoSurveys from "../../../components/NoSurveys/NoSurveys";
import "./MySurveys.css";
import { getTokenForTaskApi } from "../../../services/slices/tokenSlice";
import surveyIcon from "../../../assets/images/survey/projects-white.png";
import EarnCoins from "../../../components/EarnCoins/EarnCoins";

export default function MySurveys() {
  const surveyData = useSelector((state) => state.survey.my_surveys);
  const loading = useSelector((state) => state.survey.loading);
  const [sort, setSort] = useState("Date");
  const [view, setView] = useState("grid");
  const dispatch = useDispatch();
  let navigate = useNavigate();

  useEffect(() => {
    dispatch(getSurveys());
  }, [dispatch]);

  const sortByDate = (data) => {
    let array = [...data];
    array.sort(function (a, b) {
      var c = new Date(a.survey_update_date);
      var d = new Date(b.survey_update_date);
      return c - d;
    });
    dispatch(sortSureys(array));
    setSort("Date");
  };

  const sortByTitle = (data) => {
    let array = data.concat([]);
    array.sort(function (a, b) {
      let x = a.survey_name.toLowerCase();
      let y = b.survey_name.toLowerCase();
      if (x < y) {
        return -1;
      }
      if (x > y) {
        return 1;
      }
      return 0;
    });
    dispatch(sortSureys(array));
    setSort("Title");
  };

  const redirect = (survey) => {
    dispatch(
      getSurveySummary({
        survey_id: survey.id,
      })
    ).then(() => {
      navigate(`view_response/${survey.id}`);
    });
  };

  return (
    <div className="home-container">
      {loading && <Loader />}
      {surveyData?.length === 0 && (
        <>
          <h1 className="home-header header-1">My Surveys</h1>
          <NoSurveys
            to="choose"
            buttonText="CREATE SURVEY"
            text="You haven't created any surveys yet"
          />
        </>
      )}
      {surveyData?.length !== 0 && (
        <div className="home-header-container">
          <div className="home-header-container">
            <h1 className="home-header header-1">My Surveys</h1>
          </div>
          <div className="home-controls-container">
            <div className="home-sort-view-container">
              <div className="home-drop-down-wrapper">
                <div className="home-drop-down-container">
                  <small className="text-tiny-normal home-drop-down-sort-by">
                    Sort By:{" "}
                    <p className="home-drop-down-entity text-tiny-bold my-surveys-drop-down-text">
                      {sort}
                    </p>
                  </small>
                  <img
                    src={dropDown}
                    className="home-drop-down-sort-by-image"
                    alt="dummy"
                  />
                </div>
                <div className="home-drop-down-options">
                  <div className="home-drop-down-option">
                    <p
                      className="mont-reg-09"
                      onClick={() => sortByDate(surveyData)}
                    >
                      Date
                    </p>
                  </div>
                  <div className="home-drop-down-option">
                    <p
                      className="mont-reg-09"
                      onClick={() => sortByTitle(surveyData)}
                    >
                      Title
                    </p>
                  </div>
                </div>
              </div>
              <div className="home-view-container">
                <div
                  className={`home-grid-view-container ${view === "grid" ? "active" : ""
                    }`}
                  onClick={() => setView("grid")}
                >
                  {view === "grid" ? (
                    <img
                      className="home-view-icons"
                      src={gridIcon}
                      alt="dummy"
                    />
                  ) : (
                    <img
                      className="home-view-icons"
                      src={gridIconInactive}
                      alt="dummy"
                    />
                  )}
                </div>
                <div
                  className={`home-list-container ${view === "list" ? "active" : ""
                    }`}
                  onClick={() => setView("list")}
                >
                  {view === "list" ? (
                    <img
                      className="home-view-icons"
                      src={listIcon}
                      alt="dummy"
                    />
                  ) : (
                    <img
                      className="home-view-icons"
                      src={listIconInactive}
                      alt="dummy"
                    />
                  )}
                </div>
              </div>
            </div>
            <Link to="choose" className="home-create-survey-button btn-text-2">
              CREATE SURVEY
            </Link>
            <Link
              to="choose"
              className="home-create-survey-button home-create-survey-button-2 btn-text-2"
            >
              <img src={surveyIcon} alt="create" className="home-view-icons" />
            </Link>
          </div>
          <div className="home-drop-down-wrapper home-drop-down-wrapper-2">
            <div className="home-drop-down-container home-drop-down-container-2">
              <small className="text-tiny-normal home-drop-down-sort-by">
                Sort By:{" "}
                <p className="home-drop-down-entity text-tiny-bold my-surveys-drop-down-text">
                  {sort}
                </p>
              </small>
              <img
                src={dropDown}
                className="home-drop-down-sort-by-image"
                alt="dummy"
              />
            </div>
            <div className="home-drop-down-options">
              <div className="home-drop-down-option">
                <p
                  className="mont-reg-09"
                  onClick={() => sortByDate(surveyData)}
                >
                  Date
                </p>
              </div>
              <div className="home-drop-down-option">
                <p
                  className="mont-reg-09"
                  onClick={() => sortByTitle(surveyData)}
                >
                  Title
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
      {surveyData?.length !== 0 && (
        <div className="home-survey-container">
          {view === "grid" ? (
            <SurveyContainer
              data={surveyData}
              onClick={redirect}
              requested_survey={false}
            />
          ) : (
            <SurveyListContainer data={surveyData} onClick={redirect} />
          )}
        </div>
      )}
      <EarnCoins text="Create or Answer" number="10" type="survey" />
    </div>
  );
}
