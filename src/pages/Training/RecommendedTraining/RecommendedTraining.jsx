import TrainingsCard from "../../../components/TrainingsCard/TrainingsCard";
import training1 from "../../../assets/images/photoshop.jpg";
import nextArrow from "../../../assets/images/survey/next-arrow.png";
import prevArrow from "../../../assets/images/survey/previous-arrow.png";
import "./RecommendedTraining.css";
import PerformanceRatings from "../../../components/PerformanceRatings/PerformanceRatings";
import { useNavigate } from "react-router-dom";
import { Col, Row } from "react-bootstrap";
import leftArrow from "../../../assets/images/survey/left-arrow-blue.png";
import { dummy_cep } from "../../CEP/Overview/dummy";
import { useSelector } from "react-redux";
import { Loader } from "../../../components";
import { useDispatch } from "react-redux";
import { useRef, useState } from "react";
import { getTokenForTaskApi } from "../../../services/slices/tokenSlice";
import { CoinCounter, Dollar } from "../../../assets";
import { useEffect } from "react";
import NoData from "../../../components/NoData/NoData";
import { getCEPOverview } from "../../../services/slices/cepSlice";
import NoSurveys from "../../../components/NoSurveys/NoSurveys";
import { getRecommendationTrainingApi } from "../../../services/slices/trainingSlice";

export default function RecommendedTrainings({ cepTrainings }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cep_overview } = useSelector((state) => state.cep);
  const [token, setToken] = useState(0);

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
    if (cepTrainings) {
      dispatch(getCEPOverview());
    } else {
      dispatch(getRecommendationTrainingApi({ activity: 'trainings' }));
    }
  }, []);

  let data = [
    {
      name: "Avg. Rating",
      value: 4,
    },
    {
      name: "Highest Rating",
      value: 3.2,
    },
    {
      name: "Lowest Rating",
      value: 3.6,
    },
  ];

  let data1 = {
    totalTest: 10,
  };

  let data2 = [1, 2, 3, 4, 5];

  useEffect(() => {
    dispatch(getTokenForTaskApi({ task: "training_feedback" })).then((res) =>
      setToken(res?.data?.response?.token_credits || 0)
    );
  }, []);

  const goToTraining = (id, trainingId, status) => {
    if (status === 'done') {
      navigate(`/completed_trainings`);
    } else if (status === 'pending') {
      id ? navigate(`/trainings_in_progress/resume?id=${id}`) : navigate(`/training_overview/start?id=${trainingId}`);
    } else if (status === 'ongoing') {
      navigate(`/trainings_in_progress/resume?id=${id}`);
    } else {
      navigate(`/training_overview/trainings`);
    }
  }

  return (
    <>
      {/* {!cep_overview && <Loader />} */}
      {cepTrainings && (
        <div className="create-survey-layout-header-container view-your-response-layout-header-container">
          <div
            className="results-back-image-container"
          // onClick={() => navigate("/requested_surveys")}
          >
            <img className="results-back-image" src={leftArrow} alt="back" />
          </div>
          <div className="breadcrumb-open-sans">
            Home / Career Enhancement Plan /{" "}
            <span className="results-colored-text">Trainings</span>
          </div>
        </div>
      )}
      <div className="recommended-trainings-container">
        <h1 className="header-1 training-list-sub-header">
          {!cepTrainings ? "Recommended Trainings" : "Trainings"}
        </h1>
        <div className="training-list-lower-container">
          {cep_overview && cepTrainings && (
            <div className="recommended-trainings-trainings-card-container">
              {/* <Row className="match-height"> */}
              {cep_overview.cep_plan[0].cep_resources.trainings.resources.map(
                (data, index) => {
                  console.log(data);
                  return (
                    // <Col sm="12" md="12" lg="8" xl="4" className="mt-2" key={index}>
                    <TrainingsCard
                      key={index}
                      title={data.resource_details.name}
                      image={data.resource_details.thumbnail}
                      level={data?.level}
                      buttonText="View Training"
                      duration={`${data.resource_details.duration < 1
                        ? Math.round(data.resource_details.duration * 60) +
                        " Minutes"
                        : Math.round(data.resource_details.duration) +
                        ` ${Math.round(data.resource_details.duration) > 1
                          ? " Hours"
                          : " Hour"
                        }`
                        }`}
                      onClick={() => {
                        if (!cepTrainings) {
                          navigate("/recommended_trainings/training");
                        } else {
                          goToTraining(data?.resource_activity?.id, data?.resource_details?.id, data?.status)
                        }
                      }}
                    />
                    // </Col>
                  );
                }
              )}
              {/* </Row> */}
            </div>
          )}

          {cep_overview?.cep_plan?.[0].cep_resources?.trainings?.resources
            ?.length === 0 && (
              <NoData message={"You do not have any Recommended Training"} />
            )}
          {!cepTrainings && (
            <>
              <div className="d-flex justify-content-between w-100">
                <h4 className="section-heading mb-3"></h4>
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
              {!trainingData && <div className="recommended-projects-no-data-container">
                <NoSurveys text={`No Recommended Trainings`} />
              </div>}
            </>
          )}
          {cepTrainings && (
            <div>
              {/* {!cepTrainings && (
              <PerformanceRatings
                header="Trainings"
                subHeader="Total Trainings"
                subHeaderValue={data1.totalTest}
                data={data}
                last5={data2}
              />
            )} */}
              <div style={{ width: "326px" }}>
                <div className="card mt-2">
                  <div className="upcoming d-flex">
                    <div className="p-3">
                      <span>Get more then </span>
                      <span className="feedback-count">4.0</span> Rating in
                      Training & earn{" "}
                      <img
                        className="my-auto"
                        src={Dollar}
                        height={15}
                        alt=""
                      />{" "}
                      <span className="coin-count">{token}</span>
                    </div>
                    <img
                      className="mt-2"
                      src={CoinCounter}
                      height={90}
                      alt=""
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
