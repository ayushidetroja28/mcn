import React, { useState } from "react";
import ReactApexChart from "react-apexcharts";
import { Col, Row } from "reactstrap";
import totalProject from "../../../assets/images/survey/total_projects.png";
import completedProject from "../../../assets/images/survey/completed_projects.png";
import inProgress from "../../../assets/images/survey/project_in_progress.png";
import outSchedule from "../../../assets/images/survey/out_of_schedule.png";
import { CoinCounter, Dollar } from "../../../assets";
import PerformanceRatings from "../../../components/PerformanceRatings/PerformanceRatings";
import "./Overview.css";
import NotificationModal from "./NotificationModal";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { getProjectOverview } from "../../../services/slices/projectSlice";
import { useSelector } from "react-redux";
import { Loader } from "../../../components";
import { getAssignmentOverview } from "../../../services/slices/assignmentSlice";
import { ButtonPrimary } from "../../../components/Buttons/Buttons";
import jobsImage from "../../../assets/images/survey/group-57@3x.png";
import { useNavigate } from "react-router-dom";
import { getTokenForTaskApi } from "../../../services/slices/tokenSlice";
import { PieChart } from "./PieChart";
import { getJobOverview } from "../../../services/slices/jobSlice";
import ReactPlayer from "react-player";

const OverView = (props) => {
  const dispatch = useDispatch();
  const { overview, loading } = useSelector((state) => state.project);
  const { assignment_overview, assignement_loading } = useSelector(
    (state) => state.assignment
  );
  const { job_overview } = useSelector((state) => state.job);
  const navigate = useNavigate();
  const [ratingPath, setRatingPath] = useState("assignment_rating");
  const [showGraph, setShowGraph] = useState(true);
  console.log("----ratingPath------", overview);
  useEffect(() => {
    if (props.jobs) {
      dispatch(getJobOverview());
    } else if (!props.assignment) {
      dispatch(getProjectOverview());
      setRatingPath("project_rating");
    } else {
      dispatch(getAssignmentOverview());
      setRatingPath("assignment_rating");
    }
  }, [props.assignment]);

  const DashboardBox = ({ icon, point, name, box }) => (
    <div id={`div_${name}`} className={`${box} project-overview-dashboard-container`}>
      <div id={`sub_div_${name}`} className="project-overview-sub-container">
        <div id={`overview_div_${name}`} className="icon overview-icon-container">
          <img id={`icon_${name}`} src={icon} height={15} alt="icon" />
        </div>
        <div className="">
          <div id={`point_${name}_${point}`} className="box-points">{point}</div>
          <div id={`box_${name}`} className="box-name">{name}</div>
        </div>
      </div>
    </div>
  );

  const series = props.jobs
    ? [1, 2, 3, 4]
    : props.assignment
      ? [assignment_overview?.completed, assignment_overview?.pending]
      : [overview?.completed, overview?.pending];
  // const series = [1,2,0];

  const options = {
    chart: {
      width: 380,
      type: "pie",
    },
    labels: props.jobs
      ? ["Recommended jobs", "Applied Jobs", "Saved Jobs", "Job Offers"]
      : ["Completed", "Pending"],
    plotOptions: {
      pie: {
        size: 200,
        dataLabels: {
          offset: -20,
        },
      },
    },
    dataLabels: {
      dropShadow: { enabled: false },
      style: {
        fontSize: "14px",
        fontFamily: "Montserrat, Arial, sans-serif",
        fontWeight: "normal",
      },
    },
    responsive: [
      {
        breakpoint: 480,
        options: {
          chart: {
            width: 200,
            height: 500,
          },
          legend: {
            position: "bottom",
          },
        },
      },
    ],
  };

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

  const [token, setToken] = useState(0);

  useEffect(() => {
    dispatch(getTokenForTaskApi({ task: ratingPath })).then((res) =>
      setToken(res?.data?.response?.token_credits || 0)
    );
  }, [ratingPath]);

  const checkForJobsGraph = (
    recommended_jobs,
    applied_jobs,
    saved_jobs,
    job_offers
  ) => {
    if (
      recommended_jobs === 0 &&
      applied_jobs === 0 &&
      saved_jobs === 0 &&
      job_offers
    ) {
      setShowGraph(false);
    }
  };

  const checkForProjectGraph = (completed, pending) => {
    if (completed === 0 && pending === 0) {
      setShowGraph(false);
    }
  };

  const checkForAssignmentGraph = (completed, pending) => {
    if (completed === 0 && pending === 0) {
      setShowGraph(false);
    }
  };

  useEffect(() => {
    props.jobs
      ? checkForJobsGraph(
        job_overview?.overview?.recommended_jobs,
        job_overview?.overview?.applied_jobs,
        job_overview?.overview?.saved_jobs,
        job_overview?.overview?.job_offers
      )
      : props.assignment
        ? checkForAssignmentGraph(
          assignment_overview?.completed,
          assignment_overview?.pending
        )
        : checkForProjectGraph(overview?.completed, overview?.pending);
  }, []);

  return (
    <div className="project-overview-main-container">
      {/* <NotificationModal /> */}
      <div>
        <h4 className="header-1" id='h4_overview'>Overview</h4>
      </div>
      {loading && assignement_loading ? (
        <Loader />
      ) : (
        <div className="projects-overview-sub-container">
          <div className="project_overview-sub-sub-wrapper over-view">
            <div className="projects-overview-top-container">
              <DashboardBox
                icon={totalProject}
                point={
                  props.jobs
                    ? job_overview?.overview?.recommended_jobs
                    : props.assignment
                      ? assignment_overview?.total
                      : overview?.total
                }
                name={props.jobs ? "Recommended jobs" : "Total Projects"}
                box="total_projects"
              />
              <DashboardBox
                icon={completedProject}
                point={
                  props.jobs
                    ? job_overview?.overview?.applied_jobs
                    : props.assignment
                      ? assignment_overview?.completed
                      : overview?.completed
                }
                name={props.jobs ? "Applied Jobs" : "Completed"}
                box="completed"
              />
              <DashboardBox
                icon={inProgress}
                point={
                  props.jobs
                    ? job_overview?.overview?.saved_jobs
                    : props.assignment
                      ? assignment_overview?.pending
                      : overview?.pending
                }
                name={props.jobs ? "Saved Jobs" : "Pending"}
                box="in_progress"
              />
              {props.jobs && (
                <DashboardBox
                  icon={outSchedule}
                  point={
                    props.jobs
                      ? job_overview?.overview?.job_offers
                      : props.assignment
                        ? assignment_overview?.out_of_schedule
                        : overview?.out_of_schedule
                  }
                  name="Job Offers"
                  box="out_of_schedule"
                />
              )}
            </div>
            {showGraph && (
              <Row className="">
                <Col>
                  <div className="project-chart-main-container">
                    <div className="">
                      <h4 className="header-2" id="overall_graphical">
                        Overall Graphical Representation
                      </h4>
                    </div>
                    <div className="chart-bg d-flex justify-content-center align-content-center p-4 project-chart-wrapper">
                      <PieChart
                        jobs={props.jobs}
                        data={
                          props.jobs
                            ? [
                              job_overview?.overview?.recommended_jobs,
                              job_overview?.overview?.applied_jobs,
                              job_overview?.overview?.saved_jobs,
                              job_overview?.overview?.job_offers,
                            ]
                            : props.assignment
                              ? [
                                assignment_overview?.completed,
                                assignment_overview?.pending,
                              ]
                              : [overview?.completed, overview?.pending]
                        }
                        label={
                          props.jobs
                            ? [
                              "Recommended jobs",
                              "Applied Jobs",
                              "Saved Jobs",
                              "Job Offers",
                            ]
                            : ["Completed", "Pending"]
                        }
                      />
                    </div>
                  </div>
                </Col>
              </Row>
            )}
          </div>

          {!props.jobs && (
            <div className="projects-overview-container">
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
                <div className="mx-2 mt-2 text" id={`text_coin_count`}>
                  <span id={`get_more_then`}>Get more then </span>
                  <span className="feedback-count" id={`get_more_then_rating`}>4.0</span> Rating in{" "}
                  {ratingPath === "project_rating"
                    ? "Projects"
                    : "Assignments"}{" "}
                  & earn{" "}
                  <img
                    className="my-auto"
                    src={Dollar}
                    height={15}
                    alt=""
                  />{" "}
                  <span className="coin-count" id={`token_${token}`}>{token}</span>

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
          {props.jobs && (
            <div className="project-overview-jobs-side-container">
              <div className="project-overview-jobs-side-container-wrapper">
                <h1 className="title-4" id={`job_profile_text`}>
                  Your Job profile form is already filled.
                </h1>
                <h1 className="text-tiny-normal-11 project-overview-jobs-side-container-text" id={`job_profile_congrats`}>
                  Congrats! Filling up the form has made you appear in the
                  search results of the recruiters.
                </h1>
                <div className="project-overview-jobs-side-container-button-wrapper">
                  <ButtonPrimary
                    id={`job_profile_form_btn`}
                    title="job profile form"
                    backgroundColor="blue-blue"
                    onClick={() => navigate("/jobs_overview/job_change")}
                  />
                </div>
                <img
                  id={`job_profile_image`}
                  src={jobsImage}
                  alt="project-overview"
                  className="project-overview-job-side-container-image"
                />
              </div>
              <div className="project-overview-tooltip-container">
                <div className="card mt-2">
                  <div className="upcoming d-flex project-overview-tooltip-wrapper">
                    <div className="p-3">
                      <span id={`get_more_then`}>Get more then </span>
                      <span className="feedback-count" id={`get_more_then_rating`}>4.0</span> Rating in{" "}
                      {ratingPath === "project_rating"
                        ? "Project"
                        : "Assignment"}{" "}
                      & earn{" "}
                      <img
                        className="my-auto"
                        src={Dollar}
                        height={15}
                        alt=""
                      />{" "}
                      <span className="coin-count" id={`token_${token}`}>{token}</span>
                    </div>
                    <img
                      className="mt-2"
                      src={CoinCounter}
                      height={90}
                      alt=""
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default OverView;
