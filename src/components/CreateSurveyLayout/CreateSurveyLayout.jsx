import { Outlet, useLocation, useNavigate } from "react-router-dom";
import "./createSurveyLayout.css";
import { createPath } from "../Survey/utilities/helpers";
import { useContext } from "react";
import { SurveyContext } from "../SurveyRoutes/SurveyRoutes";
import { useDispatch, useSelector } from "react-redux";
import leftArrow from "../../assets/images/survey/left-arrow-blue.png";

export default function CreateSurveyLayout(props) {
  let path = useLocation();
  const { survey_name, response_survey_name } = useSelector(
    (state) => state.survey
  );
  const { updatePointer } = useSelector((state) => state.job);
  const navigate = useNavigate();

  const getHeader = (pathname) => {
    let path = pathname.split("/");
    if (path.includes("training_overview")) {
      return "Training";
    }
    if (path.includes("share_survey")) {
      return "Share Survey";
    }
    if (path.includes("create_surveys") || path.includes("choose")) {
      return "Create Survey";
    }
    if (path.includes("edit_survey")) {
      return "Edit Survey";
    }
    if (path.includes("recommended_projects")) {
      return "Submit Project";
    }
    if (path.includes("create_job")) {
      return "New Job Posting";
    }
    if (path.includes("update_job")) {
      return "Update Job";
    }
    if (path.includes("my_jobs")) {
      return "Posted Jobs";
    }

    if (path.includes("match_candidate") && path.includes("exam_activity") && path.includes("project")) {
      return "Project Feedback";
    }
    if (path.includes("match_candidate") && path.includes("exam_activity") && path.includes("assignment")) {
      return "Assignment Feedback";
    }
    if (path.includes("match_candidate") && path.includes("exam_activity") && path.includes("test")) {
      return "Test Feedback";
    }
    if (path.includes("match_candidate") && path.includes("schedule")) {
      return "Schedule Interview";
    }
    if (path.includes("match_candidate") && path.includes("exam_activity")) {
      return "Candidate Activity";
    }
    if (path.includes("match_candidate")) {
      return "Match Candidates";
    }
  };

  const getSurveyName = () => {
    if (survey_name) {
      return "- " + survey_name;
    } else if (response_survey_name) {
      return "- " + response_survey_name;
    } else {
      return "";
    }
  };

  const getProjectName = () => {
    return "- Project6";
  };

  return (
    <div className="create-surveys-layout-container">
      <div className="create-survey-layout-header-container">
        <h2
          className={`title-2 ${props.project
            ? "submit-project-layout-header"
            : "create-survey-layout-header"
            }`}
        >
          <div className="d-flex">
            {path.pathname.includes("match_candidate") && <div
              className="results-back-image-container me-2"
              onClick={() => navigate(-1)}
            >
              <img id="left_arrow" className="results-back-image" src={leftArrow} alt="back" />
            </div>}
            {getHeader(path.pathname)}{" "}
          </div>
          {props.project ? getProjectName() : getSurveyName()}
        </h2>
        {props.job ? null : createPath(path, survey_name)}
      </div>
      <div className="survey-layout-outlet-container">
        <Outlet />
      </div>
    </div>
  );
}
