import {
  Chart as ChartJS,
  Legend,
  LinearScale,
  PointElement,
  Tooltip,
} from "chart.js";
import React, { useRef, useState } from "react";
import { Bubble, getElementAtEvent } from "react-chartjs-2";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Loader from "../../../../components/Loader/Loader";
import {
  cleanStates,
  getTestInstance,
  setQuestionSet
} from "../../../../services/slices/testSlice";
import "./BubbleChart.css";
import { getProjectDetails, getProjectInstance, setProjectInstanceId } from "../../../../services/slices/projectSlice";
import { toast } from "react-toastify";
import { getAssignmentDetails, getAssignmentInstance } from "../../../../services/slices/assignmentSlice";

ChartJS.register(LinearScale, PointElement, Tooltip, Legend);

export function BubbleChart(props) {
  const dispatch = useDispatch();
  const { cep_overview } = useSelector((state) => state.cep);
  const [toolTipKey, setToolTipKey] = useState([
    "trainings",
    "interviews",
    "tests",
    "mentoring_sessions",
    "coaching_sessions",
    "projects",
    "assignments",
  ]);
  const [loading, setLoading] = useState(false);
  const chartRef = useRef();
  const navigate = useNavigate();

  const data = {
    datasets: props.series,
  };

  function createJSX(header, courseName, duration) {
    return (
      <div class="cep-overview-tooltip-container">
        <p class="header-6 cep-overview-tooltip-header">{header}</p>
        <p class="text-1c cep-overview-tooltip-sub-header">Name</p>
        <p>{courseName}</p>
        <p class="text-1c cep-overview-tooltip-sub-header">Time Required</p>
        <p>{duration} Hours</p>
      </div>
    );
  }

  const options = {
    plugins: {
      tooltip: {
        callbacks: {
          label: function (context) {
            return (
              context.dataset.label +
              " :- " +
              "Name" +
              " : " +
              cep_overview.cep_plan[0].cep_resources[
                toolTipKey[context?.datasetIndex]
              ].resources[context?.dataIndex].resource_details.name +
              ", " +
              "Duration" +
              " : " +
              (cep_overview.cep_plan[0].cep_resources[
                toolTipKey[context?.datasetIndex]
              ].resources[context?.dataIndex].resource_details.duration < 1
                ? Math.round(
                  cep_overview.cep_plan[0].cep_resources[
                    toolTipKey[context?.datasetIndex]
                  ].resources[context?.dataIndex].resource_details.duration *
                  60
                ) + " Minutes"
                : Math.round(
                  cep_overview.cep_plan[0].cep_resources[
                    toolTipKey[context?.datasetIndex]
                  ].resources[context?.dataIndex].resource_details.duration
                ) +
                ` ${Math.round(
                  cep_overview.cep_plan[0].cep_resources[
                    toolTipKey[context?.datasetIndex]
                  ].resources[context?.dataIndex].resource_details.duration
                ) > 1
                  ? " Hours"
                  : " Hour"
                }`)
            );
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: "JOB READINESS (%)",
        },
      },
      x: {
        title: {
          display: true,
          text: `TIME (${props.period})`,
        },
      },
    },
  };

  const handleTest = (id, testId, status) => {
    if (status === 'pending') {
      // dispatch(getTestInstance(id)).then((response) => {
      //   console.log(response);
      //   let singleQuestionSet = JSON.parse(
      //     response.data.response[0].question_answer
      //   );
      //   if (singleQuestionSet.length) {
      //     let tmp = [];
      //     for (let i = 0; i <= 2; i++) {
      //       if (singleQuestionSet[i]?.id) {
      //         tmp.push(singleQuestionSet[i]?.id);
      //       }
      //     }
      //     dispatch(cleanStates()).then((res) => {
      //       dispatch(
      //         setQuestionSet({
      //           id: tmp,
      //           questionSet: singleQuestionSet,
      //           testId,
      //         })
      //       );
      //     });
      //   }
      // });
      navigate("/test/test_instructions/" + testId + "/" + id);
    } else if (status === 'Processing') {
      toast.info("We are evaluating your test!")
      // navigate("/attempted_test")
    } else if (status === 'done') {
      navigate("/attempted_test/results/" + id);
    }
  };

  const handleProject = (id, projectId, status) => {
    setLoading(true);
    if (status === "pending") {
      dispatch(getProjectDetails(projectId)).then((res) => {
        dispatch(setProjectInstanceId(id)).then((res) => {
          if (projectId && id) {
            navigate(`/my_projects/view_project/${projectId}/${id}`);
          } else {
            toast.error("Project id or instance id missing!")
          }
        })
      });
    } else if (status === 'Ongoing') {
      dispatch(getProjectInstance(id)).then((res) => {
        if (projectId && id) {
          navigate(`/my_projects/view_project/submit/${projectId}/${id}`);
        } else {
          toast.error("Project id or instance id missing!")
        }
      });
    } else if (status === 'Done') {
      if (projectId && id) {
        navigate(`/my_projects/past_submitted_project/${id}`);
      } else {
        toast.error("Project id or instance id missing!")
      }
    }
  };
  const handleAssignment = (id, assignmentId, status) => {
    setLoading(true);
    if (status === "pending") {
      dispatch(getAssignmentDetails(assignmentId)).then((res) => {
        if (assignmentId && id) {
          navigate(`/my_assignments/view_assignment/${assignmentId}/${id}`);
        } else {
          toast.error("Assignment id or instance id missing!")
        }
      });
    } else if (status === 'Ongoing') {
      dispatch(getAssignmentInstance(id)).then((res) => {
        if (assignmentId && id) {
          navigate(`/my_assignments/view_assignment/submit/${assignmentId}/${id}`);
        } else {
          toast.error("Assignment id or instance id missing!")
        }
      });
    } else if (status === 'Done') {
      if (id) {
        navigate(`/my_assignments/past_submitted_assignment/${id}`);
      } else {
        toast.error("Assignment id or instance id missing!")
      }
    }
  };
  const handleInterview = (interviewId, status) => {
    if (status === 'done') {
      navigate(`/interview/past/details/${interviewId}`)
    } else if (status === 'accept') {
      navigate(`/interview/start/${interviewId}`);
    } else {
      navigate(`/interview/overview`);
    }
  };
  const handleMentoring = (mentoringId, status) => {
    if (status === 'done') {
      navigate(`/mentor/past/details/${mentoringId}`)
    } else if (status === 'accept') {
      navigate(`/mentor/start/${mentoringId}`);
    } else {
      navigate(`/mentor/overview`);
    }
  };
  const handleCoaching = (coachingId, status) => {
    if (status === 'done') {
      navigate(`/coach/past/details/${coachingId}`)
    } else if (status === 'accept') {
      navigate(`/coach/start/${coachingId}`);
    } else {
      navigate(`/coach/overview`);
    }
  };

  const onClick = (event) => {
    let clickData = getElementAtEvent(chartRef.current, event)[0];
    if (clickData?.datasetIndex === 0) {
      let status = cep_overview.cep_plan[0].cep_resources[
        toolTipKey[clickData?.datasetIndex]
      ].resources[clickData.index].status;
      let instance_id = cep_overview.cep_plan[0].cep_resources[
        toolTipKey[clickData?.datasetIndex]
      ].resources[clickData.index].resource_activity.id;
      let id = cep_overview.cep_plan[0].cep_resources[
        toolTipKey[clickData?.datasetIndex]
      ].resources[clickData.index].resource_details.id;
      if (status === 'done') {
        navigate(`/completed_trainings`);
      } else if (status === 'pending') {
        instance_id ? navigate(`/trainings_in_progress/resume?id=${instance_id}`) : navigate(`/training_overview/start?id=${id}`);
      } else if (status === 'ongoing') {
        navigate(`/trainings_in_progress/resume?id=${instance_id}`);
      } else {
        navigate(`/training_overview/trainings`);
      }
    }
    if (clickData?.datasetIndex === 1) {
      let interviewId =
        cep_overview.cep_plan[0].cep_resources[
          toolTipKey[clickData?.datasetIndex]
        ].resources[clickData.index].resource_activity.id;
      let status =
        cep_overview.cep_plan[0].cep_resources[
          toolTipKey[clickData?.datasetIndex]
        ].resources[clickData.index].status;
      handleInterview(interviewId, status);
    }
    if (clickData?.datasetIndex === 2) {
      let id =
        cep_overview.cep_plan[0].cep_resources[
          toolTipKey[clickData?.datasetIndex]
        ].resources[clickData.index].resource_activity.id;
      let testId = cep_overview.cep_plan[0].cep_resources[toolTipKey[clickData?.datasetIndex]].resources[clickData.index].resource_details.id;
      let status = cep_overview.cep_plan[0].cep_resources[toolTipKey[clickData?.datasetIndex]].resources[clickData.index].status;
      handleTest(id, testId, status);
    }
    if (clickData?.datasetIndex === 3) {
      let mentoringId =
        cep_overview.cep_plan[0].cep_resources[
          toolTipKey[clickData?.datasetIndex]
        ].resources[clickData.index].resource_activity.id;
      let status =
        cep_overview.cep_plan[0].cep_resources[
          toolTipKey[clickData?.datasetIndex]
        ].resources[clickData.index].status;
      handleMentoring(mentoringId, status);
    }
    if (clickData?.datasetIndex === 4) {
      let coachingId =
        cep_overview.cep_plan[0].cep_resources[
          toolTipKey[clickData?.datasetIndex]
        ].resources[clickData.index].resource_activity.id;
      let status =
        cep_overview.cep_plan[0].cep_resources[
          toolTipKey[clickData?.datasetIndex]
        ].resources[clickData.index].status;
      handleCoaching(coachingId, status);
    }
    if (clickData?.datasetIndex === 5) {
      let id =
        cep_overview.cep_plan[0].cep_resources[
          toolTipKey[clickData?.datasetIndex]
        ].resources[clickData.index].resource_activity.id;
      let projectId =
        cep_overview.cep_plan[0].cep_resources[
          toolTipKey[clickData?.datasetIndex]
        ].resources[clickData.index].resource_details.id;
      let status =
        cep_overview.cep_plan[0].cep_resources[
          toolTipKey[clickData?.datasetIndex]
        ].resources[clickData.index].status;
      handleProject(id, projectId, status);
    }
    if (clickData?.datasetIndex === 6) {
      let id =
        cep_overview.cep_plan[0].cep_resources[
          toolTipKey[clickData?.datasetIndex]
        ].resources[clickData.index].resource_activity.id;
      let assignmentId =
        cep_overview.cep_plan[0].cep_resources[
          toolTipKey[clickData?.datasetIndex]
        ].resources[clickData.index].resource_details.id;
      let status =
        cep_overview.cep_plan[0].cep_resources[
          toolTipKey[clickData?.datasetIndex]
        ].resources[clickData.index].status;
      handleAssignment(id, assignmentId, status);
    }
  };

  return (
    <div className="bubble-chart-main-container">
      {loading && <Loader />}
      <Bubble ref={chartRef} options={options} data={data} onClick={onClick} />
    </div>
  );
}
