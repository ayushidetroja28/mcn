import { useState } from "react";
import "./SkillsCovered.css";
import ReactApexChart from "react-apexcharts";
import { useEffect } from "react";

export default function SkillsCovered(props) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [skillNames, setSkillNames] = useState([]);

  useEffect(() => {
    if (props.data) {
      let tmp = [];
      let tmpName = [];
      props.data.forEach((item) => {
        tmp.push(item.covered);
        tmpName.push(item.skill_name);
      });
      setData(tmp);
      setSkillNames(tmpName);
    }
  }, [props.data]);

  useEffect(() => {
    if (data.length) {
      setLoading(false);
    }
  }, [data]);

  let placeholderObject = {
    series: data,
    options: {
      chart: {
        width: 300,
        type: "pie",
      },
      plotOptions: {
        pie: {
          size: 200,
          dataLabels: {
            offset: -20,
          },
        },
      },
      dataLabels: {
        enabled: false,
        dropShadow: { enabled: false },
        style: {
          fontSize: "14px",
          fontFamily: "Montserrat, Arial, sans-serif",
          fontWeight: "normal",
        },
      },
      legend: {
        show: false,
      },
      labels: skillNames,
      colors: ["#65bbba", "#e55656", "#f4b36d"],
      responsive: [
        {
          breakpoint: 2000,
          options: {
            chart: {
              width: 400,
            },
          },
        },
        {
          breakpoint: 1700,
          options: {
            chart: {
              width: 350,
            },
          },
        },
        {
          breakpoint: 1400,
          options: {
            chart: {
              width: 250,
            },
          },
        },
        {
          breakpoint: 991,
          options: {
            chart: {
              width: 300,
            },
          },
        },
        {
          breakpoint: 750,
          options: {
            chart: {
              width: 260,
            },
          },
        },
        {
          breakpoint: 670,
          options: {
            chart: {
              width: 250,
            },
          },
        },
        {
          breakpoint: 445,
          options: {
            chart: {
              width: 150,
            },
          },
        },
      ],
    },
  };

  return (
    <div className="cep-skills-covered-container">
      <h1 className="header-1a">Skills Covered</h1>
      <div className="cep-skills-covered-card">
        <h1 className="text-medium-normal cep-skills-covered-card-header">
          Skills covered in the training
        </h1>
        <div className="cep-skills-covered-chart-container">
          {!loading ? (
            <ReactApexChart
              options={placeholderObject.options}
              series={placeholderObject.series}
              type="pie"
              width={250}
            />
          ) : (
            ""
          )}
        </div>
        <div className="cep-skills-covered-legends-container">
          {skillNames.map((skill, index) => {
            return (
              <div className="cep-skills-covered-sub-container" key={index}>
                <div
                  className={`cep-skill-legend-color-container cep-skill-legend-color-container-${
                    index + 1
                  }`}
                ></div>
                <h1 className="title-3">{skill}</h1>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
