import {
  ButtonPrimary,
  ButtonPrimaryOutlined,
} from "../../components/Buttons/Buttons";
import RecommendedJobsCard from "./RecommendedJobs/RecommendedJobsCard";
import screenImage from "../../assets/images/survey/group-21-copy3x.png";
import boardImage from "../../assets/images/survey/group-21@3x.png";
import { useEffect, useState } from "react";
// import { Carousel } from "rsuite";
// import 'rsuite/dist/rsuite.min.css';
// import ExampleCarouselImage from 'components/ExampleCarouselImage';
import Carousel from "react-bootstrap/Carousel";
import carouselOne from "../../assets/images/survey/undraw-teacher-35-j-2-1@3x.png";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { getSavedJobs } from "../../services/slices/jobSlice";
import { Loader } from "../../components";
import NoSurveys from "../../components/NoSurveys/NoSurveys";

export default function SavedJobs() {
  const [index, setIndex] = useState(0);
  // const { savedJobs, loading } = useSelector((state) => state.job);
  const { savedJobs, loading } = useSelector((state) => state.job);
  const dispatch = useDispatch();

  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
  };

  useEffect(() => {
    dispatch(getSavedJobs());
  }, []);

  return (
    <>
      {savedJobs?.length !== 0 ? (
        <div className="saved-jobs-container">
          {loading ? (
            <Loader />
          ) : (
            <div className="saved-jobs-left-container">
              <h1 className="header-1">Saved Jobs({savedJobs.length})</h1>
              {savedJobs.map((job, index) => {
                return (
                  <RecommendedJobsCard
                    key={index}
                    saved
                    id={job.job_id}
                    name={job.job_title}
                    company={job.company_name}
                    posted={job.create_date}
                    experience={
                      job.min_relevant_experience +
                      " - " +
                      job.max_relevant_experience
                    }
                    salary={job.min_salary + " - " + job.max_salary}
                    location={JSON.parse(job.location)}
                    match={job.job_matching_percentage}
                  />
                );
              })}
            </div>
          )}
          <div className="saved-jobs-right-container">
            <div className="saved-jobs-congrats-container">
              <h1 className="title-5">
                Congrats you have created your video resume. Share in your
                connections.
              </h1>
              <div className="saved-jobs-congrats-image-button-container">
                <div className="saved-jobs-congrats-button-container">
                  <button className="saved-jobs-share-button">SHARE</button>
                  <button className="saved-jobs-edit-button">EDIT</button>
                </div>
                <img
                  src={screenImage}
                  alt="congrats"
                  className="saved-jobs-congrats-image"
                />
              </div>
            </div>
            <div className="saved-jobs-congrats-container saved-jobs-reach-container">
              <h1 className="title-5">
                You can anytime schedule a session with your coach
              </h1>
              <div className="saved-jobs-congrats-image-button-container saved-jobs-reach-image-button-container">
                <div className="saved-jobs-congrats-button-container saved-jobs-reach-button-container">
                  <button className="saved-jobs-share-button saved-jobs-reach-button">
                    REACH YOUR COACH
                  </button>
                </div>
                <img
                  src={boardImage}
                  alt="congrats"
                  className="saved-jobs-congrats-image saved-jobs-reach-image"
                />
              </div>
            </div>
            <div className="saved-jobs-slider-container">
              <Carousel activeIndex={index} onSelect={handleSelect}>
                <Carousel.Item>
                  <div className="saved-jobs-congrats-container saved-jobs-reach-container saved-jobs-slider-container-1">
                    <h1 className="title-5">
                      Upgrade your skill with Mentoring Session
                    </h1>
                    <h1 className="text-tiny-normal-11 saved-jobs-slider-small-text-container-1">
                      Mentor help you achieve your Career Goal
                    </h1>
                    <div className="saved-jobs-congrats-image-button-container saved-jobs-reach-image-button-container">
                      <div className="saved-jobs-congrats-button-container saved-jobs-reach-button-container">
                        <button className="saved-jobs-share-button saved-jobs-reach-button">
                          START
                        </button>
                      </div>
                      <img
                        src={carouselOne}
                        alt="congrats"
                        className="saved-jobs-congrats-image saved-jobs-reach-image saved-jobs-carousel-1-image"
                      />
                    </div>
                  </div>
                </Carousel.Item>
                <Carousel.Item>
                  <div className="saved-jobs-congrats-container saved-jobs-reach-container saved-jobs-slider-container-1">
                    <h1 className="title-5">
                      Upgrade your skill with Mentoring Session
                    </h1>
                    <h1 className="text-tiny-normal-11 saved-jobs-slider-small-text-container-1">
                      Mentor help you achieve your Career Goal
                    </h1>
                    <div className="saved-jobs-congrats-image-button-container saved-jobs-reach-image-button-container">
                      <div className="saved-jobs-congrats-button-container saved-jobs-reach-button-container">
                        <button className="saved-jobs-share-button saved-jobs-reach-button">
                          START
                        </button>
                      </div>
                      <img
                        src={carouselOne}
                        alt="congrats"
                        className="saved-jobs-congrats-image saved-jobs-reach-image saved-jobs-carousel-1-image"
                      />
                    </div>
                  </div>
                </Carousel.Item>
                <Carousel.Item>
                  <div className="saved-jobs-congrats-container saved-jobs-reach-container saved-jobs-slider-container-1">
                    <h1 className="title-5">
                      Upgrade your skill with Mentoring Session
                    </h1>
                    <h1 className="text-tiny-normal-11 saved-jobs-slider-small-text-container-1">
                      Mentor help you achieve your Career Goal
                    </h1>
                    <div className="saved-jobs-congrats-image-button-container saved-jobs-reach-image-button-container">
                      <div className="saved-jobs-congrats-button-container saved-jobs-reach-button-container">
                        <button className="saved-jobs-share-button saved-jobs-reach-button">
                          START
                        </button>
                      </div>
                      <img
                        src={carouselOne}
                        alt="congrats"
                        className="saved-jobs-congrats-image saved-jobs-reach-image saved-jobs-carousel-1-image"
                      />
                    </div>
                  </div>
                </Carousel.Item>
              </Carousel>
            </div>
          </div>
        </div>
      ) : (
        <div className="recommended-projects-no-data-container">
          <NoSurveys text={`No Saved jobs`} />
        </div>
      )}
    </>
  );
}
