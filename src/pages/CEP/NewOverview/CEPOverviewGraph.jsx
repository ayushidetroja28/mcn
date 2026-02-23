import moment from 'moment';
import React, { useEffect, useState } from 'react';
import { Area, AreaChart, CartesianGrid, Tooltip, XAxis, YAxis } from 'recharts';
import dropDown from "../../../assets/images/survey/clip-1346-copy-3@3x.png";

const CEPOverviewGraph = ({ data }) => {

    const [mainGraphData, setMainGraphData] = useState([]);
    const [periods, setPeriods] = useState(["DAYS", "WEEKS", "MONTH"]);
    const [period, setPeriod] = useState(periods[0]);

    useEffect(() => {
        if (data?.length > 0) {
            let dummyArray = data.map((item) => {
                // Clone the item deeply to ensure all properties are mutable
                let dummyObj = JSON.parse(JSON.stringify(item));

                // Format the date
                dummyObj.date = moment(item?.date).format("DD MMM");

                // Extract progress values separately
                let plannedProgress = item?.planned?.progress;
                let actualProgress = item?.actual?.progress;

                // Ensure dummyObj.planned and dummyObj.actual are objects
                dummyObj.planned = dummyObj.planned || {};
                dummyObj.actual = dummyObj.actual || {};

                // Initialize activities as objects if they don't exist
                dummyObj.planned.activities = dummyObj.planned.activities || {};
                dummyObj.actual.activities = dummyObj.actual.activities || {};

                // Set progress values
                dummyObj.planned.progress = plannedProgress;
                dummyObj.actual.progress = actualProgress;

                // Calculate completed_count for planned activities
                if (item?.planned?.activities?.completed?.length > 0) {
                    let completedData = item?.planned?.activities?.completed.reduce((acc, { category }) => {
                        acc[category] = (acc[category] || 0) + 1;
                        return acc;
                    }, {});
                    dummyObj.planned.activities.completed_count = Object.keys(completedData).map(key => ({
                        key,
                        value: completedData[key]
                    }));
                    dummyObj.planned.activities.completed = item?.planned?.activities?.completed;
                } else {
                    dummyObj.planned.activities.completed_count = [];
                    dummyObj.planned.activities.completed = [];
                }

                // Calculate completed_count for actual activities
                if (item?.actual?.activities?.completed?.length > 0) {
                    let completedData = item?.actual?.activities?.completed.reduce((acc, { category }) => {
                        acc[category] = (acc[category] || 0) + 1;
                        return acc;
                    }, {});
                    dummyObj.actual.activities.completed_count = Object.keys(completedData).map(key => ({
                        key,
                        value: completedData[key]
                    }));
                    dummyObj.actual.activities.completed = item?.actual?.activities?.completed;
                } else {
                    dummyObj.actual.activities.completed_count = [];
                    dummyObj.actual.activities.completed = [];
                }

                // Calculate missed_count for actual activities
                if (item?.actual?.activities?.missed?.length > 0) {
                    let missedData = item?.actual?.activities?.missed.reduce((acc, { category }) => {
                        acc[category] = (acc[category] || 0) + 1;
                        return acc;
                    }, {});
                    dummyObj.actual.activities.missed_count = Object.keys(missedData).map(key => ({
                        key,
                        value: missedData[key]
                    }));
                    dummyObj.actual.activities.missed = item?.actual?.activities?.missed;
                } else {
                    dummyObj.actual.activities.missed_count = [];
                    dummyObj.actual.activities.missed = [];
                }

                return dummyObj;
            });

            // Do something with the dummyArray, e.g., set state
            setMainGraphData(dummyArray);
        }
    }, [data])

    const moduleName = (name) => name === "tests" ? "Test" : name === "assignments" ? "Assignment" : name === "projects" ? "Project" : name === "coaching_sessions" ? "Coaching session" : name === "mentoring_sessions" ? "Mentoring session" : name === "trainings" ? "Training" : name === "interviews" ? "Interview" : "";

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {

            return (
                ((payload[0]?.payload?.actual?.activities?.completed_count?.length > 0 || payload[0]?.payload?.actual?.activities?.missed_count?.length > 0) && <div className="custom-tooltip card-content-main-shadow rounded rounded-2" style={{ backgroundColor: '#ffffff', padding: '10px' }}>
                    {/* <p className="label" style={{ fontWeight: 'bold', marginBottom: '5px' }}>{`Date: ${label}`}</p> */}
                    <div className='d-flex gap-3 chart-tooltip'>
                        {payload[0]?.payload?.actual?.activities?.completed_count?.length > 0 && <div>
                            <div className='header mb-2'>Completed:</div>
                            {payload[0]?.payload?.actual?.activities?.completed_count?.map((item) => <div className='body'>{item?.value + " - " + moduleName(item?.key)}</div>)}
                        </div>}
                        <div className='vl'></div>
                        {payload[0]?.payload?.actual?.activities?.missed_count?.length > 0 && <div>
                            <div className='header mb-2'>Missed:</div>
                            {payload[0]?.payload?.actual?.activities?.missed_count?.map((item) => <div className='body'>{item?.value + " - " + moduleName(item?.key)}</div>)}
                        </div>}
                    </div>
                    {/* <p style={{ color: '#0EC737' }}>{`Actual: ${payload[0]?.payload?.completed_count?.length}`}</p>
              <p style={{ color: '#1F6BD9' }}>{`Planned: ${payload[0]?.payload?.missed_count?.length}`}</p> */}
                </div>)
            );
        }

        return null;
    };

    const CustomTooltipActual = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                ((payload[0]?.payload?.actual?.activities?.completed_count?.length > 0 || payload[0]?.payload?.actual?.activities?.missed_count?.length > 0) &&
                    <div className="custom-tooltip card-content-main-shadow rounded rounded-2" style={{ backgroundColor: '#ffffff', padding: '10px' }}>
                        <div className='d-flex gap-3 chart-tooltip'>
                            {payload[0]?.payload?.actual?.activities?.completed_count?.length > 0 && <div>
                                <div className='header mb-2'>Completed:</div>
                                {payload[0]?.payload?.actual?.activities?.completed_count?.map((item) => <div className='body'>{item?.value + " - " + moduleName(item?.key)}</div>)}
                            </div>}
                            <div className='vl'></div>
                            {payload[0]?.payload?.actual?.activities?.missed_count?.length > 0 && <div>
                                <div className='header mb-2'>Missed:</div>
                                {payload[0]?.payload?.actual?.activities?.missed_count?.map((item) => <div className='body'>{item?.value + " - " + moduleName(item?.key)}</div>)}
                            </div>}
                        </div>
                    </div>)
            );
        }

        return null;
    };

    const CustomTooltipPlanned = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                ((payload[0]?.payload?.planned?.activities?.completed_count?.length > 0) &&
                    <div className="custom-tooltip card-content-main-shadow rounded rounded-2" style={{ backgroundColor: '#ffffff', padding: '10px' }}>
                        <div className='d-flex gap-3 chart-tooltip'>
                            {payload[0]?.payload?.planned?.activities?.completed_count?.length > 0 && <div>
                                <div className='header mb-2'>Completion Plan:</div>
                                {payload[0]?.payload?.planned?.activities?.completed_count?.map((item) => <div className='body'>{item?.value + " - " + moduleName(item?.key)}</div>)}
                            </div>}

                        </div>
                    </div>)
            );
        }

        return null;
    };

    return (
        <>
            <h2 className="header-2 sidebar-header">Performance Overview</h2>
            <div className='card-content-main-shadow p-2 rounded rounded-2 bg-white'>
                <div className='d-flex justify-content-between mx-4 my-2 cep-dropdown'>
                    <div className='progress-main d-flex my-auto'>
                        <div className='progress-dot mx-2'></div>
                        <h5 className="header-5 my-auto text-secondary mb-0">Your Progress</h5>
                        <div className='d-flex ms-3'>
                            <div className='plan-dot me-3'></div>
                            <h5 className="header-5 my-auto text-secondary mb-0">Planned Growth</h5>
                        </div>
                    </div>
                    <div className="template-selector-conatiner-main">
                        <div className="template-selector-container">
                            <p className="template-selected-value text-1">{period}</p>
                            {/* <img
                                className="template-selection-drop-down-image"
                                src={dropDown}
                                alt="drop-down"
                            /> */}
                        </div>
                        {/* <div className="template-selector-options period-selector-options">
                            {periods.map((item, index) => (
                                <p
                                    key={index}
                                    className="template-option"
                                    onClick={() => setPeriod(periods?.[index])}
                                >
                                    {item}
                                </p>
                            ))}
                        </div> */}
                    </div>
                </div>
                <div style={{ overflowX: 'scroll', width: '100%' }} className='cep-overview-graph'>
                    <AreaChart width={1200} height={400} data={mainGraphData}
                        margin={{ top: 20, right: 20, left: 20, bottom: 20 }}>
                        <defs>
                            <linearGradient id="colorPlanned" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#1F6BD9" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#1F6BD9" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#0EC737" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#0EC737" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="date" />
                        {/* <XAxis dataKey="date" label={{ value: 'Week Dates', position: 'insideBottomLeft', offset: -18 }} /> */}
                        <YAxis label={{ value: 'Growth in Percentage', angle: -90, position: 'insideMiddle', dx: -20 }} />
                        <Tooltip content={({ active, payload, label }) => {
                            if (payload && payload.length) {
                                const dataKey = payload[0]?.dataKey;
                                if (dataKey === 'actual.progress') {
                                    return <CustomTooltipActual active={active} payload={payload} label={label} />;
                                } else if (dataKey === 'planned.progress') {
                                    return <CustomTooltipPlanned active={active} payload={payload} label={label} />;
                                }
                            }
                            return null;
                        }} />
                        {/* <Legend /> */}
                        <Area type="monotone" dataKey="actual.progress" stroke="#0EC737" fillOpacity={1} fill="url(#colorActual)" dot={{ stroke: '#0EC737', strokeWidth: 2, r: 3 }}
                            label={({ x, y, value }) => (
                                (value !== 0 && value !== null) && <g>
                                    <rect x={x - 15} y={y + 10} rx={5} ry={5} width={30} height={20} fill="#FFFFFF" />
                                    <text x={x} y={y + 25} fill="#0EC737" fontSize={12} textAnchor="middle">
                                        {Math.round(Number(value))}
                                    </text>
                                </g>
                            )}
                        />
                        <Area type="monotone" dataKey="planned.progress" stroke="#1F6BD9" fillOpacity={1} fill="url(#colorPlanned)" dot={{ stroke: '#1F6BD9', strokeWidth: 2, r: 3 }} />
                    </AreaChart>
                </div>
            </div>
        </>
    )
}

export default CEPOverviewGraph