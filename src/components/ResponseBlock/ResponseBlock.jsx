import ReactApexChart from "react-apexcharts";
import "./ResponseBlock.css";

export default function ResponseBlock(props) {
  // console.log(props.shortAnswers)
  let emojiRatingOpt = ["Terrible", "Bad", "Okay", "Good", "Great"];
  let starRatingOpt = ["One", "Two", "Three", "Four", "Five"];
  let yesNoOpt = ["Yes", "No"];
  let numberRatingOpt = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"];

  let placeholderObject = {
    series: [],
    options: {
      chart: {
        width: 380,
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
        dropShadow: { enabled: false },
        style: {
          fontSize: "14px",
          fontFamily: "Montserrat, Arial, sans-serif",
          fontWeight: "normal",
        },
      },
      responsive: [
        {
          breakpoint: 1400,
          options: {
            chart: {
              width: 380,
            },
          },
        },
        {
          breakpoint: 1200,
          options: {
            chart: {
              width: 360,
            },
          },
        },
        {
          breakpoint: 1050,
          options: {
            chart: {
              width: 340,
            },
          },
        },
        {
          breakpoint: 900,
          options: {
            chart: {
              width: 300,
            },
          },
        },
        {
          breakpoint: 850,
          options: {
            chart: {
              width: 290,
            },
          },
        },
        {
          breakpoint: 700,
          options: {
            chart: {
              width: 300,
            },
          },
        },
        {
          breakpoint: 625,
          options: {
            chart: {
              width: 360,
            },
          },
        },
        {
          breakpoint: 520,
          options: {
            chart: {
              width: 340,
            },
          },
        },
        {
          breakpoint: 500,
          options: {
            chart: {
              width: 320,
            },
          },
        },
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 300,
            },
          },
        },
        {
          breakpoint: 450,
          options: {
            chart: {
              width: 280,
            },
          },
        }
      ],
      labels: [],
      colors: ["#61d4b4", "#ec49b3", "#f28c62", "#fad265"],
    },
  };

  const getResponse = (questionType) => {
    let jsx = <></>;
    if (questionType === "short_answer") {
      jsx = (
        <div className="response-block-scroll-container">
          {props.shortAnswers.map((answer, index) => {
            return (
              <div className="response-block-text-answer-container" key={index}>
                <h1 className="text-medium-normal">{answer}</h1>
              </div>
            );
          })}
        </div>
      );
    }
    if (questionType === "long_answer") {
      jsx = (
        <div className="response-block-scroll-container">
          {props.longAnswers.map((answer, index) => {
            return (
              <div className="response-block-text-answer-container" key={index}>
                <h1 className="text-medium-normal">{answer}</h1>
              </div>
            );
          })}
        </div>
      );
    }
    if (questionType === "single_choice") {
      placeholderObject.series = props.singleChoiceArr;
      placeholderObject.options.labels = props.singleChoiceOpt;
      jsx = (
        <ReactApexChart
          options={placeholderObject.options}
          series={placeholderObject.series}
          type="pie"
          width={500}
        />
      );
    }
    if (questionType === "MCQ") {
      placeholderObject.series = props.multipleChoiceArr;
      placeholderObject.options.labels = props.multipleChoiceOpt;
      jsx = (
        <ReactApexChart
          options={placeholderObject.options}
          series={placeholderObject.series}
          type="pie"
          width={500}
        />
      );
    }
    if (questionType === "emoji_rating") {
      placeholderObject.series = props.emojiRatingArr;
      placeholderObject.options.labels = emojiRatingOpt;
      jsx = (
        <ReactApexChart
          options={placeholderObject.options}
          series={placeholderObject.series}
          type="pie"
          width={460}
        />
      );
    }
    if (questionType === "star_rating") {
      placeholderObject.series = props.startRatingArr;
      placeholderObject.options.labels = starRatingOpt;
      jsx = (
        <ReactApexChart
          options={placeholderObject.options}
          series={placeholderObject.series}
          type="pie"
          width={460}
        />
      );
    }
    if (questionType === "number_rating") {
      placeholderObject.series = props.numberRatingArr;
      placeholderObject.options.labels = numberRatingOpt;
      jsx = (
        <ReactApexChart
          options={placeholderObject.options}
          series={placeholderObject.series}
          type="pie"
          width={460}
        />
      );
    }
    if (questionType === "yes_no") {
      placeholderObject.series = props.yesNoArr;
      placeholderObject.options.labels = yesNoOpt;
      jsx = (
        <ReactApexChart
          options={placeholderObject.options}
          series={placeholderObject.series}
          type="pie"
          width={460}
        />
      );
    }
    // console.log(jsx)
    return jsx;
  };

  // console.log();

  return (
    <div className={`response-block-container`}>
      {getResponse(props.questionType)}
    </div>
  );
}
