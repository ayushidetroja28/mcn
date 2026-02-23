import ReactApexChart from "react-apexcharts";
import "./LineChart.css";
import { useEffect, useState } from "react";
import { dummy_cep } from "../dummy";
import { useSelector } from "react-redux";

export default function LineChart(props) {
  // let cep_overview = dummy_cep;
  const { cep_overview, loader } = useSelector((state) => state.cep);
  const [startDate, setStartDate] = useState(null);
  const [lastDate, setLasttDate] = useState(null);
  const [eachDayDifference, setEachDayDifference] = useState(null);
  const [dataLoaded, setDataLoaded] = useState(true);
  const [totalBubbles, setTotalBubbles] = useState(null);
  const [sorted, setSorted] = useState(null);
  const [series, setSeries] = useState(null);
  const [period, setPeriod] = useState(props.period);
  const [xAxisMax, setXAxisMax] = useState(null);
  const [totalHours, setTotalHours] = useState(null);
  let seriesVariable;

  useEffect(() => {
    setPeriod(props.period);
  }, [props.period]);

  function getStartDate(arr1, arr2, arr3, arr4, arr5, arr6, arr7) {
    let dividend;
    if (period === "WEEKS") {
      dividend = 7;
    } else {
      dividend = 30;
    }
    let tmp = [];
    let completion_arr = [];
    let totalHours = 0;
    let training_arr = [];
    let interviews_arr = [];
    let tests_arr = [];
    let mentoring_sessions_arr = [];
    let coaching_sessions_arr = [];
    let projects_arr = [];
    let assignments_arr = [];
    arr1.forEach((data) => {
      let tmp = { ...data };
      tmp.toolTipHeader = "Trainings";
      training_arr.push(tmp);
    });
    arr2.forEach((data) => {
      let tmp = { ...data };
      tmp.toolTipHeader = "Interviews";
      interviews_arr.push(tmp);
    });
    arr3.forEach((data) => {
      let tmp = { ...data };
      tmp.toolTipHeader = "Tests";
      tests_arr.push(tmp);
    });
    arr4.forEach((data) => {
      let tmp = { ...data };
      tmp.toolTipHeader = "Mentoring Session";
      mentoring_sessions_arr.push(tmp);
    });
    arr5.forEach((data) => {
      let tmp = { ...data };
      tmp.toolTipHeader = "Coaching Session";
      coaching_sessions_arr.push(tmp);
    });
    // arr6.forEach((data) => {
    //   let tmp = { ...data };
    //   tmp.toolTipHeader = "Projects";
    //   projects_arr.push(tmp);
    // });
    // arr7.forEach((data) => {
    //   let tmp = { ...data };
    //   tmp.toolTipHeader = "Assignments";
    //   assignments_arr.push(tmp);
    // });
    let arr = [
      ...training_arr,
      ...interviews_arr,
      ...tests_arr,
      ...mentoring_sessions_arr,
      ...coaching_sessions_arr,
      // ...projects_arr,
      // ...assignments_arr,
    ];
    arr.forEach((element) => {
      tmp.push(element);
    });
    let sorted_arr = tmp.sort((a, b) => {
      return (
        new Date(a?.start_date).getTime() - new Date(b?.start_date).getTime()
      );
    });
    sorted_arr.forEach((data) => {
      totalHours = totalHours + data.resource_details.duration;
      if (data?.end_date) {
        completion_arr.push(data);
      }
    });
    let sorted_completion = completion_arr.sort(
      (a, b) =>
        new Date(a?.end_date).getTime() - new Date(b?.end_date).getTime()
    );
    let startDate = new Date(sorted_completion[0]?.start_date);
    let lastDate = new Date(
      sorted_completion[sorted_completion.length - 1]?.start_date
    );
    let Difference_In_Time = lastDate.getTime() - startDate.getTime();
    let Difference_In_Days = Difference_In_Time / (1000 * 3600 * 24);
    let xAxisMax = Difference_In_Days / dividend;
    let eachDayDifference = xAxisMax / Difference_In_Days;
    return {
      startDate,
      lastDate,
      eachDayDifference,
      totalBubbles: sorted_completion.length,
      sorted: sorted_completion,
      xAxisMax,
      totalHours,
    };
  }

  function createData(sortedData, totalBubbles, eachDayDifference, totalHours) {
    seriesVariable = sortedData;
    let tmp_arr = [];
    let completion = 0;
    sortedData.forEach((data, index) => {
      let tmp_obj = {};
      if (data.end_date) {
        let diff =
          (new Date(data.end_date).getTime() - new Date(startDate).getTime()) /
          (1000 * 3600 * 24);
        tmp_obj.x = diff * eachDayDifference;
        if (data.done) {
          completion =
            completion + (data.resource_details.duration / totalHours) * 100;
          tmp_obj.y = completion;
        } else {
          tmp_obj.y = completion;
        }
      }
      tmp_arr.push(tmp_obj);
    });
    setSeries(tmp_arr);
  }

  useEffect(() => {
    if (
      cep_overview &&
      (props.dashboard
        ? cep_overview.cep_plan?.[0]?.cep_resources?.trainings?.resources
          .length &&
        cep_overview.cep_plan?.[0]?.cep_resources?.interviews?.resources
          .length &&
        cep_overview.cep_plan?.[0]?.cep_resources?.tests?.resources.length &&
        cep_overview.cep_plan?.[0]?.cep_resources?.mentoring_sessions
          ?.resources.length &&
        cep_overview.cep_plan?.[0]?.cep_resources?.coaching_sessions
          ?.resources.length
        : true)
    ) {
      setStartDate(
        getStartDate(
          cep_overview.cep_plan?.[0].cep_resources.trainings.resources,
          cep_overview.cep_plan?.[0].cep_resources.interviews.resources,
          cep_overview.cep_plan?.[0].cep_resources.tests.resources,
          cep_overview.cep_plan?.[0].cep_resources.mentoring_sessions.resources,
          cep_overview.cep_plan?.[0].cep_resources.coaching_sessions.resources
          // cep_overview.cep_plan?.[0].cep_resources.projects.resources,
          // cep_overview.cep_plan?.[0].cep_resources.assignments.resources
        ).startDate
      );
      setLasttDate(
        getStartDate(
          cep_overview.cep_plan?.[0].cep_resources.trainings.resources,
          cep_overview.cep_plan?.[0].cep_resources.interviews.resources,
          cep_overview.cep_plan?.[0].cep_resources.tests.resources,
          cep_overview.cep_plan?.[0].cep_resources.mentoring_sessions.resources,
          cep_overview.cep_plan?.[0].cep_resources.coaching_sessions.resources
          // cep_overview.cep_plan?.[0].cep_resources.projects.resources,
          // cep_overview.cep_plan?.[0].cep_resources.assignments.resources
        ).lastDate
      );
      setEachDayDifference(
        getStartDate(
          cep_overview.cep_plan?.[0].cep_resources.trainings.resources,
          cep_overview.cep_plan?.[0].cep_resources.interviews.resources,
          cep_overview.cep_plan?.[0].cep_resources.tests.resources,
          cep_overview.cep_plan?.[0].cep_resources.mentoring_sessions.resources,
          cep_overview.cep_plan?.[0].cep_resources.coaching_sessions.resources
          // cep_overview.cep_plan?.[0].cep_resources.projects.resources,
          // cep_overview.cep_plan?.[0].cep_resources.assignments.resources
        ).eachDayDifference
      );
      setTotalBubbles(
        getStartDate(
          cep_overview.cep_plan?.[0].cep_resources.trainings.resources,
          cep_overview.cep_plan?.[0].cep_resources.interviews.resources,
          cep_overview.cep_plan?.[0].cep_resources.tests.resources,
          cep_overview.cep_plan?.[0].cep_resources.mentoring_sessions.resources,
          cep_overview.cep_plan?.[0].cep_resources.coaching_sessions.resources
          // cep_overview.cep_plan?.[0].cep_resources.projects.resources,
          // cep_overview.cep_plan?.[0].cep_resources.assignments.resources
        ).totalBubbles
      );
      setSorted(
        getStartDate(
          cep_overview.cep_plan?.[0].cep_resources.trainings.resources,
          cep_overview.cep_plan?.[0].cep_resources.interviews.resources,
          cep_overview.cep_plan?.[0].cep_resources.tests.resources,
          cep_overview.cep_plan?.[0].cep_resources.mentoring_sessions.resources,
          cep_overview.cep_plan?.[0].cep_resources.coaching_sessions.resources
          // cep_overview.cep_plan?.[0].cep_resources.projects.resources,
          // cep_overview.cep_plan?.[0].cep_resources.assignments.resources
        ).sorted
      );
      setXAxisMax(
        getStartDate(
          cep_overview.cep_plan?.[0].cep_resources.trainings.resources,
          cep_overview.cep_plan?.[0].cep_resources.interviews.resources,
          cep_overview.cep_plan?.[0].cep_resources.tests.resources,
          cep_overview.cep_plan?.[0].cep_resources.mentoring_sessions.resources,
          cep_overview.cep_plan?.[0].cep_resources.coaching_sessions.resources
          // cep_overview.cep_plan?.[0].cep_resources.projects.resources,
          // cep_overview.cep_plan?.[0].cep_resources.assignments.resources
        ).xAxisMax
      );
      setTotalHours(
        getStartDate(
          cep_overview.cep_plan?.[0].cep_resources.trainings.resources,
          cep_overview.cep_plan?.[0].cep_resources.interviews.resources,
          cep_overview.cep_plan?.[0].cep_resources.tests.resources,
          cep_overview.cep_plan?.[0].cep_resources.mentoring_sessions.resources,
          cep_overview.cep_plan?.[0].cep_resources.coaching_sessions.resources
          // cep_overview.cep_plan?.[0].cep_resources.projects.resources,
          // cep_overview.cep_plan?.[0].cep_resources.assignments.resources
        ).totalHours
      );
    }
  }, [cep_overview, period]);

  useEffect(() => {
    if (sorted) {
      createData(sorted, totalBubbles, eachDayDifference, totalHours);
    }
  }, [sorted, startDate, totalBubbles, totalHours]);

  let data = {
    series: [
      {
        name: "Expected",
        data: [
          {
            x: 0,
            y: 0,
          },
          {
            x: series ? series[series.length - 1]?.x : 10,
            y: 100,
          },
        ],
      },
      {
        name: "Progress",
        data: series ? series : [],
      },
    ],
    options: {
      chart: {
        height: 350,
        type: "line",
        zoom: {
          enabled: false,
        },
      },
      dataLabels: {
        enabled: false,
      },
      stroke: {
        curve: "straight",
        width: 1.5,
      },
      grid: {
        row: {
          opacity: 0,
        },
      },
      tooltip: {
        enabled: true,
        custom: function ({ seriesL, seriesIndex, dataPointIndex, w }) {
          return (
            '<div class="cep-overview-tooltip-container">' +
            `<p class="header-6 cep-overview-tooltip-header">` +
            seriesVariable?.[seriesIndex]?.toolTipHeader +
            "</p>" +
            "<p class='text-1c cep-overview-tooltip-sub-header'>" +
            "Name" +
            "</p>" +
            "<p>" +
            seriesVariable?.[seriesIndex]?.resource_details?.name || "" +
            "</p>" +
            "<p class='text-1c cep-overview-tooltip-sub-header'>" +
            "Time Required" +
            "</p>" +
            "<p>" +
            Number(seriesVariable?.[seriesIndex]?.resource_details?.duration).toFixed(2) || "" +
            " Hours" +
            "</p>" +
            "</div>"
          );
        },
      },
      legend: {
        show: true,
      },
      xaxis: {
        type: "numeric",
        // min: 0,
        // max: 7,
        // tickAmount: 7,
        // showDuplicates: false,
        labels: {
          showDuplicates: false,
        },
        title: {
          text: `TIME (${period})`,
        },
        decimalsInFloat: 0,
        // categories: ["0", "1", "2", "3", "4", "5", "6", "7"],
      },
      yaxis: {
        type: "numeric",
        min: 0,
        max: 100,
        tickAmount: 1,
        title: {
          text: "JOB READINESS (%)",
        },
        decimalsInFloat: 0,
      },
    },
  };

  return (
    <div className="cep-line-chart-container">
      <ReactApexChart
        options={data?.options}
        series={data?.series}
        type="line"
        height={props.dashboard ? 350 : 450}
      />
    </div>
  );
}
