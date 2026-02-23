import React, { useEffect, useState } from 'react';
import ReactApexChart from 'react-apexcharts';

const CEPSkillPerformance = ({ data }) => {
  const [barData, setBarData] = useState(null);

  useEffect(() => {
    let initial_level = [];
    let level = [];
    let skill = [];
    data?.map((item) => {
      initial_level.push(item?.initial_level);
      level.push(item?.level);
      skill.push(item?.name || item?.skill);
    })
    setBarData({
      series: [{
        name: 'Level',
        data: level,
        color: "#C7C7C7",
      }, {
        name: 'Initial level',
        data: initial_level,
        color: "#1F6BD9",
      }],
      options: {
        chart: {
          type: 'bar',
          height: 350
        },
        plotOptions: {
          bar: {
            horizontal: false,
            columnWidth: '12%',
            endingShape: 'rounded',
            grouped: true,
          },
        },
        dataLabels: {
          enabled: false, // Enable data labels
          position: 'top', // Position labels on top of the bars
          style: {
            colors: ['#000'], // Set label color (adjust as needed)
            fontSize: '12px', // Set label font size
            fontWeight: 'bold', // Set label font weight
          },
        },
        stroke: {
          show: true,
          width: 2,
          colors: ['transparent']
        },
        xaxis: {
          categories: skill,
        },
        yaxis: {
          min: 0, // Set minimum value for Y-axis
          max: 10, // Set maximum value for Y-axis
          title: {
            text: 'Performance in 0-10 level'
          }
        },
        fill: {
          opacity: 1
        },
        tooltip: {
          y: {
            formatter: function (val) {
              return "" + val + " level"
            }
          }
        },
      }
    });
  }, [data])


  return (
    <div className='card-content-main-shadow rounded rounded-2 cep-time-commitment'>
      <div className="take-survey-upper-container results-test-details-container cep-structure-upper-container">
        <h2 className="header-2 my-3">Skill Based Performance</h2>
        {barData && <ReactApexChart id='chart' options={barData?.options} series={barData?.series} type="bar" height={360} />}

      </div>
    </div>
  )
}

export default CEPSkillPerformance