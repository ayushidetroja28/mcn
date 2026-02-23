import SelectConnection from "../../Feedback/AskForFeedback/SelectConnection";
import SurveyFormConfirmation from "../../../components/SurveyFormConfirmation/SurveyFormConfirmation";
import "../../Survey/ShareSurvey/ShareSurvey.css";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { createPath } from "../../../components/Survey/utilities/helpers";
import "./ShareProject.css"

export default function ShareProject(props) {
  const [openModal, setOpenModal] = useState(false);
  const navigate = useNavigate();
  let path = useLocation();

  const setStep = () => { };

  const setRecipient = (email) => {
    // console.log(email);
    handleShareSurvey();
  };
  const setRequestID = (name) => {
    // console.log(name);
  };
  const setRequestName = (id) => {
    // console.log(id);
  };

  const handleShareSurvey = () => {
    setOpenModal(true);
  };

  const getProjectName = () => {
    return "- Project6";
  };

  const getHeader = (pathname) => {
    let path = pathname.split("/");
    if (path.includes("recommended_projects") || path.includes("recommended_assignments")) {
      return "Invite connections";
    }
  };



  return (
    <div className="create-surveys-layout-container">
      <div className="create-survey-layout-header-container">
        <h2 id={getHeader(path.pathname)} className={`title-2 submit-project-layout-header invite-project-layout-header`}>
          {getHeader(path.pathname)} {getProjectName()}
        </h2>
        {createPath(path, "Project6", props.assignment ? "Individual Assignment" : "Individual Project")}
      </div>
      <div className="survey-layout-outlet-container">
        <div className="share-survey-container">
          {openModal && (
            <SurveyFormConfirmation
              header="Survey form sent successfully"
              onClick={setOpenModal}
              redirect={() => navigate(props.assignment ? "/assignment_overview" : "/projects_overview")}
            />
          )}
          <div className="step-header" id='header'>Select Connection</div>
          <div className="step-sub-header mt-1" id='sub_header'>
            Select one Connection on which you want to share survey.
          </div>
          <div className="py-4">
            <SelectConnection
              template_name={props.assignment ? "assignment" : "project"}
              setStep={setStep}
              setRecipient={setRecipient}
              setRequestID={setRequestID}
              setRequestName={setRequestName}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
