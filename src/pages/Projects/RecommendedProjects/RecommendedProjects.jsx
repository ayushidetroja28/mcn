import { useState } from "react";
import {
  ButtonPrimary,
  ButtonPrimaryOutlined,
} from "../../../components/Buttons/Buttons";
import ProjectCard from "../../../components/ProjectCard/ProjectCard";
import "./RecommendedProjects.css";
import { useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import {
  getProjectDetails,
  getRecommendedProjects,
} from "../../../services/slices/projectSlice";
import {
  getAssignmentDetails,
  getRecommendedAssignments,
} from "../../../services/slices/assignmentSlice";
import { Loader } from "rsuite";
import leftArrow from "../../../assets/images/survey/previous-arrow.png";
import rightArrow from "../../../assets/images/survey/next-arrow.png";
import NoSurveys from "../../../components/NoSurveys/NoSurveys";

export default function RecommendedProjects(props) {
  const navigate = useNavigate();
  const [selected, setSelected] = useState("all");
  const dispatch = useDispatch();
  const { recommended_projects, loading } = useSelector(
    (state) => state.project
  );
  const { recommended_assignments, assignment_loading } = useSelector(
    (state) => state.assignment
  );
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    if (!props.assignment) {
      dispatch(getRecommendedProjects());
    } else {
      dispatch(getRecommendedAssignments());
    }
  }, []);

  const [data, setData] = useState(
    props.assignment ? recommended_assignments : recommended_projects
  );

  useEffect(() => {
    setData(props.assignment ? recommended_assignments : recommended_projects);
  }, [recommended_assignments, recommended_projects]);

  useEffect(() => {
    if (props.assignment && !assignment_loading) {
      setShowLoader(assignment_loading);
    }
    if (!props.assignment && !loading) {
      setShowLoader(loading);
    }
  }, [assignment_loading, loading]);

  const getIndividual = () => {
    if (recommended_projects?.length > 0) {
      if (!recommended_projects) return 0;
      return (recommended_projects || [])?.filter((survey) =>
        survey.type.includes("Individual")
      ).length;
    } else {
      return 0
    }
  };
  const getGroup = () => {
    if (recommended_projects?.length > 0) {
      if (!recommended_projects) return 0;
      return (recommended_projects || [])?.filter((survey) =>
        survey.type.includes("Group")
      ).length;
    } else {
      return 0
    }
  };
  const filterSurvey = (filter) => {
    if (filter === "all") {
      setData(recommended_projects);
      setSelected("all");
    }
    if (filter === "individual") {
      let tmp = [...recommended_projects];
      let tmp_response = tmp.filter((survey) =>
        survey.type.includes("Individual")
      );
      setData([...tmp_response]);
      setSelected("individual");
    }
    if (filter === "group") {
      let tmp = [...recommended_projects];
      let tmp_response = tmp.filter((survey) => survey.type.includes("Group"));
      setData([...tmp_response]);
      setSelected("group");
    }
  };

  const handleViewProject = (id) => {
    // dispatch(getProjectDetails(id)).then(() => {
    //   navigate(`/recommended_projects/view_project/${id}`);
    // });
    navigate(`/recommended_projects/view_project/${id}`);
  };

  const handleViewAssignment = (id) => {
    // dispatch(getAssignmentDetails(id)).then(() => {
    //   navigate(`/recommended_assignments/view_assignment/${id}`);
    // });
    navigate(`/recommended_assignments/view_assignment/${id}`);
  };

  const handleArrowClick = (direction) => {
    if (selected === "all" && direction === "next") {
      setSelected("individual");
      filterSurvey("individual");
    }
    if (selected === "individual" && direction === "next") {
      setSelected("group");
      filterSurvey("group");
    }
    if (selected === "group" && direction === "next") {
      setSelected("all");
      filterSurvey("all");
    }
    if (selected === "all" && direction === "previous") {
      setSelected("group");
      filterSurvey("group");
    }
    if (selected === "group" && direction === "previous") {
      setSelected("individual");
      filterSurvey("individual");
    }
    if (selected === "individual" && direction === "previous") {
      setSelected("all");
      filterSurvey("all");
    }
  };

  return (
    <div className="recommended-projects-container">
      <h1
        id={`recommended_header`}
        className={`header-1 ${props.assignment ? "recommended-projects-assignment-header" : ""
          }`}
      >
        {props.assignment ? "Recommended Assignments" : "Recommended Projects"}
      </h1>
      {(props.assignment ? assignment_loading : loading) ? (
        <Loader />
      ) : (
        <>
          {!props.assignment && (
            <div id={`recommended_filter`} className="requested-survey-filter-button-container recommended-projects-filter-button-container">
              <div className="requested-survey-filter-button-wrapper-1">
                {selected === "all" ? (
                  <ButtonPrimary
                    id={`recommended_${`all (${data?.length})`}`}
                    rounded
                    backgroundColor="blue-blue"
                    title={`all (${data?.length})`}
                    onClick={() => filterSurvey("all")}
                  />
                ) : (
                  <ButtonPrimaryOutlined
                    id={`recommended_${`all (${data?.length})`}`}
                    rounded
                    backgroundColor="blue-blue"
                    title={`all (${data?.length})`}
                    onClick={() => filterSurvey("all")}
                  />
                )}
              </div>
              <div className="requested-survey-filter-button-wrapper-2">
                {selected === "individual" ? (
                  <ButtonPrimary
                    id={`recommended_${`Individual Project (${getIndividual()})`}`}
                    rounded
                    backgroundColor="blue-blue"
                    title={`Individual Project (${getIndividual()})`}
                    onClick={() => filterSurvey("individual")}
                  />
                ) : (
                  <ButtonPrimaryOutlined
                    id={`recommended_${`Individual Project (${getIndividual()})`}`}
                    rounded
                    backgroundColor="blue-blue"
                    title={`Individual Project (${getIndividual()})`}
                    onClick={() => filterSurvey("individual")}
                  />
                )}
              </div>
              <div className="requested-survey-filter-button-wrapper-3">
                {selected === "group" ? (
                  <ButtonPrimary
                    id={`recommended_${`Group Project (${getGroup()})`}`}
                    rounded
                    backgroundColor="blue-blue"
                    title={`Group Project (${getGroup()})`}
                    onClick={() => filterSurvey("group")}
                  />
                ) : (
                  <ButtonPrimaryOutlined
                    id={`recommended_${`Group Project (${getGroup()})`}`}
                    rounded
                    backgroundColor="blue-blue"
                    title={`Group Project (${getGroup()})`}
                    onClick={() => filterSurvey("group")}
                  />
                )}
              </div>
            </div>
          )}
          <div className="requested-surveys-navigate-container recommended-projects-navigate-container">
            <img
              id={`recommended_previous_btn`}
              src={leftArrow}
              alt="arrow"
              className="rquested-survey-left-arrow requested-survey-arrow"
              onClick={() => handleArrowClick("previous")}
            />
            {selected === "all" ? (
              <ButtonPrimary
                id={`recommended_${`all (${data?.length})`}`}
                rounded
                backgroundColor="blue-blue"
                title={`all (${data?.length})`}
              // onClick={() => filterSurvey("all")}
              />
            ) : selected === "individual" ? (
              <ButtonPrimary
                id={`recommended_${`Individual Project (${getIndividual()})`}`}
                rounded
                backgroundColor="blue-blue"
                title={`Individual Project (${getIndividual()})`}
              // onClick={() => filterSurvey("pending")}
              />
            ) : (
              <ButtonPrimary
                id={`recommended_${`Group Project (${getGroup()})`}`}
                rounded
                backgroundColor="blue-blue"
                title={`Group Project (${getGroup()})`}
              // onClick={() => filterSurvey("completed")}
              />
            )}
            <img
              id={`recommended_next_btn`}
              src={rightArrow}
              alt="arrow"
              className="rquested-survey-right-arrow requested-survey-arrow"
              onClick={() => handleArrowClick("next")}
            />
          </div>

          <div className="recommended-projects-card-list-container">
            {data?.length !== 0 ? (
              data?.map((item, index) => {
                return (
                  <ProjectCard
                    assignment={props.assignment}
                    key={index}
                    completed={item.status}
                    name={item.name}
                    type={props.assignment ? item.time_left : item.type}
                    level={item.difficulty ? item.difficulty : "-"}
                    date={item.date}
                    skills={item.skills_list}
                    coins={200}
                    onClick={() => {
                      if (props.assignment) {
                        handleViewAssignment(item.id);
                      } else {
                        handleViewProject(item.id);
                      }
                    }}
                  />
                );
              })
            ) : (
              <div className="recommended-projects-no-data-container">
                <NoSurveys
                  text={`No Recommended ${props.assignment ? "Assignment" : "Projects"
                    }`}
                />
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
