import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { CoinCounter, Dollar } from "../../../assets";
import rightArrow from "../../../assets/images/survey/next-arrow.png";
import leftArrow from "../../../assets/images/survey/previous-arrow.png";
import { Loader } from "../../../components";
import {
  ButtonPrimary,
  ButtonPrimaryOutlined,
} from "../../../components/Buttons/Buttons";
import NoSurveys from "../../../components/NoSurveys/NoSurveys";
import PerformanceRatings from "../../../components/PerformanceRatings/PerformanceRatings";
import ProjectDetailItem from "../../../components/ProjectDetailItem/ProjectDetailItem";
import {
  cleanAssignmentStates,
  getAssignmentOverview,
  getPastAssignments,
  setAssignmentDuration
} from "../../../services/slices/assignmentSlice";
import {
  cleanProjectStates,
  getPastProjects,
  getProjectOverview,
  setProjectInstanceId
} from "../../../services/slices/projectSlice";
import "./PastProjects.css";

export default function PastProjects(props) {
  const [selected, setSelected] = useState("all");
  const { pastProjects, loading, overview } = useSelector(
    (state) => state.project
  );
  const { my_assignments, assignment_loading, assignment_overview } = useSelector(
    (state) => state.assignment
  );
  const [allData, setAllData] = useState(
    props.assignment ? my_assignments : pastProjects
  );
  const [projects, setProjects] = useState(
    props.assignment ? my_assignments : pastProjects
  );
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const getDone = () => {
    return allData?.filter((project) => project.status === "Done")?.length;
  };

  useEffect(() => {
    dispatch(cleanProjectStates()).then(() => {
      dispatch(cleanAssignmentStates()).then(() => {
        if (props.assignment) {
          dispatch(getPastAssignments());
          dispatch(getAssignmentOverview());
        } else {
          dispatch(getPastProjects());
          dispatch(getProjectOverview());
        }
      })
    });
  }, []);

  const [data, setData] = useState([
    {
      name: "Avg. Rating",
      value: 4,
    },
    {
      name: "Highest Rating",
      value: 3.2,
    },
    {
      name: "Lowest Rating",
      value: 3.6,
    },
  ]);

  const [data1, setData1] = useState("");

  const [last5, setLast5] = useState([1, 2, 3, 4, 5]);

  useEffect(() => {
    if (overview) {
      setData((p) => {
        let tmp = JSON.parse(JSON.stringify(p));
        tmp[0].value = overview?.performance?.avg_rating;
        tmp[1].value = overview?.performance?.highest_rating;
        tmp[2].value = overview?.performance?.lowest_rating;
        return tmp;
      });
      setData1(overview?.performance?.total_projects);
      setLast5(overview?.performance?.last_five_projects_ratings);
    }
    if (assignment_overview) {
      setData((p) => {
        let tmp = JSON.parse(JSON.stringify(p));
        tmp[0].value = assignment_overview?.performance?.avg_rating;
        tmp[1].value = assignment_overview?.performance?.highest_rating;
        tmp[2].value = assignment_overview?.performance?.lowest_rating;
        return tmp;
      });
      setData1(assignment_overview?.performance?.total_projects);
      setLast5(assignment_overview?.performance?.last_five_projects_ratings);
    }
  }, [overview, assignment_overview]);

  useEffect(() => {
    if (props.assignment) {
      setProjects(my_assignments);
      setAllData(my_assignments);
    } else {
      setProjects(pastProjects);
      setAllData(pastProjects);
    }
  }, [pastProjects, my_assignments]);

  useEffect(() => {
    if (allData?.length > 0) {
      filterProjects("all");
    }
  }, [allData])

  const filterProjects = (filter) => {
    if (filter === "all") {
      let tmp = [...allData];
      let tmp_response = tmp.filter((project) => project.status !== "pending_cep_approval");
      setProjects([...tmp_response]);
      setSelected("all");
    }
    if (filter === "pending") {
      let tmp = [...allData];
      let tmp_response = tmp.filter((project) => project.status === "Pending" && project.status !== "pending_cep_approval");
      let tmp_response2 = tmp.filter((project) => project.status === "Ongoing" && project.status !== "pending_cep_approval");
      console.log("------tmp_response-----", tmp_response);
      console.log("------tmp_response2-----", tmp_response2);
      setProjects([...tmp_response, ...tmp_response2]);
      setSelected("pending");
    }
    if (filter === "completed") {
      let tmp = [...allData];
      let tmp_response = tmp.filter((project) => project.status === "Done");
      setProjects([...tmp_response]);
      setSelected("completed");
    }
  };

  const filterProjectsCount = (filter) => {
    let count = 0;
    if (allData?.length > 0) {
      if (filter === "all") {
        let tmp = [...allData];
        let tmp_response = tmp.filter((project) => project.status !== "pending_cep_approval");
        count = tmp_response?.length;
      }
      if (filter === "pending") {
        let tmp = [...allData];
        let tmp_response = tmp.filter((project) => project.status === "Pending" && project.status !== "pending_cep_approval");
        let tmp_response2 = tmp.filter((project) => project.status === "Ongoing" && project.status !== "pending_cep_approval");
        count = tmp_response?.length + tmp_response2?.length;
      }
      if (filter === "completed") {
        let tmp = [...allData];
        let tmp_response = tmp.filter((project) => project.status === "Done");
        count = tmp_response?.length;
      }
    }

    return count;
  };


  const handleView = (status, id, instance_id, type) => {
    if (props.assignment) {
      if (status === null || status === "Pending") {
        navigate(`/my_assignments/view_assignment/${id}`);
        // navigate(`/my_assignments/view_assignment/submit/${id}/${instance_id}`);
      } else if (status === "Done") {
        if (type === "Individual") {
          navigate(`/my_assignments/past_submitted_assignment/${instance_id}`);
        } else {
          navigate(`/my_assignments/past_submitted_assignment/${instance_id}`);
          // navigate("/my_projects/submitted_group_project");
        }
      } else if (status === "Ongoing") {
        if (type === "Individual") {
          navigate(`/my_assignments/view_assignment/submit/${id}/${instance_id}`);
        } else {
          navigate(`/my_assignments/view_assignment/submit/${id}/${instance_id}`);
          // navigate("/my_projects/submitted_group_project");
        }
      }
    } else {
      if (status === "Pending") {
        navigate(`/my_projects/view_project/${id}`);
      } else if (status === "Done") {
        if (type === "Individual") {
          navigate(`/my_projects/past_submitted_project/${instance_id}`);
        } else {
          navigate("/my_projects/submitted_group_project");
        }
      } else if (status === "Ongoing") {
        if (type === "Individual") {
          navigate(`/my_projects/view_project/submit/${id}/${instance_id}`);
        } else {
          navigate("/my_projects/submitted_group_project");
        }
      }
    }
  };

  const handleArrowClick = (direction) => {
    if (selected === "all" && direction === "next") {
      setSelected("pending");
      filterProjects("pending");
    }
    if (selected === "pending" && direction === "next") {
      setSelected("completed");
      filterProjects("completed");
    }
    if (selected === "completed" && direction === "next") {
      setSelected("all");
      filterProjects("all");
    }
    if (selected === "all" && direction === "previous") {
      setSelected("completed");
      filterProjects("completed");
    }
    if (selected === "completed" && direction === "previous") {
      setSelected("previous");
      filterProjects("previous");
    }
    if (selected === "previous" && direction === "previous") {
      setSelected("all");
      filterProjects("all");
    }
  };

  return (
    <div className="past-projects-container">
      <h1 className="header-1" id={`${props.assignment ? "My Assignments" : "My Projects"}`}>
        {props.assignment ? "My Assignments" : "My Projects"}
      </h1>
      {/* Buttons */}
      {allData?.length !== 0 && (
        <div className="requested-survey-filter-button-container past-projects-filter-button-container">
          <div className="requested-survey-filter-button-wrapper-1">
            {selected === "all" ? (
              <ButtonPrimary
                id={`All (${filterProjectsCount("all")})`}
                rounded
                backgroundColor="blue-blue"
                title={`All (${filterProjectsCount("all")})`}
                onClick={() => {
                  filterProjects("all");
                }}
              />
            ) : (
              <ButtonPrimaryOutlined
                id={`All (${filterProjectsCount("all")})`}
                rounded
                backgroundColor="blue-blue"
                title={`All (${filterProjectsCount("all")})`}
                onClick={() => {
                  filterProjects("all");
                }}
              />
            )}
          </div>
          <div className="requested-survey-filter-button-wrapper-2">
            {selected === "completed" ? (
              <ButtonPrimary
                id={`${props.assignment ? "Assignments" : "Projects"
                  } Done (${filterProjectsCount("completed")})`}
                rounded
                backgroundColor="blue-blue"
                title={`${props.assignment ? "Assignments" : "Projects"
                  } Done (${filterProjectsCount("completed")})`}
                onClick={() => {
                  filterProjects("completed");
                }}
              />
            ) : (
              <ButtonPrimaryOutlined
                id={`${props.assignment ? "Assignments" : "Projects"
                  } Done (${filterProjectsCount("completed")})`}
                rounded
                backgroundColor="blue-blue"
                title={`${props.assignment ? "Assignments" : "Projects"
                  } Done (${filterProjectsCount("completed")})`}
                onClick={() => {
                  filterProjects("completed");
                }}
              />
            )}
          </div>
          <div className="requested-survey-filter-button-wrapper-3">
            {selected === "pending" ? (
              <ButtonPrimary
                id={`${props.assignment ? "Assignments" : "Projects"
                  } Pending (${filterProjectsCount("pending")})`}
                rounded
                backgroundColor="blue-blue"
                title={`${props.assignment ? "Assignments" : "Projects"
                  } Pending (${filterProjectsCount("pending")})`}
                onClick={() => {
                  filterProjects("pending");
                }}
              />
            ) : (
              <ButtonPrimaryOutlined
                id={`${props.assignment ? "Assignments" : "Projects"
                  } Pending (${filterProjectsCount("pending")})`}
                rounded
                backgroundColor="blue-blue"
                title={`${props.assignment ? "Assignments" : "Projects"
                  } Pending (${filterProjectsCount("pending")})`}
                onClick={() => {
                  filterProjects("pending");
                }}
              />
            )}
          </div>
        </div>
      )}
      <div className="requested-surveys-navigate-container past-projects-navigate-container">
        <img
          src={leftArrow}
          alt="arrow"
          className="rquested-survey-left-arrow requested-survey-arrow"
          onClick={() => handleArrowClick("previous")}
        />
        {selected === "all" ? (
          <ButtonPrimary
            id={`all (${allData?.length})`}
            rounded
            backgroundColor="blue-blue"
            title={`all (${allData?.length})`}
          />
        ) : selected === "completed" ? (
          <ButtonPrimary
            id={`${props.assignment ? "Assignments" : "Projects"
              } Done (${getDone()})`}
            rounded
            backgroundColor="blue-blue"
            title={`${props.assignment ? "Assignments" : "Projects"
              } Done (${getDone()})`}
          />
        ) : (
          <ButtonPrimary
            id={`${props.assignment ? "Assignments" : "Projects"} Pending (${allData?.length - getDone()
              })`}
            rounded
            backgroundColor="blue-blue"
            title={`${props.assignment ? "Assignments" : "Projects"} Pending (${allData?.length - getDone()
              })`}
          />
        )}
        <img
          src={rightArrow}
          alt="arrow"
          className="rquested-survey-right-arrow requested-survey-arrow"
          onClick={() => handleArrowClick("next")}
        />
      </div>
      <div className="past-projects-sub-container">
        {/* cards */}
        {(props.assignment ? assignment_loading : loading) ? (
          <Loader />
        ) : (
          <div className="past-projects-list-container">
            {projects?.length !== 0 ? (
              projects?.map((project, index) => {
                if (project.type === "Individual" || props.assignment) {
                  return (
                    <ProjectDetailItem
                      btnDisabled={project?.access_status === false}
                      key={index}
                      assignment={props.assignment}
                      title={project.name}
                      date={props.assignment ? project.date : project.due_date}
                      type={project.type}
                      complete={project.status}
                      coins={project?.token || 200}
                      assigned={project.assigned}
                      submit_date={project?.submit_date || ""}
                      feedback_status={project?.feedback_status || ""}
                      feedback={
                        project.feedback_to_candidate
                          ? project.feedback_to_candidate
                          : ""
                      }
                      onClick={() => {
                        dispatch(setProjectInstanceId(project.instance_id));
                        handleView(
                          project.status,
                          project.id,
                          project.instance_id,
                          project.type
                        );
                        if (props.assignment) {
                          dispatch(setAssignmentDuration(project.duration));
                        }
                      }}
                    />
                  );
                }
              })
            ) : (
              <div className="recommended-projects-no-data-container">
                <NoSurveys
                  text={`No Past ${props.assignment ? "Assignment" : "Projects"
                    }`}
                />
              </div>
            )}
          </div>
        )}
        {/* preformance and tip container */}
        {allData?.length !== 0 && (
          <div className="performance-tip-container">
            <PerformanceRatings
              project
              header="Your Performance"
              subHeader={
                props.assignment ? "Total Assignments" : "Total Projects"
              }
              type={
                props.assignment ? "Assignments" : "Projects"
              }
              subHeaderValue={data1}
              data={data}
              last5={last5}
            />
            <div className="shadow-sm bg-white earn-box mt-5">
              <div className="mx-2 mt-2 text" id={`coin_text`}>
                Get more then 4.0 Rating in Project & earn{" "}
                <img className="my-auto" src={Dollar} height={15} alt="" />{" "}
                <span className="coin-count" id={`coin`}>200</span>
              </div>
              <div className="d-flex justify-content-end align-items-end">
                <img
                  className="ms-5 me-3"
                  src={CoinCounter}
                  height={90}
                  alt=""
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
