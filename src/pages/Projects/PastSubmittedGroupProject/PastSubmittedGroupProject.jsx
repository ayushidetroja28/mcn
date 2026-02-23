import { useSelector } from "react-redux";
import listIcon from "../../../assets/images/survey/group-16@3x.png";
import TrainingCrumbs from "../../../components/TrainingCrumbs/TrainingCrumbs";
import UploadedProjectFiles from "../../../components/UploadedProjectFiles/UploadedProjectFiles";
import dateImage from "../../../assets/images/survey/date-and-time@3x.png";
import trophy from "../../../assets/images/survey/trophy-cup-silhouette@3x.png";
import percent from "../../../assets/images/survey/sale@3x.png";
import ProjectCircleProgress from "../../../components/ProjectCircleProgress/ProjectCircleProgress";
import TrainingsCard from "../../../components/TrainingsCard/TrainingsCard";
import "../PastSubmittedProject/PastSubmittedProject.css";

import training1 from "../../../assets/images/photoshop.jpg";
import training2 from "../../../assets/images/Photoshop-1.webp";
import training3 from "../../../assets/images/photoshop-3.jpg";
import training4 from "../../../assets/images/Photoshop-4.jpg";
import nextArrow from "../../../assets/images/survey/next-arrow.png";
import prevArrow from "../../../assets/images/survey/previous-arrow.png";
import { getRecommendationTrainingApi } from "../../../services/slices/trainingSlice";
import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

export default function PastSubmittedGroupProject(props) {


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

  let project = "Project5";
  let type = "Group Project";
  const { pastProjectData } = useSelector((state) => state.project);
  const dummy = [
    "Submited Project By Amar",
    "Submited Project By Sachin",
    "Submited Project By Mandar",
  ];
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
  return (
    <div className="past-submitted-project-container">
      <TrainingCrumbs name={project} type={type} to="/recommended_projects" />
      <div className="submitted-project-wrapper">
        <h1 id='details' className="header-1">{project} - Detail</h1>
        <div className="submitted-project-sub-container">
          <div className="view-project-wrapper">
            <div className="view-project-header-container past-submitted-project-header-container">
              <h1 id='feedback_for_you' className="header-3 view-project-header-text">
                Feedback for you
              </h1>
              <div className="project-detail-date-container">
                <img
                  id='date_image'
                  src={dateImage}
                  alt="date"
                  className="project-detail-date-image"
                />
                <h1 id="date_value" className="text-2 project-detail-date-text">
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
              {/* submitted */}
              <div className="submitted-project-uploaded-files-container">
                {dummy.map((data, index) => {
                  return (
                    <UploadedProjectFiles
                      key={index}
                      header={data}
                      images={pastProjectData.images}
                      videos={pastProjectData.videos}
                      links={pastProjectData.links}
                      skills={pastProjectData.skills}
                      removeItem={() => { }}
                    />
                  );
                })}
              </div>
              <div className="view-project-lower-first-wrapper">
                <div className="view-project-attribute-container">
                  {/* att */}
                  <div className="view-project-single-attribute-container">
                    <h1 className="text-tiny-normal view-project-color-brown">
                      Type
                    </h1>
                    <h1 className="text-2b">Group Project</h1>
                  </div>
                  <div className="view-project-single-attribute-container">
                    <h1 className="text-tiny-normal view-project-color-brown">
                      Difficulty level
                    </h1>
                    <h1 className="text-2b">Intermediate</h1>
                  </div>
                  <div className="view-project-single-attribute-container">
                    <h1 className="text-tiny-normal view-project-color-brown">
                      Project Assign Date
                    </h1>
                    <h1 className="text-2b">12 May 2020</h1>
                  </div>
                  <div className="view-project-single-attribute-container">
                    <h1 className="text-tiny-normal view-project-color-brown">
                      Project Due Date
                    </h1>
                    <h1 className="text-2b">25 May 2020</h1>
                  </div>
                </div>
                {/* skill */}
                <div className="view-project-skills-container">
                  <h1 className="text-tiny-normal view-project-color-brown">
                    Skills
                  </h1>
                  <div className="view-project-skills-list-wrapper">
                    <div className="view-project-skill-item">Prototype</div>
                    <div className="view-project-skill-item">Low Fidelity</div>
                    <div className="view-project-skill-item">High Fidelity</div>
                    <div className="view-project-skill-item">Mockup</div>
                  </div>
                </div>
              </div>
              {/* description */}
              <div className="view-project-description-wrapper">
                <h1 className="header-4">Project Description</h1>
                <h1 className="text-1a view-project-color-brown">
                  Your class project is to draw an expressive cartoon face! This
                  can be a character that develops as you make your sketch, or
                  perhaps one of your favorite characters drawn in your style!
                </h1>
              </div>
              {/* materials */}
              <div className="view-project-materials-wrapper past-submitted-project-materials-wrapper">
                <h1 className="header-4 view-project-header-margin">
                  Materials
                </h1>

                <div className="view-project-materails-list-container">
                  <ul className="test-common-user-list view-project-material-list">
                    <li className="text-2a test-common-user-list-item view-project-material-list-item">
                      <img
                        className="test-common-user-list-image"
                        src={listIcon}
                        alt="list item"
                      />
                      <p className="view-project-materials-list-item-text text-1a view-project-color-brown">
                        Use whatever pencils, paper, and markers you have
                        available.
                      </p>
                    </li>
                    <li className="text-2a test-common-user-list-item view-project-material-list-item">
                      <img
                        className="test-common-user-list-image"
                        src={listIcon}
                        alt="list item"
                      />
                      <p className="view-project-materials-list-item-text text-1a view-project-color-brown">
                        Recommended materials:
                      </p>
                    </li>
                    <li className="text-2a test-common-user-list-item view-project-material-list-item">
                      <img
                        className="test-common-user-list-image"
                        src={listIcon}
                        alt="list item"
                      />
                      <p className="view-project-materials-list-item-text text-1a view-project-color-brown">
                        Prismacolor Premier Non-Photo Blue Pencils
                      </p>
                    </li>
                    <li className="text-2a test-common-user-list-item view-project-material-list-item">
                      <img
                        className="test-common-user-list-image"
                        src={listIcon}
                        alt="list item"
                      />
                      <p className="view-project-materials-list-item-text text-1a view-project-color-brown">
                        Strathmore Sketch Pad
                      </p>
                    </li>
                    <li className="text-2a test-common-user-list-item view-project-material-list-item">
                      <img
                        className="test-common-user-list-image"
                        src={listIcon}
                        alt="list item"
                      />
                      <p className="view-project-materials-list-item-text text-1a view-project-color-brown">
                        Kneaded Eraser
                      </p>
                    </li>
                    <li className="text-2a test-common-user-list-item view-project-material-list-item">
                      <img
                        className="test-common-user-list-image"
                        src={listIcon}
                        alt="list item"
                      />
                      <p className="view-project-materials-list-item-text text-1a view-project-color-brown">
                        Ohuhu Dual Tip Markers
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="d-flex justify-content-between mt-3">
          <h4 className="section-heading mb-3">Recommended Courses</h4>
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
          {trainingData2.map((data) => {
            return (
              <TrainingsCard
                title={data.title}
                image={data.image}
                buttonText="Start Test"
                coin
                duration
              />
            );
          })}
        </div> */}
      </div>
    </div>
  );
}
