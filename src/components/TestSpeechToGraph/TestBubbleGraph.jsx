import React, { useEffect, useState } from 'react';
import ReactApexChart from 'react-apexcharts';


const TestBubbleGraph = () => {

    let mainData = [{ "activity": "Training", "description": "Python Training", start_date: "01/04/2024", end_date: "07/04/2024", efforts: 10, duration: 7, completion: 10, start_week: 1, end_week: null }, { "activity": "Test", "description": "Python Test", start_date: "07/04/2024", end_date: "07/04/2024", efforts: 1, duration: 1, completion: 5, start_week: 1, end_week: null }, { "activity": "Project", "description": "Python Projecr", start_date: "08/04/2024", end_date: "10/04/2024", efforts: 10, duration: 3, completion: 10, start_week: 2, end_week: null }, { "activity": "Training", "description": "AI Training", start_date: "11/04/2024", end_date: "25/04/2024", efforts: 40, duration: 15, completion: 40, start_week: 2, end_week: 4 }, { "activity": "Test", "description": "AI Test", start_date: "25/04/2024", end_date: "25/04/2024", efforts: 4, duration: 1, completion: 10, start_week: 4, end_week: 4 }, { "activity": "Project", "description": "AI Projecr", start_date: "26/04/2024", end_date: "28/04/2024", efforts: 10, duration: 3, completion: 25, start_week: 4, end_week: 4 }]

    const [mainRes, setMainRes] = useState([]);
    useEffect(() => {
        if (mainData?.length > 0) {
            let a = 0;
            let array = [];
            mainData.map((item) => {
                array.push({ "activity": item?.activity, "description": item?.description, start_date: item?.start_date, end_date: item?.end_date, efforts: item?.efforts, duration: item?.duration, completion: Number(item?.completion) + a, start_week: item?.start_week, end_week: item?.end_week });
                a = Number(item?.completion) + a;
            })
            setMainRes(array);
        }
    }, [])

    console.log("---mainRes----", mainRes);
    // function generateData(baseval, count, yrange) {
    //     var i = 0;
    //     var series = [];
    //     while (i < count) {
    //         var x = Math.floor(Math.random() * (750 - 1 + 1)) + 1;;
    //         var y = Math.floor(Math.random() * (yrange.max - yrange.min + 1)) + yrange.min;
    //         var z = Math.floor(Math.random() * (75 - 15 + 1)) + 15;

    //         series.push([x, y, z]);
    //         baseval += 86400000;
    //         i++;
    //     }
    //     console.log("-----series-----", series);
    //     return series;
    // }

    function convertDateFormat(dateString) {
        const [day, month, year] = dateString.split('/');
        // Ensure leading zeros for day and month
        const formattedDay = day.padStart(2, '0');
        const formattedMonth = month.padStart(2, '0');
        // Construct the date string in YYYY-MM-DD format
        const formattedDate = `${year}-${formattedMonth}-${formattedDay}`;
        return formattedDate;
    }
    function generateData(name) {
        var i = 0;
        var series = [];
        mainRes?.map((item) => {
            if (item?.activity === name) {
                const weeks = Number(Number(item?.duration / 7).toFixed(1)) + (item?.start_week - 1);
                var x = weeks;
                var y = item?.completion;
                let size = 0;
                // if (item.efforts < 8) {
                //     size = 28
                // } else {
                const endDate = new Date(convertDateFormat(item?.end_date));
                const startDate = new Date(convertDateFormat(item?.start_date));

                const durationInDays = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24));
                console.log("-----durationInDays----", durationInDays);
                if (durationInDays) {
                    size = 10 + (Math.pow(durationInDays, 2) * 0.1);
                } else {
                    size = 10 + (Math.pow(1, 2) * 0.1);
                }
                // }

                var z = size;

                series.push([x, y, z]);
            }
        })
        console.log("-----series-----", series);
        return series;
    }
    const series = [{
        name: 'Training',
        data: generateData('Training')
    },
    {
        name: 'Test',
        data: generateData('Test')
    },
    {
        name: 'Project',
        data: generateData('Project')
    },
        // {
        //     name: 'Bubble3',
        //     data: generateData(new Date('11 Feb 2017 GMT').getTime(), 20, {
        //         min: 10,
        //         max: 60
        //     })
        // },
        // {
        //     name: 'Bubble4',
        //     data: generateData(new Date('11 Feb 2017 GMT').getTime(), 20, {
        //         min: 10,
        //         max: 60
        //     })
        // }
    ];

    const options = {
        chart: {
            height: 450,
            type: 'bubble',
        },
        dataLabels: {
            enabled: false
        },
        fill: {
            opacity: 0.8
        },
        title: {
            text: 'Simple Bubble Chart'
        },
        xaxis: {
            tickAmount: 3,
            type: 'category',
        },
        yaxis: {
            max: 100
        }
    };

    return (
        <div>
            {mainRes?.length > 0 && <ReactApexChart options={options} series={series} type="bubble" height={450} />}
        </div>
    )
}

export default TestBubbleGraph