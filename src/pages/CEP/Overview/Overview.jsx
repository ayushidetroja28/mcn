import TimeCommitment from "./TimeCommitment/TimeCommitment";
import "./Overview.css";
import CEPStructure from "./CEPStructure/CEPStructure";
import SkillsCovered from "./SkillsCovered/SkillsCovered";
import CoachDetails from "./CoachDetails/CoachDetails";
import EligibleJobs from "./EligibleJobs/EligibleJobs";
import SalaryHike from "./SalaryHike/SalaryHike";
import buildingImage from "../../../assets/images/survey/building@3x.png";
import trophyCup from "../../../assets/images/survey/trophy-cup-silhouette@3x.png";
import ReactApexChart from "react-apexcharts";
import { useEffect, useRef } from "react";
import { useDispatch } from "react-redux";
import { getCEPOverview } from "../../../services/slices/cepSlice";
import { useSelector } from "react-redux";
import { useState } from "react";
import Loader from "../../../components/Loader/Loader";
import { dummy_cep } from "./dummy";
import GanttChart from "./GanttChart/GanttChart";
import LineChart from "./LineChart/LineChart";
import cirlceChartImage from "../../../assets/images/survey/circle-chart.png";
import cirlceChartImageWhite from "../../../assets/images/survey/circle-chart-white.png";
import ganttChartImage from "../../../assets/images/survey/gantt-chart.png";
import ganttChartImageWhite from "../../../assets/images/survey/gantt-chart-white.png";
import lineChartImage from "../../../assets/images/survey/line-chart.png";
import lineChartImageWhite from "../../../assets/images/survey/line-chart-white.png";
import dropDown from "../../../assets/images/survey/clip-1346-copy-3@3x.png";
import { BubbleChart } from "./BubbleChart/BubbleChart";
import { getDatasetAtEvent } from "react-chartjs-2";

let mS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "June",
  "July",
  "Aug",
  "Sept",
  "Oct",
  "Nov",
  "Dec",
];

function getHeader(text) {
  if (text === "trainings") {
    return "Learnings";
  }
  if (text === "interviews") {
    return "Interviews";
  }
  if (text === "tests") {
    return "Tests";
  }
  if (text === "mentoring_sessions") {
    return "Mentoring Sessions";
  }
  if (text === "coaching_sessions") {
    return "Coaching Sessions";
  }
  if (text === "projects") {
    return "Projects";
  }
  if (text === "assignments") {
    return "Assignments";
  }
}

export default function CEPOverview() {
  const dispatch = useDispatch();
  const { cep_overview } = useSelector((state) => state.cep);
  // let cep_overview = dummy_cep;
  const [startDate, setStartDate] = useState(null);
  const [lastDate, setLasttDate] = useState(null);
  const [eachDayDifference, setEachDayDifference] = useState(null);
  const [dataLoaded, setDataLoaded] = useState(true);
  const [totalBubbles, setTotalBubbles] = useState(null);
  const [toolTipKey, setToolTipKey] = useState([
    "trainings",
    "interviews",
    "tests",
    "mentoring_sessions",
    "coaching_sessions",
    "projects",
    "assignments",
  ]);
  const [periods, setPeriods] = useState(["WEEKS", "MONTH"]);
  const [period, setPeriod] = useState(periods[1]);
  const [initialPeriodChange, setInitialPeriodChange] = useState(true);
  const [type, setType] = useState("bubble");
  const [xAxisMax, setXAxisMax] = useState(null);
  const [totalHours, setTotalHours] = useState(null);
  const [sorted, setSorted] = useState(null);
  let count = 0;

  function getBubbleData(
    data,
    startDate,
    eachDayDifference,
    title,
    totalBubbles,
    period
  ) {
    // let tmp_obj = {
    //   name: title,
    //   data: [],
    // };
    let backColor;
    if (title === "Trainings") {
      backColor = "rgba(255, 92, 200, 0.5)";
    }
    if (title === "Interviews") {
      backColor = "rgba(226, 228, 141, 0.7)";
    }
    if (title === "Tests") {
      backColor = "rgba(117, 205, 219, 0.7)";
    }
    if (title === "Mentoring Sessions") {
      backColor = "#47d59f";
    }
    if (title === "Coaching Sessions") {
      backColor = "#e45756";
    }
    if (title === "Projects") {
      backColor = "#cace41";
    }
    if (title === "Assignments") {
      backColor = "#f4b36d";
    }
    let tmp_obj = {
      label: title,
      data: [],
      backgroundColor: backColor,
    };
    let tmp_arr = [];
    data?.forEach((item, index) => {
      let totalDiff =
        (new Date(lastDate).getTime() - new Date(startDate).getTime()) /
        (1000 * 3600 * 24);
      let tmp = [];
      let diff =
        (new Date(item.start_date).getTime() - new Date(startDate).getTime()) /
        (1000 * 3600 * 24);

      tmp.push(diff * eachDayDifference);
      if (diff * eachDayDifference === 0) {
        tmp.push(0);
      } else {
        tmp.push((diff / totalDiff) * 100);
      }
      if (item.resource_details.days) {
        if (item.resource_details.days < 8) {
          tmp.push(8);
        } else {
          tmp.push(+item.resource_details.days);
        }
      } else {
        tmp.push(8);
      }
      tmp_arr.push(tmp);
      count++;
    });
    tmp_obj.data = tmp_arr;
    return tmp_obj;
  }

  function getStartDate(...arr) {
    let dividend;
    let totalHours = 0;
    if (period === "WEEKS") {
      dividend = 7;
    } else {
      dividend = 30;
    }
    let tmp = [];
    arr.forEach((element) => {
      tmp.push(...element);
    });
    let sorted_arr = tmp.sort(
      (a, b) =>
        new Date(a.start_date).getTime() - new Date(b.start_date).getTime()
    );
    sorted_arr.forEach((data) => {
      totalHours = totalHours + data.resource_details.duration;
    });
    let startDate = new Date(sorted_arr[0]?.start_date);
    let lastDate = new Date(sorted_arr[sorted_arr.length - 1]?.start_date);
    let Difference_In_Time = lastDate.getTime() - startDate.getTime();
    let Difference_In_Days = Difference_In_Time / (1000 * 3600 * 24);
    let xAxisMax = Difference_In_Days / dividend;
    let eachDayDifference = xAxisMax / Difference_In_Days;
    return {
      startDate,
      lastDate,
      eachDayDifference,
      totalBubbles: sorted_arr.length,
      sorted: sorted_arr,
      xAxisMax,
      totalHours,
    };
  }

  useEffect(() => {
    dispatch(getCEPOverview());
  }, []);

  useEffect(() => {
    if (cep_overview && cep_overview.cep_plan[0]) {
      setStartDate(
        getStartDate(
          cep_overview.cep_plan[0].cep_resources.trainings.resources,
          cep_overview.cep_plan[0].cep_resources.interviews.resources,
          cep_overview.cep_plan[0].cep_resources.tests.resources,
          cep_overview.cep_plan[0].cep_resources.mentoring_sessions.resources,
          cep_overview.cep_plan[0].cep_resources.coaching_sessions.resources,
          cep_overview.cep_plan[0].cep_resources.projects.resources,
          cep_overview.cep_plan[0].cep_resources.assignments.resources
        ).startDate
      );
      setLasttDate(
        getStartDate(
          cep_overview.cep_plan[0].cep_resources.trainings.resources,
          cep_overview.cep_plan[0].cep_resources.interviews.resources,
          cep_overview.cep_plan[0].cep_resources.tests.resources,
          cep_overview.cep_plan[0].cep_resources.mentoring_sessions.resources,
          cep_overview.cep_plan[0].cep_resources.coaching_sessions.resources,
          cep_overview.cep_plan[0].cep_resources.projects.resources,
          cep_overview.cep_plan[0].cep_resources.assignments.resources
        ).lastDate
      );
      setEachDayDifference(
        getStartDate(
          cep_overview.cep_plan[0].cep_resources.trainings.resources,
          cep_overview.cep_plan[0].cep_resources.interviews.resources,
          cep_overview.cep_plan[0].cep_resources.tests.resources,
          cep_overview.cep_plan[0].cep_resources.mentoring_sessions.resources,
          cep_overview.cep_plan[0].cep_resources.coaching_sessions.resources,
          cep_overview.cep_plan[0].cep_resources.projects.resources,
          cep_overview.cep_plan[0].cep_resources.assignments.resources
        ).eachDayDifference
      );
      setTotalBubbles(
        getStartDate(
          cep_overview.cep_plan[0].cep_resources.trainings.resources,
          cep_overview.cep_plan[0].cep_resources.interviews.resources,
          cep_overview.cep_plan[0].cep_resources.tests.resources,
          cep_overview.cep_plan[0].cep_resources.mentoring_sessions.resources,
          cep_overview.cep_plan[0].cep_resources.coaching_sessions.resources,
          cep_overview.cep_plan[0].cep_resources.projects.resources,
          cep_overview.cep_plan[0].cep_resources.assignments.resources
        ).totalBubbles
      );
      setXAxisMax(
        getStartDate(
          cep_overview.cep_plan[0].cep_resources.trainings.resources,
          cep_overview.cep_plan[0].cep_resources.interviews.resources,
          cep_overview.cep_plan[0].cep_resources.tests.resources,
          cep_overview.cep_plan[0].cep_resources.mentoring_sessions.resources,
          cep_overview.cep_plan[0].cep_resources.coaching_sessions.resources,
          cep_overview.cep_plan[0].cep_resources.projects.resources,
          cep_overview.cep_plan[0].cep_resources.assignments.resources
        ).xAxisMax
      );
      setTotalHours(
        getStartDate(
          cep_overview.cep_plan[0].cep_resources.trainings.resources,
          cep_overview.cep_plan[0].cep_resources.interviews.resources,
          cep_overview.cep_plan[0].cep_resources.tests.resources,
          cep_overview.cep_plan[0].cep_resources.mentoring_sessions.resources,
          cep_overview.cep_plan[0].cep_resources.coaching_sessions.resources,
          cep_overview.cep_plan[0].cep_resources.projects.resources,
          cep_overview.cep_plan[0].cep_resources.assignments.resources
        ).totalHours
      );
      setSorted(
        getStartDate(
          cep_overview.cep_plan[0].cep_resources.trainings.resources,
          cep_overview.cep_plan[0].cep_resources.interviews.resources,
          cep_overview.cep_plan[0].cep_resources.tests.resources,
          cep_overview.cep_plan[0].cep_resources.mentoring_sessions.resources,
          cep_overview.cep_plan[0].cep_resources.coaching_sessions.resources,
          cep_overview.cep_plan[0].cep_resources.projects.resources,
          cep_overview.cep_plan[0].cep_resources.assignments.resources
        ).sorted
      );
    }
  }, [cep_overview, period]);

  useEffect(() => {
    if (startDate && lastDate && initialPeriodChange) {
      let Difference_In_Time = lastDate.getTime() - startDate.getTime();
      let Difference_In_Days = Difference_In_Time / (1000 * 3600 * 24);
      if (Difference_In_Days > 60) {
        setPeriod(periods[1])
      } else {
        setPeriod(periods[0])
      }
      setInitialPeriodChange(false)
    }
  }, [startDate, lastDate]);

  return (
    <div className="cep-overview-container">
      {cep_overview ? (
        <>
          <div className="cep-overview-first-row">
            <div className="cep-overview-first-row-top">
              <div className="cep-overview-chart-selector-button-rows">
                <h1 className="text-1bb cep-overview-chart-selector-header">
                  Chart Type
                </h1>
                <div className="cep-overview-chart-selector-button-rows-container">
                  <div
                    className={`cep-overview-chart-selector-cirlce-container ${type === "bubble"
                      ? "cep-overview-chart-selector-cirlce-container-active"
                      : ""
                      }`}
                    onClick={() => setType("bubble")}
                  >
                    <img
                      src={
                        type === "bubble"
                          ? cirlceChartImageWhite
                          : cirlceChartImage
                      }
                      alt="cirlce"
                      className="cep-overview-chart-image cep-overview-cirlce-chart-image"
                    />
                  </div>
                  {/* <div
                    className={`cep-overview-chart-selector-gantt-container ${type === "gantt"
                      ? "cep-overview-chart-selector-gantt-container-active"
                      : ""
                      }`}
                    onClick={() => setType("gantt")}
                  >
                    <img
                      src={
                        type === "gantt"
                          ? ganttChartImageWhite
                          : ganttChartImage
                      }
                      alt="gantt"
                      className="cep-overview-chart-image cep-overview-gantt-chart-image"
                    />
                  </div>
                  <div
                    className={`cep-overview-chart-selector-line-container ${type === "line"
                      ? "cep-overview-chart-selector-line-container-active"
                      : ""
                      }`}
                    onClick={() => setType("line")}
                  >
                    <img
                      src={
                        type === "line" ? lineChartImageWhite : lineChartImage
                      }
                      alt="line"
                      className="cep-overview-chart-image cep-overview-line-chart-image"
                    />
                  </div> */}
                </div>
              </div>
              <div className="cep-overview-period-selector-container">
                <h1 className="text-1bb cep-overview-chart-selector-header">
                  Period
                </h1>
                <div className="template-selector-conatiner-main">
                  <div className="template-selector-container">
                    <p className="template-selected-value text-1">{period}</p>
                    <img
                      className="template-selection-drop-down-image"
                      src={dropDown}
                      alt="drop-down"
                    />
                  </div>
                  <div className="template-selector-options period-selector-options">
                    {periods.map((item, index) => (
                      <p
                        key={index}
                        className="template-option"
                        onClick={() => setPeriod(periods?.[index])}
                      >
                        {item}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            {type === "bubble" && (
              <div className="cep-overview-bubble-chart-container">
                <BubbleChart
                  period={period}
                  series={[
                    cep_overview &&
                      cep_overview?.cep_plan[0]?.cep_resources?.trainings
                      ? getBubbleData(
                        cep_overview?.cep_plan[0].cep_resources?.trainings
                          .resources,
                        startDate,
                        eachDayDifference,
                        "Trainings",
                        totalBubbles,
                        period
                      )
                      : [],
                    cep_overview
                      ? getBubbleData(
                        cep_overview?.cep_plan[0]?.cep_resources?.interviews
                          ?.resources,
                        startDate,
                        eachDayDifference,
                        "Interviews",
                        totalBubbles,
                        period
                      )
                      : [],
                    cep_overview
                      ? getBubbleData(
                        cep_overview?.cep_plan[0]?.cep_resources?.tests
                          ?.resources,
                        startDate,
                        eachDayDifference,
                        "Tests",
                        totalBubbles,
                        period
                      )
                      : [],
                    cep_overview
                      ? getBubbleData(
                        cep_overview?.cep_plan[0]?.cep_resources
                          ?.mentoring_sessions?.resources,
                        startDate,
                        eachDayDifference,
                        "Mentoring Sessions",
                        totalBubbles,
                        period
                      )
                      : [],
                    cep_overview
                      ? getBubbleData(
                        cep_overview?.cep_plan[0]?.cep_resources
                          ?.coaching_sessions?.resources,
                        startDate,
                        eachDayDifference,
                        "Coaching Sessions",
                        totalBubbles,
                        period
                      )
                      : [],
                    cep_overview
                      ? getBubbleData(
                        cep_overview?.cep_plan[0]?.cep_resources?.projects
                          ?.resources,
                        startDate,
                        eachDayDifference,
                        "Projects",
                        totalBubbles,
                        period
                      )
                      : [],
                    cep_overview
                      ? getBubbleData(
                        cep_overview?.cep_plan[0]?.cep_resources.assignments
                          ?.resources,
                        startDate,
                        eachDayDifference,
                        "Assignments",
                        totalBubbles,
                        period
                      )
                      : [],
                  ]}
                />
              </div>
            )}
            {type === "gantt" && (
              <div className="cep-overview-gantt-chart-wrapper">
                <GanttChart period={period} />
              </div>
            )}
            {type === "line" && (
              <div className="cep-overview-line-chart-wrapper">
                <LineChart period={period} />
              </div>
            )}
          </div>
          <div className="cep-overview-second-row">
            <TimeCommitment data={cep_overview.time_commitment} />
            <SkillsCovered data={cep_overview.skills_covered} />
            <CEPStructure
              trainingsCount={
                cep_overview.cep_plan[0]?.cep_resources?.trainings?.count
              }
              interviewsCount={
                cep_overview.cep_plan[0]?.cep_resources?.interviews?.count
              }
              testsCount={cep_overview.cep_plan[0]?.cep_resources?.tests?.count}
              mentoringsCount={
                cep_overview.cep_plan[0]?.cep_resources?.mentoring_sessions
                  ?.count
              }
              coachingsCount={
                cep_overview.cep_plan[0]?.cep_resources?.coaching_sessions
                  ?.count
              }
              projectsCount={
                cep_overview.cep_plan[0]?.cep_resources?.projects?.count
              }
              assignmentsCount={
                cep_overview.cep_plan[0]?.cep_resources?.assignments?.count
              }
              showButton
            />
          </div>
          <div className="cep-overview-third-row">
            <CoachDetails details={cep_overview?.coach_details} />
            <EligibleJobs jobs={cep_overview?.eligible_jobs} />
            <SalaryHike hike={cep_overview?.expected_salary_hike} />
          </div>
          <div className="cep-overview-last-row-main-container">
            <h1 className="header-1a cep-overview-last-row-header">
              Achievements after course completion
            </h1>
            <div className="cep-overview-last-row">
              {JSON.parse(cep_overview.achievements)?.[0] && (
                <div className="cep-overview-last-row-wrapper">
                  <div className="results-candidate-details-image-container cep-structure-details-image-container cep-last-row-image-container-1">
                    <img
                      className="results-candidate-details-image cep-structure-details-image"
                      src={trophyCup}
                      alt=""
                    />
                  </div>
                  <h1 className="text-2a">
                    {JSON.parse(cep_overview.achievements)?.[0]}
                  </h1>
                </div>
              )}
              {JSON.parse(cep_overview.achievements)?.[1] && (
                <div className="cep-overview-last-row-wrapper">
                  <div className="results-candidate-details-image-container cep-structure-details-image-container">
                    <img
                      className="results-candidate-details-image cep-structure-details-image"
                      src={buildingImage}
                      alt=""
                    />
                  </div>
                  <h1 className="text-2a">
                    {JSON.parse(cep_overview.achievements)?.[1]}
                  </h1>
                </div>
              )}
            </div>
          </div>
        </>
      ) : (
        <Loader />
      )}
    </div>
  );
}
