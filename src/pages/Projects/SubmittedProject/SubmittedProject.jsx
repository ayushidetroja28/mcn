import { useNavigate, useParams } from "react-router-dom";
import { ButtonPrimary } from "../../../components/Buttons/Buttons";
import TrainingCrumbs from "../../../components/TrainingCrumbs/TrainingCrumbs";
import listIcon from "../../../assets/images/survey/group-16@3x.png";
import coin from "../../../assets/images/icons/coin.png";
import "./SubmittedProject.css";
import UploadedProjectFiles from "../../../components/UploadedProjectFiles/UploadedProjectFiles";
import { useSelector } from "react-redux";
import { getDate } from "../../../components/Survey/utilities/helpers";
import { useEffect, useState } from "react";
import parse from "html-react-parser";
import { getAssignmentDetails } from "../../../services/slices/assignmentSlice";
import { getProjectDetails } from "../../../services/slices/projectSlice";
import { Loader } from "../../../components";
import { useDispatch } from "react-redux";

export default function SubmittedProject(props) {
  const navigate = useNavigate();
  const { projectData, projectDetails, codeServerData, diagramData } = useSelector(
    (state) => state.project
  );
  const { assignment_details } = useSelector((state) => state.assignment);
  const [data, setData] = useState(
    props?.assignment ? assignment_details : projectDetails
  );
  let project = props?.assignment
    ? assignment_details?.name
    : projectDetails?.name;
  const { id } = useParams();
  const [dataLoaded, setDataLoaded] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    if (props?.assignment) {
      dispatch(getAssignmentDetails(id)).then(() => {
        setDataLoaded(true);
      });
    } else {
      dispatch(getProjectDetails(id)).then(() => {
        setDataLoaded(true);
      });
    }
  }, []);

  return (
    <div className="submitted-project-container">
      {dataLoaded ? (
        <>
          <TrainingCrumbs
            name={data?.name}
            type={`${props.assignment ? "" : data?.type} ${props.assignment ? "Assignment" : "Project"}`}
            to={`${props.assignment ? "" : data?.type} ${props.assignment ? "/recommended_assignments" : "/recommended_projects"}`}
          />
          <div className="submitted-project-wrapper">
            <div className="submitted-project-header-wrapper-container">
              <span id='details' className="header-1">
                {project} - Detail{" "}
                {!props.assignment && (
                  <span id={`${`(${data?.type}_project)`}`} className="header-1 submitted-project-wrapper-type">{`(${data?.type} Project)`}</span>
                )}
              </span>
              <span className="header-5 submitted-project-wrapper-results-status" id='evaluated_message'>
                Your {props.assignment ? "assignment" : "project"} is being
                evaluated. Please check after some time.
              </span>
            </div>
            <div className="submitted-project-sub-container">
              <div className="view-project-wrapper">
                <div className="view-project-lower-container">
                  {/* submitted */}

                  <div className="submitted-project-uploaded-files-container">
                    <UploadedProjectFiles
                      assignment={props.assignment}
                      header={`Submitted ${props.assignment ? "Assignment" : "Project"
                        }`}
                      images={projectData.images}
                      videos={projectData.videos}
                      links={projectData.links}
                      zip={projectData.zip}
                      code_online={codeServerData}
                      diagram={projectData.diagram}
                      removeItem={() => { }}
                    />
                  </div>

                  {/* padding */}
                  <div className="view-project-lower-first-wrapper">
                    <div className="view-project-attribute-container">
                      {/* att */}
                      {!props.assignment && (
                        <div className="view-project-single-attribute-container">
                          <h1 id='type' className="text-tiny-normal view-project-color-brown">
                            Type
                          </h1>
                          <h1 id={`data_type`} className="text-2b">{data?.type} Project</h1>
                        </div>
                      )}
                      <div className="view-project-single-attribute-container">
                        <h1 id='level' className="text-tiny-normal view-project-color-brown">
                          Difficulty level
                        </h1>
                        <h1 id='level_value' className="text-2b">{data?.difficulty}</h1>
                      </div>
                      <div className="view-project-single-attribute-container">
                        <h1 id='assign_date' className="text-tiny-normal view-project-color-brown">
                          {props.assignment ? "Assignment" : "Project"} Assign
                          Date
                        </h1>
                        <h1 id='assign_date_value' className="text-2b">{getDate(data?.date)}</h1>
                      </div>
                      {/* <div className="view-project-single-attribute-container">
                    <h1 className="text-tiny-normal view-project-color-brown">
                      {props.assignment ? "Assignment" : "Project"} Due Date
                    </h1>
                    <h1 className="text-2b">{data.due_date}</h1>
                  </div> */}
                      {props.assignment && (
                        <div className="view-project-single-attribute-container">
                          <h1 id='duration' className="text-tiny-normal view-project-color-brown">
                            Assignment Duration
                          </h1>
                          <h1 id='duration_value' className="text-2b">{data?.duration}</h1>
                        </div>
                      )}
                    </div>
                    {/* skill */}
                    <div className="view-project-skills-container">
                      <h1 className="text-tiny-normal view-project-color-brown" id='skill'>
                        Skills
                      </h1>
                      <div className="view-project-skills-list-wrapper">
                        {data?.skills_list.map((skill, index) => {
                          return (
                            <div
                              id={`skill_${skill}`}
                              className="view-project-skill-item"
                              key={index}
                            >
                              {skill}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                  {/* description */}
                  <div className="view-project-description-wrapper">
                    <h1 className="header-4" id='description'>
                      {props.assignment ? "Assignment" : "Project"} Description
                    </h1>
                    <h1 id='description_value' className="text-1a view-project-color-brown">
                      {data?.description}
                    </h1>
                  </div>
                  <div className="view-project-materials-wrapper">
                    <h1 id='objectives' className="header-4 view-project-header-margin">
                      {props.assignment ? "Assignment" : "Project"} Objectives
                    </h1>
                    <div id='objectives_value' className="view-project-materails-list-container">
                      {parse(data?.objectives)}
                    </div>
                  </div>
                  {/* instructions */}
                  <div className="view-project-materials-wrapper">
                    <h1 id='instructions' className="header-4 view-project-header-margin">
                      Instructions
                    </h1>
                    <div id='instructions_value' className="view-project-materails-list-container">
                      {parse(data?.instructions)}
                    </div>
                  </div>
                  {/* benefits */}
                  <div className="view-project-materials-wrapper">
                    <h1 id='benefits' className="header-4 view-project-header-margin">
                      {props.assignment ? "Assignment" : "Project"} Benefits
                    </h1>
                    <div id='benefits_value' className="view-project-materails-list-container">
                      {parse(data?.benefits)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <Loader />
      )}
    </div>
  );
}
