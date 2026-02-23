import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import close from "../../assets/images/survey/close@3x.png";
import dateImage from "../../assets/images/survey/date-and-time@3x.png";
import percent from "../../assets/images/survey/sale@3x.png";
import tests from "../../assets/images/survey/tests-white.png";
import trophy from "../../assets/images/survey/trophy-cup-silhouette@3x.png";
import { getFeedback } from "../../services/slices/feedbackByExpertsSlice";
import ProjectCircleProgress from "../ProjectCircleProgress/ProjectCircleProgress";
import "./FeedbackModal.css";

export default function FeedbackModal(props) {
  const [attributeKeys, setAttributeKeys] = useState([]);
  const [attributeValues, setAttributeValues] = useState([]);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();
  const { feedbackDetails } = useSelector((state) => state.feedbackByExperts);

  useEffect(() => {
    if (feedbackDetails) {
      let keys = Object.keys(feedbackDetails.attributes[0]);
      let values = Object.values(feedbackDetails.attributes[0]);
      let tmpArr = [];
      keys.forEach((data, index) => {
        let split = data.split("_");
        let word = "";
        let tmp = "";
        split.forEach((d) => {
          let letter = d[0].toUpperCase();
          word = letter + d.slice(1);
          if (!tmp) {
            tmp += word;
          } else {
            tmp = tmp + " " + word;
          }
        });
        tmpArr.push(tmp);
        tmp = "";
      });
      setAttributeKeys(tmpArr);
      setAttributeValues(values);
      setLoading(false)
    }
  }, [feedbackDetails]);

  useEffect(() => {
    dispatch(
      getFeedback({
        feedback_id: 98,
      })
    );
  }, []);

  let data = [
    {
      name: "Communication skills",
      value: 4,
    },
    {
      name: "Soft Skills",
      value: 3.2,
    },
    {
      name: "Technical Skills",
      value: 3.6,
    },
    {
      name: "Expectations meet",
      value: 3,
    },
  ];

  let images = [trophy, tests, percent];

  return (
    <div className="feedback-modal-container">
      <div className="feedback-modal-wrapper">
        <div className="feedback-modal-header-container">
          <div className="view-project-header-container past-submitted-project-header-container feedback-modal-project-header-container">
            <div className="feedback-modal-header-wrapper">
              <h1 className="header-3 view-project-header-text">
                Feedback for you
              </h1>
              <div className="project-detail-date-container">
                <img
                  src={dateImage}
                  alt="date"
                  className="project-detail-date-image"
                />
                <h1 className="text-2 project-detail-date-text">
                  01 Mar 2020 at 01:30 AM
                </h1>
              </div>
            </div>
            <div className="feedback-modal-close-button-container">
              <img
                src={close}
                alt="close"
                className="feedback-modal-close-image"
                onClick={props.onClose}
              />
            </div>
          </div>
        </div>
        <div className="view-project-lower-container">
          {/* main container to flex for swot and graph */}
          <div className="past-submitted-project-upper-container feedback-modal-project-upper-container">
            {/* graph */}
            <div className="past-submitted-project-details-container">
              <div className="past-submitted-project-details-upper-container">
                {attributeKeys.map((keys, index) => {
                  return (
                    <div className="past-submitted-project-detail-sub-container">
                      <div className="past-submitted-project-details-image-container">
                        <img
                          src={index > 2 ? images[2] : images[index]}
                          alt="trophy"
                          className="past-submitted-project-details-image"
                        />
                      </div>
                      <div className="past-submitted-project-text-container">
                        <h1 className="text-tiny-normal">{keys}</h1>
                        <h1 className="text-2b">{attributeValues[index]}</h1>
                      </div>
                    </div>
                  );
                })}
                {/* <div className="past-submitted-project-detail-sub-container">
                  <div className="past-submitted-project-details-image-container">
                    <img
                      src={trophy}
                      alt="trophy"
                      className="past-submitted-project-details-image"
                    />
                  </div>
                  <div className="past-submitted-project-text-container">
                    <h1 className="text-tiny-normal">Score</h1>
                    <h1 className="text-2b">65 / 100</h1>
                  </div>
                </div>
                <div className="past-submitted-project-detail-sub-container">
                  <div className="past-submitted-project-details-image-container past-submitted-project-details-image-container0">
                    <img
                      src={tests}
                      alt="trophy"
                      className="past-submitted-project-details-image past-submitted-project-details-image0"
                    />
                  </div>
                  <div className="past-submitted-project-text-container">
                    <h1 className="text-tiny-normal">Answered Questions</h1>
                    <h1 className="text-2b">20 / 25</h1>
                  </div>
                </div>
                <div className="past-submitted-project-detail-sub-container">
                  <div className="past-submitted-project-details-image-container past-submitted-project-details-image-container1">
                    <img
                      src={percent}
                      alt="percent"
                      className="past-submitted-project-details-image"
                    />
                  </div>
                  <div className="past-submitted-project-text-container">
                    <h1 className="text-tiny-normal">Soft Skills</h1>
                    <h1 className="text-2b">63 %</h1>
                  </div>
                </div>
                <div className="past-submitted-project-detail-sub-container">
                  <div className="past-submitted-project-details-image-container past-submitted-project-details-image-container2">
                    <img
                      src={percent}
                      alt="percent"
                      className="past-submitted-project-details-image"
                    />
                  </div>
                  <div className="past-submitted-project-text-container">
                    <h1 className="text-tiny-normal">Technical Skills</h1>
                    <h1 className="text-2b">63 %</h1>
                  </div>
                </div> */}
              </div>
              <div className="past-submitted-project-details-middle-container">
                <ProjectCircleProgress rating="4.0" />
                <div className="past-submitted-project-details-bars">
                  {data.map((obj, index) => {
                    return (
                      <div
                        className="past-choose-test-performance-sub-container"
                        key={index}
                      >
                        <h1 className="text-3 choose-test-performance-sub-container-header">
                          {obj.name}
                        </h1>
                        <div className="choose-test-performance-sub-marks-container">
                          <div className="choose-test-performance-filler-track">
                            <div
                              style={{ width: `${(obj.value / 5) * 100}%` }}
                              className="choose-test-performance-filler"
                            ></div>
                          </div>
                          <h1 className="text-2 choose-test-performance-sub-container-score">
                            {obj.value}
                          </h1>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="past-submitted-project-details-lower-container">
                <h1 className="text-2b">you can do better.</h1>
              </div>
            </div>
            {/* swot */}
            <div className="past-submitted-project-swot-container">
              <div className="past-submitted-project-swot-upper-container">
                <div className="past-submitted-project-strength-container">
                  <div className="past-submitted-strength-text-container">
                    <h1 className="text-2 past-submitted-strength-header-text">
                      Strength
                    </h1>
                    <h1 className="text-1bb">Strength 1</h1>
                    <h1 className="text-1bb">Strength 2</h1>
                  </div>
                  <div className="past-submitted-strength-sub-container">
                    <div className="past-submitted-strength-s-container">
                      <h1 className="header-3 past-submitted-swot-letter-text">
                        S
                      </h1>
                    </div>
                  </div>
                </div>

                <div className="past-submitted-project-weakness-container">
                  <div className="past-submitted-weakness-text-container">
                    <h1 className="text-2 past-submitted-weakness-header-text">
                      Weakness
                    </h1>
                    <h1 className="text-1bb">Strength 1</h1>
                    <h1 className="text-1bb">Strength 2</h1>
                  </div>
                  <div className="past-submitted-weakness-sub-container">
                    <div className="past-submitted-weakness-w-container">
                      <h1 className="header-3 past-submitted-swot-letter-text">
                        W
                      </h1>
                    </div>
                  </div>
                </div>
              </div>
              <div className="past-submitted-project-swot-lower-container">
                <div className="past-submitted-project-oppurtunity-container">
                  <div className="past-submitted-oppurtunity-text-container">
                    <h1 className="text-2 past-submitted-oppurtunity-header-text">
                      Opportunities
                    </h1>
                    <h1 className="text-1bb">Strength 1</h1>
                    <h1 className="text-1bb">Strength 2</h1>
                  </div>
                  <div className="past-submitted-oppurtunity-sub-container">
                    <div className="past-submitted-oppurtunity-o-container">
                      <h1 className="header-3 past-submitted-swot-letter-text">
                        O
                      </h1>
                    </div>
                  </div>
                </div>

                <div className="past-submitted-project-threat-container">
                  <div className="past-submitted-threat-text-container">
                    <h1 className="text-2 past-submitted-threats-header-text">
                      Threats
                    </h1>
                    <h1 className="text-1bb">Strength 1</h1>
                    <h1 className="text-1bb">Strength 2</h1>
                  </div>
                  <div className="past-submitted-threat-sub-container">
                    <div className="past-submitted-threat-t-container">
                      <h1 className="header-3 past-submitted-swot-letter-text">
                        T
                      </h1>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
