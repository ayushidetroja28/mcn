import React from "react";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Pie } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

export function PieChart(props) {
  let background = ["rgba(255, 92, 200, 0.12)", "rgba(244, 179, 109, 0.2)"];
  let backgroundJobs = [
    "rgba(255, 92, 200, 0.12)",
    "rgba(244, 179, 109, 0.2)",
    "rgba(222, 225, 115, 0.35)",
    "rgba(71, 213, 159, 0.2)",
  ];
  let border = ["#ff5cc8", "#f4b36d"];
  let borderJobs = ["#ff5cc8", "#f4b36d", "#cace41", "#47d59f"];
  const data = {
    labels: props.label,
    datasets: [
      {
        data: props.data,
        backgroundColor: !props.jobs ? background : backgroundJobs,
        borderColor: !props.jobs ? border : borderJobs,
        borderWidth: 1,
      },
    ],
  };

  return <Pie id="pie_chart" data={data} height={200} />;
}
