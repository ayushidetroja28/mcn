import ReactApexChart from "react-apexcharts";
import suggestedSKills from "../../../assets/images/survey/tests-white.png";
import thumbsUp from "../../../assets/images/survey/thumbs-up-white.png";
import skillsPending from "../../../assets/images/survey/skills-pending.png";
import trainings from "../../../assets/images/survey/course-type.png";
import interviews from "../../../assets/images/survey/interview-white.png";
import tests from "../../../assets/images/survey/tests-white.png";
import mentoring from "../../../assets/images/survey/mentoring-white.png";
import coaching from "../../../assets/images/survey/coaching-white.png";
import projects from "../../../assets/images/survey/projects-white.png";
import "../../Projects/Overview/Overview.css";
import "./Overview.css";

export default function SuggestionsOverview(props) {
  const DashboardBox = ({ icon, point, name, box }) => (
    <div className={`${box} project-overview-dashboard-container`}>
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

  const options = {
    chart: {
      width: 380,
      type: "pie",
    },
    labels: ["Worked on", "Pending"],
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
        breakpoint: 480,
        options: {
          chart: {
            width: 200,
            height: 500,
          },
          legend: {
            position: "bottom",
          },
        },
      },
    ],
  };

  return (
    <div className="suggestion-from-experts-container">
      <div className="">
        <h4 className="header-2 suggestion-overview-subheaders">Overall Suggestions on Skills by Mentor, Interviewer & Coach</h4>
      </div>
      <div className="">
        <div className="over-view">
          <div className="projects-overview-top-container">
            <DashboardBox
              icon={suggestedSKills}
              point="30"
              name="Skills Suggested"
              box="skills_suggested"
            />
            <DashboardBox
              icon={thumbsUp}
              point="12"
              name="Skills worked on"
              box="skills_worked_on"
            />
            <DashboardBox
              icon={skillsPending}
              point="0"
              name="Skills Pending"
              box="skills_pending"
            />
          </div>
          <div className="suggestion-overview-chart-container">
            <div className="suggestion-overview-chart-wrapper">
              <div className="">
                <h4 className="header-2 suggestion-overview-subheaders">
                  Overall Graphical Representation
                </h4>
              </div>
              <div className="suggestion-overview-chart-sub-wrapper">
                <ReactApexChart
                  options={options}
                  series={series}
                  type="pie"
                  height={500}
                  width={480}
                />
              </div>
            </div>
            <div className="suggestion-overview-activity-container">
              <h1 className="header-2 suggestion-overview-subheaders">
                Suggestions per activity
              </h1>
              <div className="suggestion-overview-activity-wrapper">
                <div className="take-survey-upper-container results-test-details-container">
                  <div className="results-candidate-details-item">
                    <div className="results-candidate-details-image-wrapper">
                      <div className="results-candidate-details-image-container">
                        <img
                          className="results-candidate-details-image"
                          src={trainings}
                          alt=""
                        />
                      </div>
                      <h1 className="text-1a results-candidate-text">
                        Trainings
                      </h1>
                    </div>
                    <h1 className="text-bold results-candidate-text">
                      08 <span className="text-1a">/ 10</span>
                    </h1>
                  </div>
                  <div className="results-candidate-details-divider"></div>
                  <div className="results-candidate-details-item">
                    <div className="results-candidate-details-image-wrapper">
                      <div className="results-candidate-details-image-container1 results-candidate-details-image-container">
                        <img
                          className="results-candidate-details-image"
                          src={interviews}
                          alt=""
                        />
                      </div>
                      <h1 className="text-1a results-candidate-text">
                        Interviews
                      </h1>
                    </div>
                    <h1 className="text-bold results-candidate-text">
                      04 <span className="text-1a">/ 04</span>
                    </h1>
                  </div>
                  <div className="results-candidate-details-divider"></div>
                  <div className="results-candidate-details-item">
                    <div className="results-candidate-details-image-wrapper">
                      <div className="results-candidate-details-image-container2 results-candidate-details-image-container">
                        <img
                          className="results-candidate-details-image"
                          src={tests}
                          alt=""
                        />
                      </div>
                      <h1 className="text-1a results-candidate-text">Tests</h1>
                    </div>
                    <h1 className="text-bold results-candidate-text">
                      08 <span className="text-1a">/ 09</span>
                    </h1>
                  </div>
                  <div className="results-candidate-details-divider"></div>
                  <div className="results-candidate-details-item">
                    <div className="results-candidate-details-image-wrapper">
                      <div className="results-candidate-details-image-container3 results-candidate-details-image-container">
                        <img
                          className="results-candidate-details-image"
                          src={mentoring}
                          alt=""
                        />
                      </div>
                      <h1 className="text-1a results-candidate-text">
                        Mentoring Sessions
                      </h1>
                    </div>
                    <h1 className="text-bold results-candidate-text">
                      04 <span className="text-1a">/ 04</span>
                    </h1>
                  </div>
                  <div className="results-candidate-details-divider"></div>
                  <div className="results-candidate-details-item">
                    <div className="results-candidate-details-image-wrapper">
                      <div className="results-candidate-details-image-container4 results-candidate-details-image-container">
                        <img
                          className="results-candidate-details-image"
                          src={coaching}
                          alt=""
                        />
                      </div>
                      <h1 className="text-1a results-candidate-text">
                        Coaching Sessions
                      </h1>
                    </div>
                    <h1 className="text-bold results-candidate-text">
                      07 <span className="text-1a">/ 07</span>
                    </h1>
                  </div>
                  <div className="results-candidate-details-divider"></div>
                  <div className="results-candidate-details-item">
                    <div className="results-candidate-details-image-wrapper">
                      <div className="results-candidate-details-image-container5 results-candidate-details-image-container">
                        <img
                          className="results-candidate-details-image"
                          src={projects}
                          alt=""
                        />
                      </div>
                      <h1 className="text-1a results-candidate-text">
                        Projects
                      </h1>
                    </div>
                    <h1 className="text-bold results-candidate-text">
                      04 <span className="text-1a">/ 06</span>
                    </h1>
                  </div>
                  <div className="results-candidate-details-divider"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
