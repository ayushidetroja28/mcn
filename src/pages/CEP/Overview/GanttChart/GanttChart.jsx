import ReactApexChart from "react-apexcharts";
import "./GanttChart.css";
import { dummy_cep } from "../dummy";
import { useEffect } from "react";
import { useState } from "react";
import { useSelector } from "react-redux";

export default function GanttChart(props) {
  // let cep_overview = dummy_cep;
  const { cep_overview } = useSelector((state) => state.cep);
  const [startDate, setStartDate] = useState(null);
  const [eachDayDifference, setEachDayDifference] = useState(null);
  const [sortedTrainings, setSortedTrainings] = useState(null);
  const [sortedAssignments, setSortedAssignments] = useState(null);
  const [totalBars, setTotalBars] = useState(null);
  const [series, setSeries] = useState(null);
  const [period, setPeriod] = useState(props.period);
  let seriesVariable;

  useEffect(() => {
    setPeriod(props.period);
  }, [props.period]);

  function createData(
    trainings,
    assignments,
    startDate,
    eachDayDifference,
    totalBars
  ) {
    let dividend;
    if (period === "WEEKS") {
      dividend = 7;
    } else {
      dividend = 30;
    }
    // let filter = period === "WEEKS" ? 42 : 180;
    let incrementY = 100 / totalBars;
    let tmp_trainings = [...trainings];
    let tmp_assignments = [...assignments];
    let output = [];
    let tmp = {};
    let tmp_arr = [];
    let counter = 0;
    while (tmp_trainings.length || tmp_assignments.length) {
      if (tmp_trainings.length) {
        let tmp_inner = { ...tmp };
        tmp_inner.name = "Trainings";
        tmp_inner.data = tmp_trainings.shift();
        output.push(tmp_inner);
      }
      if (tmp_assignments.length) {
        let tmp_inner = { ...tmp };
        tmp_inner.name = "Assignments";
        tmp_inner.data = tmp_assignments.shift();
        output.push(tmp_inner);
      }
    }
    let series_arr = [];
    output.forEach((item, index) => {
      let diff =
        (new Date(item.data.start_date).getTime() -
          new Date(startDate).getTime()) /
        (1000 * 3600 * 24);
      let tmp_obj = {};
      let tmp_data = [];
      let tmp_data_obj_completed = { ...tmp };
      let tmp_data_obj_overdue = { ...tmp };
      let tmp_data_obj_scheduled = { ...tmp };
      let tmp_data_arr_completed = [];
      let tmp_data_arr_overdue = [];
      let tmp_data_arr_scheduled = [];

      tmp_obj.name = item.name;
      tmp_data_obj_completed.x = Math.ceil((index + 1) * incrementY).toString();
      tmp_data_obj_overdue.x = Math.ceil((index + 1) * incrementY).toString();
      tmp_data_obj_scheduled.x = Math.ceil((index + 1) * incrementY).toString();
      // first array for completed
      let startDate_completed;
      let endDate_completed;
      if (diff === 0) {
        startDate_completed = 0;
      } else {
        startDate_completed = diff * eachDayDifference;
      }
      endDate_completed =
        startDate_completed +
        (item.data.progress / 100) *
        eachDayDifference *
        +item.data.resource_details.days;
      tmp_data_arr_completed.push(startDate_completed);
      tmp_data_arr_completed.push(endDate_completed);
      tmp_data_obj_completed.y = tmp_data_arr_completed;
      tmp_data.push(tmp_data_obj_completed);
      // second array for overdue
      let overdue_endDate =
        endDate_completed +
        (item.data.overdue / 100) *
        eachDayDifference *
        +item.data.resource_details.days;
      tmp_data_arr_overdue.push(endDate_completed);
      tmp_data_arr_overdue.push(overdue_endDate);
      tmp_data_obj_overdue.y = tmp_data_arr_overdue;
      tmp_data.push(tmp_data_obj_overdue);
      // third array for scheduled
      tmp_data_arr_scheduled.push(overdue_endDate);
      tmp_data_arr_scheduled.push(
        overdue_endDate +
        ((100 - item.data.progress + item.data.overdue) / 100) *
        eachDayDifference *
        +item.data.resource_details.days
      );
      tmp_data_obj_scheduled.y = tmp_data_arr_scheduled;
      tmp_data.push(tmp_data_obj_scheduled);

      tmp_obj.data = tmp_data;
      series_arr.push(tmp_obj);
    });
    // let slice = series_arr.slice(0, 6).reverse();
    let slice = series_arr.reverse();
    seriesVariable = output;
    setSeries(slice);
  }

  function getStartDate(...arr) {
    // let filter = period === "WEEKS" ? 42 : 180;
    let dividend;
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
    let startDate = new Date(sorted_arr[0].start_date);
    let lastDate = new Date(sorted_arr[sorted_arr.length - 1].start_date);
    let Difference_In_Time = lastDate.getTime() - startDate.getTime();
    let Difference_In_Days = Difference_In_Time / (1000 * 3600 * 24);
    let xAxisMax = Difference_In_Days / dividend;
    let eachDayDifference = xAxisMax / Difference_In_Days;
    return {
      startDate,
      eachDayDifference,
      totalBars: sorted_arr.length,
      xAxisMax,
      // totalHours,
    };
  }

  useEffect(() => {
    setStartDate(
      getStartDate(
        cep_overview.cep_plan[0].cep_resources.trainings.resources,
        cep_overview.cep_plan[0].cep_resources.assignments.resources
      ).startDate
    );
    setEachDayDifference(
      getStartDate(
        cep_overview.cep_plan[0].cep_resources.trainings.resources,
        cep_overview.cep_plan[0].cep_resources.assignments.resources
      ).eachDayDifference
    );
    setTotalBars(
      getStartDate(
        cep_overview.cep_plan[0].cep_resources.trainings.resources,
        cep_overview.cep_plan[0].cep_resources.assignments.resources
      ).totalBars
    );
  }, [cep_overview, period]);

  useEffect(() => {
    if (cep_overview) {
      setSortedTrainings((prev) => {
        let tmp = [
          ...cep_overview.cep_plan[0].cep_resources.trainings.resources,
        ];
        let sorted = tmp.sort(
          (a, b) =>
            new Date(a.start_date).getTime() - new Date(b.start_date).getTime()
        );
        return sorted;
      });
      setSortedAssignments((prev) => {
        let tmp = [
          ...cep_overview.cep_plan[0].cep_resources.assignments.resources,
        ];
        let sorted = tmp.sort(
          (a, b) =>
            new Date(a.start_date).getTime() - new Date(b.start_date).getTime()
        );
        return sorted;
      });
    }
  }, [cep_overview]);

  useEffect(() => {
    if ((sortedTrainings, sortedAssignments)) {
      createData(
        sortedTrainings,
        sortedAssignments,
        startDate,
        eachDayDifference,
        totalBars
      );
    }
  }, [sortedTrainings, sortedAssignments]);

  useEffect(() => {
    if ((sortedTrainings, sortedAssignments)) {
      createData(
        sortedTrainings,
        sortedAssignments,
        startDate,
        eachDayDifference,
        totalBars
      );
    }
  }, [startDate]);

  let data = {
    series: series ? series : [],
    options: {
      chart: {
        height: 1050,
        type: "rangeBar",
      },
      plotOptions: {
        bar: {
          horizontal: true,
          barHeight: "40%",
          rangeBarGroupRows: true,
        },
      },
      colors: [
        function ({ value, seriesIndex, dataPointIndex, w }) {
          if (w.config.series[seriesIndex].name === "Trainings") {
            if (dataPointIndex === 0) {
              return "#d83ba4";
            }
            if (dataPointIndex === 1) {
              return "#ff5cc8";
            }
            if (dataPointIndex === 2) {
              return "#ff5cc880";
            }
          }
          if (w.config.series[seriesIndex].name === "Assignments") {
            if (dataPointIndex === 0) {
              return "#57b5c4";
            }
            if (dataPointIndex === 1) {
              return "#75cddb";
            }
            if (dataPointIndex === 2) {
              return "#75cddbb3";
            }
          }
          if (w.config.series[seriesIndex].name === "Tests") {
            if (dataPointIndex === 0) {
              return "#57b5c4";
            }
            if (dataPointIndex === 1) {
              return "#75cddb";
            }
            if (dataPointIndex === 2) {
              return "#75cddbb3";
            }
          }
        },
      ],
      fill: {
        type: "solid",
      },
      xaxis: {
        type: "category",
        // min: 0,
        // max: 7,
        // tickAmount: 6,
        title: {
          text: `TIME (${period})`,
        },
      },
      yaxis: {
        type: "numeric",
        // min: 0,
        // max: 100,
        // tickAmount: 1,
        title: {
          text: "JOB READINESS (%)",
        },
      },
      legend: {
        show: false,
      },
      tooltip: {
        enabled: true,
        custom: function ({ seriesL, seriesIndex, dataPointIndex, w }) {
          return (
            '<div class="cep-overview-tooltip-container">' +
            `<p class="header-6 cep-overview-tooltip-header">` +
            // getHeader(toolTipKey[seriesIndex]) +
            w.config.series[seriesIndex].name +
            "</p>" +
            "<p class='text-1c cep-overview-tooltip-sub-header'>" +
            "Name" +
            "</p>" +
            "<p>" +
            seriesVariable[seriesIndex].data.resource_details.training_name +
            "</p>" +
            "<p class='text-1c cep-overview-tooltip-sub-header'>" +
            "Time Required" +
            "</p>" +
            "<p>" +
            seriesVariable[seriesIndex].data.resource_details.duration +
            " Hours" +
            "</p>" +
            "</div>"
          );
        },
      },
    },
  };

  return (
    <div className="cep-gantt-chart-container">
      <ReactApexChart
        options={data.options}
        series={data.series}
        type="rangeBar"
        height={450}
      />
      <div className="cep-gantt-chart-legends-container">
        <div className="cep-gantt-chart-trainings-legend-container">
          <div className="cep-gantt-chart-trainings-color-container">
            <div className="cep-gantt-chart-training-legend-color-1"></div>
            <div className="cep-gantt-chart-training-legend-color-2"></div>
            <div className="cep-gantt-chart-training-legend-color-3"></div>
          </div>
          <div className="cep-gantt-chart-text-container">
            <h1 className="btn-text-2 cep-gantt-chart-text">LEARNING</h1>
            <h1 className="text-tiny-normal cep-gantt-chart-text">
              (Completed, Overdue, Scheduled)
            </h1>
          </div>
        </div>
        <div className="cep-gantt-chart-trainings-legend-container">
          <div className="cep-gantt-chart-trainings-color-container">
            <div className="cep-gantt-chart-assignments-legend-color-1"></div>
            <div className="cep-gantt-chart-assignments-legend-color-2"></div>
            <div className="cep-gantt-chart-assignments-legend-color-3"></div>
          </div>
          <div className="cep-gantt-chart-text-container">
            <h1 className="btn-text-2 cep-gantt-chart-text">ASSIGNMENTS</h1>
            <h1 className="text-tiny-normal cep-gantt-chart-text">
              (Completed, Overdue, Scheduled)
            </h1>
          </div>
        </div>
      </div>
    </div>
  );
}
