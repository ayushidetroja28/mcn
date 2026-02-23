import coin from "../../assets/images/icons/coin.png";
import ProjectCircleProgress from "../ProjectCircleProgress/ProjectCircleProgress";
import "./CEPInterviewerDetails.css";
import trophy from "../../assets/images/survey/trophy-cup-silhouette@3x.png";
import percent from "../../assets/images/survey/sale@3x.png";
import softSkills from "../../assets/images/survey/manual@3x.png";
import qualityQuestion from "../../assets/images/survey/quality-question.png";
import TrainingFeedback from "../TrainingFeedback/TrainingFeedback";

export default function CEPInterviewerDetails() {
  let trainingFeedback = [
    {
      username: "Uday",
      feedback:
        "Interviewer was good. He asked relevent questions. And his communication was quiet impressive.",
    },
    {
      username: "Pooja",
      feedback:
        "Interviewer was good. He asked relevent questions. And his communication was quiet impressive.",
    },
  ];

  return (
    <div className="cep-interviewer-detail-container">
      <div className="view-project-wrapper">
        <div className="view-project-header-container">
          <div className="view-project-header-sub-container">
            <h1 className="header-3 project-detail-header-text">
              Product Designer
            </h1>
          </div>
          <div className="coin-duration-container">
            <div className="coin-container">
              <img src={coin} alt="" className="coin-image" />
              <h1 className="header-6 coin-image-text">200</h1>
            </div>
          </div>
        </div>

        <div className="view-project-lower-container">
          {/* padding */}
          <div className="view-project-lower-first-wrapper">
            <div className="view-project-attribute-container">
              {/* att */}
              <div className="view-project-single-attribute-container">
                <h1 className="text-tiny-normal view-project-color-brown">
                  Company
                </h1>
                <h1 className="text-2b">Adobe Design</h1>
              </div>
              <div className="view-project-single-attribute-container">
                <h1 className="text-tiny-normal view-project-color-brown">
                  Experience
                </h1>
                <h1 className="text-2b">7 Years</h1>
              </div>
              <div className="view-project-single-attribute-container">
                <h1 className="text-tiny-normal view-project-color-brown">
                  No. of Interviews
                </h1>
                <h1 className="text-2b">136</h1>
              </div>
            </div>
            {/* skill */}
            <div className="view-project-skills-container">
              <h1 className="text-tiny-normal view-project-color-brown">
                Skills
              </h1>
              <div className="view-project-skills-list-wrapper">
                <div className="view-project-skill-item">Adobe Photoshop</div>
                <div className="view-project-skill-item">Sketch</div>
              </div>
            </div>
          </div>
          <div className="past-submitted-project-details-container cep-interviewer-graph-container">
            <h1 className="header-4 cep-interviewer-graph-header">Ratings</h1>
            <div className="past-submitted-project-details-middle-container">
              <ProjectCircleProgress rating="4.0" hideCircle />
              <div className="past-submitted-project-details-upper-container cep-interviewer-graph-wrapper">
                <div className="past-submitted-project-detail-sub-container">
                  <div className="past-submitted-project-details-image-container cep-graph-image-wrapper">
                    <img
                      src={qualityQuestion}
                      alt="trophy"
                      className="past-submitted-project-details-image"
                    />
                  </div>
                  <div className="past-submitted-project-text-container cep-graph-sub-wrapper">
                    <h1 className="text-tiny-normal">Quality of Question</h1>
                    <div className="choose-test-performance-sub-marks-container">
                      <div className="choose-test-performance-filler-track">
                        <div
                          style={{ width: `80%` }}
                          className="choose-test-performance-filler"
                        ></div>
                      </div>
                      <h1 className="text-2 choose-test-performance-sub-container-score">
                        4.0
                      </h1>
                    </div>
                  </div>
                </div>
                <div className="past-submitted-project-detail-sub-container">
                  <div className="past-submitted-project-details-image-container cep-graph-image-wrapper past-submitted-project-details-image-container1">
                    <img
                      src={softSkills}
                      alt="soft-skills"
                      className="past-submitted-project-details-image"
                    />
                  </div>
                  <div className="past-submitted-project-text-container cep-graph-sub-wrapper">
                    <h1 className="text-tiny-normal">Soft Skills</h1>
                    <div className="choose-test-performance-sub-marks-container">
                      <div className="choose-test-performance-filler-track">
                        <div
                          style={{ width: `60%` }}
                          className="choose-test-performance-filler"
                        ></div>
                      </div>
                      <h1 className="text-2 choose-test-performance-sub-container-score">
                        3.0
                      </h1>
                    </div>
                  </div>
                </div>
                <div className="past-submitted-project-detail-sub-container">
                  <div className="past-submitted-project-details-image-container cep-graph-image-wrapper past-submitted-project-details-image-container2">
                    <img
                      src={percent}
                      alt="percent"
                      className="past-submitted-project-details-image"
                    />
                  </div>
                  <div className="past-submitted-project-text-container cep-graph-sub-wrapper">
                    <h1 className="text-tiny-normal">Technical Skills</h1>
                    <div className="choose-test-performance-sub-marks-container">
                      <div className="choose-test-performance-filler-track">
                        <div
                          style={{ width: `64%` }}
                          className="choose-test-performance-filler"
                        ></div>
                      </div>
                      <h1 className="text-2 choose-test-performance-sub-container-score">
                        3.2
                      </h1>
                    </div>
                  </div>
                </div>
                <div className="past-submitted-project-detail-sub-container">
                  <div className="past-submitted-project-details-image-container cep-graph-image-wrapper past-submitted-project-details-image-container2">
                    <img
                      src={percent}
                      alt="percent"
                      className="past-submitted-project-details-image"
                    />
                  </div>
                  <div className="past-submitted-project-text-container cep-graph-sub-wrapper">
                    <h1 className="text-tiny-normal">Expectations meet</h1>
                    <div className="choose-test-performance-sub-marks-container">
                      <div className="choose-test-performance-filler-track">
                        <div
                          style={{ width: `40%` }}
                          className="choose-test-performance-filler"
                        ></div>
                      </div>
                      <h1 className="text-2 choose-test-performance-sub-container-score">
                        2.0
                      </h1>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <TrainingFeedback data={trainingFeedback} />
        </div>
      </div>
    </div>
  );
}
