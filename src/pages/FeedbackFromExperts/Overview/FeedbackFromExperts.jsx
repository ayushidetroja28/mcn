import ReactApexChart from "react-apexcharts";
import suggestedSKills from "../../../assets/images/survey/tests-white.png";
import thumbsUp from "../../../assets/images/survey/thumbs-up-white.png";

import trainings from "../../../assets/images/survey/course-type.png";
import interviews from "../../../assets/images/survey/interview-white.png";
import tests from "../../../assets/images/survey/tests-white.png";
import mentoring from "../../../assets/images/survey/mentoring-white.png";
import coaching from "../../../assets/images/survey/coaching-white.png";
import projects from "../../../assets/images/survey/projects-white.png";
import "../../Projects/Overview/Overview.css";
import "../../SuggestionFromExperts/Overview/Overview.css";
import "./FeedbackFromExperts.css";
import SWOT from "../../../components/SWOT/SWOT";
import FeedbackModal from "../../../components/FeedbackModal/FeedbackModal";
import SWOT2 from "../../../components/SWOT/SWOT2";

export default function FeedbackFromExperts() {
  const DashboardBox = ({ icon, point, name, box }) => (
    <div
      className={`${box} project-overview-dashboard-container feedback-experts-dashboard-container`}
    >
      <div className="project-overview-sub-container">
        <div className="icon overview-icon-container">
          <img src={icon} height={15} alt="icon" />
        </div>
        <div className="">
          <div className="box-points">{point}</div>
          <div className="box-name">{name}</div>
        </div>
      </div>
    </div>
  );

  const series = [50, 20];

  let data = {
    series: [
      {
        name: "Rating",
        data: [4.4, 5, 3.1, 2.7],
      },
    ],
    options: {
      chart: {
        type: "bar",
        height: 200,
        stacked: true,
      },
      stroke: {
        width: 1,
        colors: ["#fff"],
      },
      dataLabels: {
        enabled: false,
      },
      plotOptions: {
        bar: {
          horizontal: true,
        },
      },
      xaxis: {
        categories: [
          "Communication skills",
          "Soft Skills",
          "Technical Skills",
          "Expectations meet",
        ],
      },
      yaxis: {
        max: 5,
      },
      fill: {
        opacity: 1,
      },
      colors: ["#47d59f", "#edeef8"],
    },
  };

  return (
    <div className="feedback-from-experts-container">
      <div>
        <h4 className="header-2 suggestion-overview-subheaders">
          Overall Feedback on Skills by Mentor, Interviewer & Coach
        </h4>
      </div>
      <div className="">
        <div className="over-view">
          <div className="feedback-experts-overview-top-container">
            <DashboardBox
              icon={suggestedSKills}
              point="17"
              name="Total Session /Interview/Test"
              box="total_sessions"
            />
            <DashboardBox
              icon={thumbsUp}
              point="12"
              name="Feedback Received"
              box="feedback_received"
            />
          </div>
          <div className="">
            <h4 className="header-2 suggestion-overview-subheaders feedback-experts-header-2">
              Ratings Report
            </h4>
          </div>
          <div className="suggestion-overview-chart-container feedback-experts-chart-container">
            <div className="suggestion-overview-chart-wrapper">
              <div className="suggestion-overview-chart-sub-wrapper feedback-experts-overview-chart-sub-wrapper">
                <div className="feedback-experts-average-score-container">
                  <div className="feedback-experts-average-score-text-container">
                    <h1 className="header-1a feedback-experts-average-score-text-1">
                      4.5
                    </h1>
                    <h1 className="header-2 feedback-experts-average-score-text-2">
                      {" "}
                      / 5
                    </h1>
                  </div>
                  <h1 className="text-3 feedback-experts-average-score-text-3">
                    Average Score
                  </h1>
                </div>
                <h1 className="btn-text-3 suggestion-overview-chart-text">
                  SKILLS
                </h1>
                <ReactApexChart
                  options={data.options}
                  series={data.series}
                  type="bar"
                  height={200}
                />
              </div>
            </div>
            <div className="suggestion-overview-activity-container feedback-experts-activity-container">
              <SWOT2
                strengths={["Photoshop", "Wireframe"]}
                weakness={["Prototype"]}
                oppurtunities={["Low fidelity wireframe"]}
                threats={["Illustrator"]}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
