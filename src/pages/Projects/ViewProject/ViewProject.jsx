import coin from "../../../assets/images/icons/coin.png";
import TrainingCrumbs from "../../../components/TrainingCrumbs/TrainingCrumbs";
import listIcon from "../../../assets/images/survey/group-16@3x.png";
import "./ViewProject.css";
import { ButtonPrimary } from "../../../components/Buttons/Buttons";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { Button } from "reactstrap";
import TooltipTop from "../../../components/ProjectDetailItem/TooltipTop";
import groupImage from "../../../assets/images/survey/group-project.png";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { getDate } from "../../../components/Survey/utilities/helpers";
import { useState } from "react";
import parse from "html-react-parser";
import { useDispatch } from "react-redux";
import {
  getProjectDetails,
  setViewProjectPointer,
} from "../../../services/slices/projectSlice";
import { Loader } from "../../../components";
import { getAssignmentDetails } from "../../../services/slices/assignmentSlice";

export default function ViewProject(props) {
  const { projectDetails, loading, viewProjectPointer } = useSelector(
    (state) => state.project
  );
  const { assignment_details, assignment_loading, assignment_duration } =
    useSelector((state) => state.assignment);
  const [data, setData] = useState(
    props.assignment ? assignment_details : projectDetails
  );
  const [showLoader, setShowLoader] = useState(true);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  let type = `${projectDetails ? projectDetails.type : null} Project`;
  // let type = `Group Project`;
  let assigned = false;
  const location = useLocation();
  const { id } = useParams();
  const { instanceId } = useParams();

  useEffect(() => {
    if (props.assignment) {
      dispatch(getAssignmentDetails(id))
    } else {
      dispatch(getProjectDetails(id))
    }
  }, []);

  useEffect(() => {
    if (props.assignment) {
      setData(assignment_details);
    } else {
      setData(projectDetails);
    }
  }, [projectDetails, assignment_details]);

  const getButtonTitle = () => {
    if (type === "Individual Project") {
      return `${viewProjectPointer ? "resume" : "start"} project`;
    }
    if (type === "Group Project" && assigned) {
      return "start project";
    } else {
      return "invite connections";
    }
  };

  const handleClick = () => {
    if (localStorage.getItem('token')) {
      dispatch(setViewProjectPointer(false)).then(() => {
        if (location.pathname.includes("my_projects") || location.pathname.includes("project")) {
          if (type === "Individual Project") {
            if (instanceId) {
              navigate(`/my_projects/view_project/submit/${id}/${instanceId}`);
            } else {
              navigate(`/my_projects/view_project/submit/${id}`);
            }
            return;
          }
          if (type === "Group Project" && assigned) {
            if (instanceId) {
              navigate(`/my_projects/view_project/submit/${id}/${instanceId}`);
            } else {
              navigate(`/my_projects/view_project/submit/${id}`);
            }
            return;
          } else {
            if (instanceId) {
              navigate(`/recommended_projects/view_project/submit/${id}/${instanceId}`);
            } else {
              navigate(`/recommended_projects/view_project/submit/${id}`);
            }
            return;
          }
        } else {
          if (type === "Individual Project") {
            if (instanceId) {
              navigate(`/recommended_projects/view_project/submit/${id}/${instanceId}`);
            } else {
              navigate(`/recommended_projects/view_project/submit/${id}`);
            }
            return;
          }
          if (type === "Group Project" && assigned) {
            if (instanceId) {
              navigate(`/recommended_projects/view_project/submit/${id}/${instanceId}`);
            } else {
              navigate(`/recommended_projects/view_project/submit/${id}`);
            }
            return;
          } else {
            navigate("/recommended_projects/view_project/invite");
            return;
          }
        }
      });
    } else {
      localStorage.setItem("last_path", `/explore-extend/project/${id}`);
      navigate("/signin");
    }
  };

  const handleClickAssignment = () => {
    if (localStorage.getItem('token')) {
      if (location.pathname.includes("my_assignments") || location.pathname.includes("assignment")) {
        if (instanceId) {
          navigate(`/my_assignments/view_assignment/submit/${id}/${instanceId}`);
        } else {
          navigate(`/my_assignments/view_assignment/submit/${id}`)
        }
      } else {
        if (instanceId) {
          navigate(`/recommended_assignments/view_assignment/submit/${id}/${instanceId}`);
        } else {
          navigate(`/recommended_assignments/view_assignment/submit/${id}`)
        }
      }
    } else {
      localStorage.setItem("last_path", `/explore-extend/assignment/${id}`);
      navigate("/signin");
    }

  }

  console.log("--------data---------", data);

  return (
    <div className="view-project-container">
      {(props.assignment ? assignment_loading : loading) ? (
        <Loader />
      ) : (
        <>
          {!location.pathname.includes("explore-extend") && <TrainingCrumbs
            name={data?.name}
            type={props.assignment ? "Assignment" : data?.type}
            to="/recommended_projects"
          />}
          <div className="view-project-sub-container">
            <div className="view-project-wrapper">
              <div className="view-project-header-container">
                <div className="view-project-header-sub-container">
                  <h1 id={`${data?.name}`} className="header-1 project-detail-header-text">
                    {data?.name}
                  </h1>
                  {type === "Group Project" && assigned && (
                    <>
                      <div className="project-detail-item-divider"></div>
                      <h1 id='connection_by_coach' className="text-3 project-detail-header-type">
                        Connections assigned by coach
                      </h1>
                      <Button
                        outline
                        color="success"
                        id="outlineTooltip"
                        className="shadow-none project-detail-group-project-button"
                      >
                        <img
                          src={groupImage}
                          alt="group"
                          className="project-detail-group-project-image"
                        />
                        <TooltipTop placement={"top"} target="outlineTooltip">
                          <p className="text-1d project-detail-group-project-tooltip">
                            With Sachin Kushwaha & Sangeeta Dhavare
                          </p>
                        </TooltipTop>
                      </Button>
                    </>
                  )}
                </div>
                <div className="coin-duration-container">
                  <div className="coin-container">
                    <img src={coin} alt="" className="coin-image" />
                    <h1 id='coin_200' className="header-6 coin-image-text">{data?.token || 0}</h1>
                  </div>
                </div>
              </div>

              <div className="view-project-lower-container">
                {/* padding */}
                <div className="view-project-lower-first-wrapper">
                  <div className="view-project-attribute-container">
                    {/* att */}
                    {!props.assignment && (
                      <div className="view-project-single-attribute-container">
                        <h1 id='type' className="text-tiny-normal view-project-color-brown">
                          Type
                        </h1>
                        <h1 id={`type_${type}`} className="text-2b">{type}</h1>
                      </div>
                    )}
                    <div className="view-project-single-attribute-container">
                      <h1 className="text-tiny-normal view-project-color-brown" id='difficulty_level'>
                        Difficulty level
                      </h1>
                      <h1 className="text-2b" id={`level_${data?.difficulty}`}>{data?.difficulty}</h1>
                    </div>
                    <div className="view-project-single-attribute-container">
                      <h1 className="text-tiny-normal view-project-color-brown" id='assign_date'>
                        {props.assignment ? "Assignment" : "Project"} Assign
                        Date
                      </h1>
                      <h1 id={`date_${getDate(data?.date)}`} className="text-2b">{getDate(data?.date)}</h1>
                    </div>
                    {/* <div className="view-project-single-attribute-container">
                  <h1 className="text-tiny-normal view-project-color-brown">
                    {props.assignment ? "Assignment" : "Project"} Due Date
                  </h1>
                  <h1 className="text-2b">
                    {data?.due_date ? getDate(data?.due_date) : "-"}
                  </h1>
                </div> */}
                    {props.assignment && (
                      <div className="view-project-single-attribute-container">
                        <h1 id='duration' className="text-tiny-normal view-project-color-brown">
                          Assignment Duration
                        </h1>
                        <h1 id={`${assignment_duration}`} className="text-2b">{assignment_duration} hours</h1>
                      </div>
                    )}
                  </div>
                  {/* skill */}
                  <div className="view-project-skills-container">
                    <h1 className="text-tiny-normal view-project-color-brown">
                      Skills
                    </h1>
                    <div id={`skills`} className="view-project-skills-list-wrapper">
                      {data?.skills_list.map((skill, index) => {
                        return (
                          <div id={`skill_${skill}`} className="view-project-skill-item" key={index}>
                            {skill}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
                {/* description */}
                <div className="view-project-description-wrapper">
                  <h1 className="header-4" id={`${props.assignment ? "Assignment" : "Project"} Description`}>
                    {props.assignment ? "Assignment" : "Project"} Description
                  </h1>
                  <h1 id={data?.description} Description className="text-1a view-project-color-brown">
                    {data?.description}
                  </h1>
                </div>
                {/* objectives */}
                <div className="view-project-materials-wrapper">
                  <h1 id={`${props.assignment ? "Assignment" : "Project"} Objectives`} className="header-4 view-project-header-margin">
                    {props.assignment ? "Assignment" : "Project"} Objectives
                  </h1>
                  <div id='objective_value' className="view-project-materails-list-container">
                    {data ? parse(data?.objectives) : ""}
                  </div>
                </div>
                {/* instructions */}
                <div className="view-project-materials-wrapper">
                  <h1 id='instructions' className="header-4 view-project-header-margin">
                    Instructions
                  </h1>
                  <div id='instructions_value' className="view-project-materails-list-container">
                    {data ? parse(data?.instructions) : ""}
                  </div>
                </div>
                {/* benefits */}
                <div className="view-project-materials-wrapper">
                  <h1 id='benefits' className="header-4 view-project-header-margin">
                    {props.assignment ? "Assignment" : "Project"} Benefits
                  </h1>
                  <div id='benefits_value' className="view-project-materails-list-container">
                    {data ? parse(data?.benefits) : ""}
                  </div>
                </div>
                <div className="view-project-getting-started-container">
                  {/* <h1 className="header-4 view-project-header-margin">
                Getting Started
              </h1>

              <h1 className="text-1a view-project-getting-started-description view-project-color-brown">
                {data?.getting_started}
              </h1> */}

                  <ButtonPrimary
                    id={
                      props.assignment
                        ? `${viewProjectPointer ? "btn_resume" : "btn_start"
                        }_assignment`
                        : getButtonTitle()
                    }
                    title={
                      props.assignment
                        ? `${viewProjectPointer ? "resume" : "start"
                        } assignment`
                        : getButtonTitle()
                    }
                    disabled={type === "Group Project" && assigned}
                    backgroundColor="blue-blue"
                    onClick={() =>
                      props.assignment
                        ? handleClickAssignment()
                        : handleClick()
                    }
                  />
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
