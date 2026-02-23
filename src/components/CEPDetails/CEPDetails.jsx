import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import training2 from "../../assets/images/Photoshop-1.webp";
import training4 from "../../assets/images/Photoshop-4.jpg";
import book1 from "../../assets/images/book1.jpg";
import book2 from "../../assets/images/book2.jpg";
import book3 from "../../assets/images/book3.png";
import book4 from "../../assets/images/book4.jpg";
import book5 from "../../assets/images/book5.jpg";
import training3 from "../../assets/images/photoshop-3.jpg";
import training1 from "../../assets/images/photoshop.jpg";
import dateImage from "../../assets/images/survey/date-and-time@3x.png";
import softSkill from "../../assets/images/survey/manual@3x.png";
import nextArrow from "../../assets/images/survey/next-arrow.png";
import prevArrow from "../../assets/images/survey/previous-arrow.png";
import percent from "../../assets/images/survey/sale@3x.png";
import trophy from "../../assets/images/survey/trophy-cup-silhouette@3x.png";
import ProjectCircleProgress from "../../components/ProjectCircleProgress/ProjectCircleProgress";
import { getDate } from "../../components/Survey/utilities/helpers";
import TrainingsCard from "../../components/TrainingsCard/TrainingsCard";
import CEPStructure from "../../pages/CEP/Overview/CEPStructure/CEPStructure";
import "../../pages/Projects/PastSubmittedProject/PastSubmittedProject.css";
import { getRecommendationTrainingApi } from "../../services/slices/trainingSlice";
import CEPNotes from "../CEPNotes/CEPNotes";
import SWOT2 from "../SWOT/SWOT2";
import "./CEPDetails.css";

export default function CEPDetails(props) {
  let project = props.assignment ? "Assignment5" : "Project5";
  let type = props.assignment ? "Group Assignment" : "Group Project";
  const { pastProjectInstance } = useSelector((state) => state.project);
  const { pastAssignmentInstance } = useSelector((state) => state.assignment);
  const { cep_overview } = useSelector((state) => state.cep);
  const [detailsData, setDetailsData] = useState(null);
  const [loading, setLoading] = useState(true);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { getRecommendationTrainingData } = useSelector((state) => state.training);
  const [trainingData, setTrainingData] = useState([]);
  const trainingRef = useRef();
  const duration = (decimalTime) => {
    let hours = Math.floor(decimalTime);
    let minutes = Math.round((decimalTime - hours) * 60);
    return hours === 0 ? (minutes + "min") : (hours + "hrs " + minutes + "min");
  }

  useEffect(() => {
    if (getRecommendationTrainingData?.length > 0) {
      let training = [];
      getRecommendationTrainingData?.map((item) => {
        training.push(item);
      })
      setTrainingData(training);
    }
  }, [getRecommendationTrainingData])

  useEffect(() => {
    dispatch(getRecommendationTrainingApi({ activity: 'trainings' }));
  }, [])

  useEffect(() => {
    if (pastProjectInstance) {
      setDetailsData(pastProjectInstance);
    }
    if (pastAssignmentInstance) {
      setDetailsData(pastAssignmentInstance);
    }
  }, [pastProjectInstance, pastAssignmentInstance]);

  useEffect(() => {
    if (detailsData) {
      setLoading(false);
    }
  }, [detailsData]);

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
  let trainingData2 = [
    {
      title: "Ultimate Photoshop Training: From Beginner to Pro",
      image: training1,
    },
    {
      title: "Photoshop CC 2020 MasterClass",
      image: training2,
    },
    {
      title: "Adobe Photoshop CC - Essentials Training Course",
      image: training3,
    },
    {
      title: "Ultimate Photoshop Training: From Beginner to Pro",
      image: training4,
    },
  ];

  let booksData = [
    {
      image: book1,
    },
    {
      image: book2,
    },
    {
      image: book3,
    },
    {
      image: book4,
    },
    {
      image: book5,
    },
  ];
  let projectFeedbackKeys = [
    {
      name: "Readability",
      value: "readability",
    },
    {
      name: "Maintainability",
      value: "maintainability",
    },
    {
      name: "Accuracy",
      value: "accuracy",
    },
    {
      name: "Object Modeling",
      value: "object_modeling",
    },
  ];

  return (
    <div className="cep-details-container">
      <div className="submitted-project-wrapper">
        {!loading && (props.project || props.assignment) && (
          <div className="view-project-wrapper">
            <div className="view-project-header-container past-submitted-project-header-container">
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
                  {`${getDate(detailsData.date)}`}
                </h1>
              </div>
            </div>
            <div className="view-project-lower-container">
              {/* main container to flex for swot and graph */}
              <div className="past-submitted-project-upper-container">
                {/* graph */}
                <div className="past-submitted-project-details-container">
                  <div className="past-submitted-project-details-upper-container">
                    <div className="past-submitted-project-detail-sub-container">
                      <div className="past-submitted-project-details-image-container">
                        <img
                          src={trophy}
                          alt="trophy"
                          className="past-submitted-project-details-image"
                        />
                      </div>
                      <div className="past-submitted-project-text-container">
                        <h1 className="text-tiny-normal">Score</h1>
                        <h1 className="text-2b">
                          {detailsData.feedback_to_candidate?.score} / 100
                        </h1>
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
                        <h1 className="text-2b">
                          {detailsData.feedback_to_candidate?.technical_skills}{" "}
                          %
                        </h1>
                      </div>
                    </div>
                  </div>
                  <div className="past-submitted-project-details-middle-container">
                    <ProjectCircleProgress
                      rating={detailsData.feedback_to_candidate?.rating}
                    />
                    <div className="past-submitted-project-details-bars">
                      {projectFeedbackKeys.map((obj, index) => {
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
                                  style={{
                                    width: `${(detailsData.feedback_to_candidate?.[
                                      obj.value
                                    ] /
                                      5) *
                                      100
                                      }%`,
                                  }}
                                  className="choose-test-performance-filler"
                                ></div>
                              </div>
                              <h1 className="text-2 choose-test-performance-sub-container-score">
                                {detailsData.feedback_to_candidate?.[obj.value]}
                              </h1>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  <div className="past-submitted-project-details-lower-container">
                    <h1 className="text-2b">
                      {detailsData.feedback_to_candidate?.summary}
                    </h1>
                  </div>
                </div>
                {/* swot */}
                {!props.assignment && (
                  <SWOT2
                    strengths={detailsData.feedback_to_candidate?.strengths}
                    weakness={
                      detailsData.feedback_to_candidate?.weaknesses
                        ? detailsData.feedback_to_candidate?.weaknesses
                        : detailsData.feedback_to_candidate?.weakness
                    }
                    oppurtunities={
                      detailsData.feedback_to_candidate?.opportunities
                    }
                    threats={detailsData.feedback_to_candidate?.threats}
                  />
                )}
              </div>
            </div>
          </div>
        )}
        {!props.project && !props.assignment && (
          <div className="submitted-project-sub-container">
            <div className="view-project-wrapper">
              <div className="view-project-header-container past-submitted-project-header-container">
                <h1 className="header-3 view-project-header-text">
                  Feedback for Interview - Adobe Photoshop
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
              <div className="view-project-lower-container">
                {/* main container to flex for swot and graph */}
                <div className="past-submitted-project-upper-container">
                  {/* graph */}
                  <div className="past-submitted-project-details-container">
                    <div className="past-submitted-project-details-upper-container">
                      <div className="past-submitted-project-detail-sub-container">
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
                        <div className="past-submitted-project-details-image-container past-submitted-project-details-image-container1">
                          <img
                            src={percent}
                            alt="percent"
                            className="past-submitted-project-details-image"
                          />
                        </div>
                        <div className="past-submitted-project-text-container">
                          <h1 className="text-tiny-normal">
                            Answered Questions
                          </h1>
                          <h1 className="text-2b">20 / 25</h1>
                        </div>
                      </div>
                      <div className="past-submitted-project-detail-sub-container">
                        <div className="past-submitted-project-details-image-container past-submitted-project-details-image-container4">
                          <img
                            src={softSkill}
                            alt="softskill"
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
                      </div>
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
                                    style={{
                                      width: `${(obj.value / 5) * 100}%`,
                                    }}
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
        )}
        <div className="cep-details-middle-container">
          <div className="cep-details-cep-structure-container">
            <CEPStructure
              trainingsCount={
                cep_overview.cep_plan[0]?.cep_resources?.trainings?.count
              }
              interviewsCount={
                cep_overview.cep_plan[0]?.cep_resources?.interviews?.count
              }
              testsCount={cep_overview.cep_plan[0]?.cep_resources?.tests?.count}
              mentoringsCount={
                cep_overview.cep_plan[0]?.cep_resources?.mentoring_sessions
                  ?.count
              }
              coachingsCount={
                cep_overview.cep_plan[0]?.cep_resources?.coaching_sessions
                  ?.count
              }
              projectsCount={
                cep_overview.cep_plan[0]?.cep_resources?.projects?.count
              }
              assignmentsCount={
                cep_overview.cep_plan[0]?.cep_resources?.assignments?.count
              }
            />
          </div>
          <div className="cep-details-cep-notes-container">
            <CEPNotes notes={!props.project && !props.assignment} />
          </div>
        </div>
        <div className="d-flex justify-content-between mt-3">
          <h1 className="header-1 results-sub-header">Recommended Trainings</h1>
          <div className="dashboard-test-slider-images-container">
            <div className="dashboard-test-slider-image-container">
              <img
                src={prevArrow}
                alt=""
                className="dashboard-test-slider-nav-image"
                onClick={() => (trainingRef.current.scrollLeft += -200)}
              />
            </div>
            <div className="dashboard-test-slider-image-container">
              <img
                src={nextArrow}
                alt=""
                className="dashboard-test-slider-nav-image"
                onClick={() => (trainingRef.current.scrollLeft += 200)}
              />
            </div>
          </div>
        </div>
        <div
          className="attempted-test-cards-main-container attempted-test-dashboard-test-slider-container"
          ref={trainingRef}
        >
          <div className="recommended-trainings-trainings-card-container dashboard-recommended-trainings-trainings-card-container">
            {(trainingData || [])?.map((data, index) => {
              return (
                <TrainingsCard
                  key={index}
                  title={data?.name || ''}
                  image={data?.thumbnail || training1}
                  level={data?.level}
                  buttonText="View Training"
                  duration={`${duration(data?.training_duration || 0)}`}
                  onClick={() => navigate(`/training_overview/training?id=${data?.id}`)}
                />
              );
            })}
          </div>
        </div>

        {/* <h1 className="header-1 results-sub-header">Recommended Tests</h1>
        <div className="recommended-test-container">
          {trainingData2.map((data, index) => {
            return (
              <TrainingsCard
                key={index}
                title={data.title}
                image={data.image}
                buttonText="Start Test"
                coin
                duration
              />
            );
          })}
        </div>

        <h1 className="header-1 results-sub-header">Recommended Books</h1>
        <div className="recommended-test-container">
          {booksData.map((data, index) => {
            return <BooksCard key={index} image={data.image} />;
          })}
        </div> */}
      </div>
    </div>
  );
}
