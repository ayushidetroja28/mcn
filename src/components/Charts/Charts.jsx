import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Label,
} from "recharts";
import "./Charts.scss";
// import "../../../@core/scss/react/libs/charts/recharts.scss";

const Charts = ({ data, width, height }) => {

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {

      return (
        <div className="custom-tooltip card-content-main-shadow rounded rounded-2 mt-5" style={{ backgroundColor: '#ffffff', padding: '10px' }}>
          <div className='d-flex gap-3 chart-tooltip'>
            {payload?.[0]?.payload && <div className="d-flex">
              <div className='header'>{`${payload?.[0]?.payload?.date}: `}</div>
              <p className="label" style={{ fontWeight: 'bold' }}>{payload?.[0]?.payload?.mcn_profile_score || 0}</p>

            </div>}

          </div>
        </div>)
    }

    return null;
  };
  return (
    <div className="charts">
      <AreaChart
        width={width}
        height={height}
        data={data}
        margin={{
          top: 10,
          right: 10,
          left: -20,
          bottom: 0,
        }}
      >
        <XAxis dataKey="date" tick={false}>
          <Label value="Week" offset={0} position="outside" fontSize={12} />
        </XAxis>
        <YAxis
          tick={false}
          dx={10}
          label={{
            value: "P.Score",
            position: "inside",
            fontSize: 12,
            angle: -90,
          }}
        />
        <Tooltip cursor={{ fill: 'transparent' }} content={<CustomTooltip />} />
        <Area
          type="monotone"
          dataKey="mcn_profile_score"
          stroke="#4e8ae2"
          fill="#cfdef5"
          strokeWidth={2}
        />
      </AreaChart>
    </div>
  );
};

export default Charts;
