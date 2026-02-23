import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Col, Row } from "reactstrap";
import { CoinCounter, Dollar } from "../../../assets";
import training2 from "../../../assets/images/Photoshop-1.webp";
import training3 from "../../../assets/images/photoshop-3.jpg";
import training1 from "../../../assets/images/photoshop.jpg";
import nextArrow from "../../../assets/images/survey/next-arrow.png";
import prevArrow from "../../../assets/images/survey/previous-arrow.png";
import { ButtonComponent, Loader } from "../../../components";
import {
  ButtonPrimary,
  ButtonPrimaryOutlined,
} from "../../../components/Buttons/Buttons";
import NoData from "../../../components/NoData/NoData";
import TrainingListItem from "../../../components/TrainingListItem/TrainingListItem";
import TrainingsCard from "../../../components/TrainingsCard/TrainingsCard";
import { getTokenForTaskApi } from "../../../services/slices/tokenSlice";
import { getRecommendationTrainingApi, getTrainingOperationApi } from "../../../services/slices/trainingSlice";
import CertificateModal from "../CompletedTrainings/CertificateModal";
import "./Overview.css";

export default function Overview() {

  const { getTrainingOperationData, loading } = useSelector((state) => state.training);

  useEffect(() => {
    dispatch(getTrainingOperationApi());
    dispatch(getRecommendationTrainingApi({ activity: 'trainings' }));

  }, [])

  const { getRecommendationTrainingData } = useSelector((state) => state.training);
  const [trainingRECData, setTrainingRECData] = useState([]);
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
      setTrainingRECData(training);
    }
  }, [getRecommendationTrainingData])

  let recommended = [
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
  ];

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

  let data2 = {
    last5: [{ rate: 1 }, { rate: 2 }, { rate: 3 }, { rate: 4 }, { rate: 5 }],
  };

  const [trainingData, setTrainingData] = useState(getTrainingOperationData);
  const [selected, setSelected] = useState("all");
  const navigate = useNavigate();

  const filterSurvey = (filter) => {
    if (filter === "all") {
      let tmp = [...getTrainingOperationData];
      let tmp_response = tmp.filter(
        (training) => training.status !== "pending_cep_approval"
      );
      setTrainingData([...tmp_response]);
      setSelected("all");
    }
    if (filter === "pending") {
      let tmp = [...getTrainingOperationData];
      let tmp_response = tmp.filter(
        (training) => training.status === "ongoing" || training.status === "pending"
      );
      setTrainingData([...tmp_response]);
      setSelected("pending");
    }
    if (filter === "completed") {
      let tmp = [...getTrainingOperationData];
      let tmp_response = tmp.filter(
        (training) => training.status === "done"
      );
      setTrainingData([...tmp_response]);
      setSelected("completed");
    }
  };

  const getAll = () => {
    return getTrainingOperationData?.filter((training) => training.status !== "pending_cep_approval")
      .length;
  };
  const getPending = () => {
    return getTrainingOperationData?.filter((training) => training.status === "ongoing" || training.status === "pending")
      .length;
  };
  const getCompleted = () => {
    return getTrainingOperationData?.filter((training) => training.status === "done")
      .length;
  };

  const dispatch = useDispatch();

  const [token, setToken] = useState(0);

  useEffect(() => {
    dispatch(getTokenForTaskApi({ "task": "training_feedback" })).then((res) => setToken(res?.data?.response?.token_credits || 0))
  }, [])

  useEffect(() => {
    if (getTrainingOperationData?.length > 0) {
      filterSurvey("all");
    }
  }, [])

  const resumeTraining = (item) => {
    navigate(`/trainings_in_progress/resume?id=${item?.id}`)
  }

  const [modal, setModal] = useState(false);
  const [name, setName] = useState('');
  const [trainingName, setTrainingName] = useState('');
  const viewCertificate = (item) => {
    setTrainingName(item?.training_name || "AI ML")
    setModal(true);
  }
  const { candidateProfileData } = useSelector((state) => state.auth);
  useEffect(() => {
    if (candidateProfileData) {
      setName(candidateProfileData?.first_name + " " + candidateProfileData?.last_name)
    }
  }, [candidateProfileData])

  return (
    <div className="overview-container">
      {loading && <Loader />}
      {modal && <CertificateModal modal={modal} setModal={setModal} name={name} trainingName={trainingName} />}
      {/* <QuestionLayout /> */}
      <div className="overview-upper-container">
        <div className="overview-upper-sub-container my-auto">
          <h1 className="header-1 my-auto">Overview</h1>
          <div className="requested-survey-filter-button-container">
            <div className="requested-survey-filter-button-wrapper-1">
              {selected === "all" ? (
                <ButtonPrimary
                  rounded
                  backgroundColor="blue-blue"
                  title={`all (${getAll()})`}
                  onClick={() => filterSurvey("all")}
                />
              ) : (
                <ButtonPrimaryOutlined
                  rounded
                  backgroundColor="blue-blue"
                  title={`all (${getAll()})`}
                  onClick={() => filterSurvey("all")}
                />
              )}
            </div>
            <div className="requested-survey-filter-button-wrapper-2">
              {selected === "pending" ? (
                <ButtonPrimary
                  rounded
                  backgroundColor="blue-blue"
                  title={`pending (${getPending()})`}
                  onClick={() => filterSurvey("pending")}
                />
              ) : (
                <ButtonPrimaryOutlined
                  rounded
                  backgroundColor="blue-blue"
                  title={`pending (${getPending()})`}
                  onClick={() => filterSurvey("pending")}
                />
              )}
            </div>
            <div className="requested-survey-filter-button-wrapper-3">
              {selected === "completed" ? (
                <ButtonPrimary
                  rounded
                  backgroundColor="blue-blue"
                  title={`completed (${getCompleted()})`}
                  onClick={() => filterSurvey("completed")}
                />
              ) : (
                <ButtonPrimaryOutlined
                  rounded
                  backgroundColor="blue-blue"
                  title={`completed (${getCompleted()})`}
                  onClick={() => filterSurvey("completed")}
                />
              )}
            </div>
          </div>
        </div>
        <ButtonComponent
          backgroundColor="blue-blue"
          type="button"
          name="SEARCH TRAININGS"
          size="md"
          onClick={() => navigate("/training_overview/choose_training")}
        />
      </div>

      <div className="trainings-overview-middle-container">
        <Row>
          <Col md='8' sm="12">
            <div className="trainings-overview-list-container">
              {trainingData.map((item, index) => {
                return (
                  <TrainingListItem
                    duration={item?.completed_hours}
                    coins={item?.token || 0}
                    title={item?.training_name}
                    image={item?.thumbnail || training1}
                    buttonText={(item?.status === "ongoing" || item?.status === "pending") ? "Resume Training" : "View Certificate"}
                    key={index}
                    onClick={(item?.status === "ongoing" || item?.status === "pending") ? () => resumeTraining(item) : () => viewCertificate(item)}
                  />
                );
              })}
              {trainingData?.length === 0 && (
                selected === "all" ? <><NoData message={"You do not have any Training"} /></> : selected === "pending" ? <><NoData message={"You do not have any Pending Training"} /></> : <><NoData message={"You do not have any Completed Training"} /></>
              )}
            </div>
          </Col>
          <Col md='4' sm="12">
            <div>
              <div style={{ width: "326px" }}>
                <div className="card mt-2">
                  <div className="upcoming d-flex">
                    <div className="p-3">
                      <span>Give </span><span className="feedback-count">Feedback</span> on completed training & earn <img className="my-auto" src={Dollar} height={15} alt="" /> <span className="coin-count">{token}</span>
                    </div>
                    <img className="mt-2" src={CoinCounter} height={90} alt="" />
                  </div>
                </div>

              </div>

            </div>
          </Col>
        </Row>

      </div>

      <div className="trainings-overview-sub-container">

        <div className="dashboard-test-slider-header-container">
          <h1 className="header-2 training-list-sub-header">
            Recommended Trainings
          </h1>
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
            {(trainingRECData || [])?.map((data, index) => {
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
      </div>
      {/* <PerformanceRatings
            header="Trainings"
            subHeader="Total Trainings"
            subHeaderValue={data1.totalTest}
            data={data}
          // last5={data2}
          /> */}
    </div>
  );
}
