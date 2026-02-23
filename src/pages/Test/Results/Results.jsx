import leftArrow from "../../../assets/images/survey/left-arrow-blue.png";
import avatar from "../../../assets/images/avatar1.jpg";
import upload from "../../../assets/images/person.svg"
import buildingImage from "../../../assets/images/survey/building@3x.png";
import settingsImage from "../../../assets/images/survey/settings-1-copy@3x.png";
import dateImage from "../../../assets/images/survey/shape-copy-14@3x.png";
import trophyCup from "../../../assets/images/survey/trophy-cup-silhouette@3x.png";
import passingScore from "../../../assets/images/survey/report@3x.png";
import percentage from "../../../assets/images/survey/sale@3x.png";
import calendar from "../../../assets/images/survey/shape-copy-14@3x.png";
import starImage from "../../../assets/images/survey/star-image.png";
import whiteStar from "../../../assets/images/survey/star@3x.png";
import ReactApexChart from "react-apexcharts";
import TrainingsCard from "../../../components/TrainingsCard/TrainingsCard";
import BooksCard from "../../../components/BooksCard/BooksCard";
import training1 from "../../../assets/images/photoshop.jpg";
import training2 from "../../../assets/images/Photoshop-1.webp";
import training3 from "../../../assets/images/photoshop-3.jpg";
import training4 from "../../../assets/images/Photoshop-4.jpg";
import book1 from "../../../assets/images/book1.jpg";
import book2 from "../../../assets/images/book2.jpg";
import book3 from "../../../assets/images/book3.png";
import book4 from "../../../assets/images/book4.jpg";
import book5 from "../../../assets/images/book5.jpg";
import nextArrow from "../../../assets/images/survey/next-arrow.png";
import prevArrow from "../../../assets/images/survey/previous-arrow.png";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { Loader } from "../../../components";
import { useEffect, useRef, useState } from "react";
import moment from "moment";
import { useDispatch } from "react-redux";
import { getCandidateProfileAPI } from "../../../services/slices/authSlice";
import {
  cleanStates,
  getTestResults,
} from "../../../services/slices/testSlice";
import "./Results.css";
import { getRecommendationTrainingApi } from "../../../services/slices/trainingSlice";
import { getProctoringAPI } from "../../../services/slices/proctoringSlice";
import axios from "axios";
import { PROCTOR_CLIENT_ID } from "../../../utils/utils";

export default function Results(props) {
  const { testResult, loading } = useSelector((state) => state.test);
  const { cepTestResult } = useSelector((state) => state.cep);
  const { getProctoringData } = useSelector((state) => state.proctoring);
  const { profile } = useSelector((state) => state.test);
  const { id } = useParams();
  const [loader, setLoader] = useState(true);
  const [candidateLoader, setCandidateLoader] = useState(true);
  const [barData, setBarData] = useState(null);
  const [resultsLoader, setResultsLoader] = useState(false);
  const dispatch = useDispatch();

  const [sortedObj, setSortedObj] = useState(null);
  const [correct, setCorrect] = useState(null);
  const [incorrect, setInCorrect] = useState(null);
  const [partially_correct, setPartiallyCorrect] = useState(null);
  const [evidenceData, setEvidenceData] = useState(null);
  const labelMapping = {
    "tab_focus_lost": "Tab Switched",
    "no_face_detected": "No Face Detected",
    "multiple_faces_detected": "Multiple Faces",
  };
  useEffect(() => {
    if (testResult?.stats) {
      let obj = props.cep ? cepTestResult?.stats : testResult?.stats;
      let correct = props.cep ? cepTestResult?.correct : testResult.correct;
      let incorrect = props.cep ? cepTestResult?.incorrect : testResult.incorrect;
      let partial_correct = props.cep ? cepTestResult?.partially_correct : testResult?.partially_correct;

      // Create an array of keys from the obj
      let keys = Object.keys(obj);

      // Create an array of objects containing the key and the counts
      let skillCounts = keys.map((key, index) => {
        return {
          key: key,
          correct: obj[key].correct.length,
          incorrect: obj[key].incorrect.length,
          partial_correct: obj[key].partial_correct.length
        };
      });

      // Sort the skillCounts array based on the criteria
      skillCounts.sort((a, b) => {
        // First criteria: correct answers (more is better)
        if (b.correct !== a.correct) {
          return b.correct - a.correct;
        }
        // Second criteria: total answers (more is better)
        let totalA = a.correct + a.incorrect + a.partial_correct;
        let totalB = b.correct + b.incorrect + b.partial_correct;
        if (totalB !== totalA) {
          return totalB - totalA;
        }
        // If all else is equal, maintain the original order (by index)
        return keys.indexOf(a.key) - keys.indexOf(b.key);
      });

      let a = {};
      // Create the new sorted object
      skillCounts.forEach(skill => {
        a[skill.key] = obj[skill.key];
      });
      setSortedObj(a);

      // Print the sorted object

      // Output the updated counts
      correct = skillCounts.map(skill => skill.correct);
      incorrect = skillCounts.map(skill => skill.incorrect);
      partial_correct = skillCounts.map(skill => skill.partial_correct);

      setCorrect(correct);
      setInCorrect(incorrect);
      setPartiallyCorrect(partial_correct);
    }

  }, [testResult])

  useEffect(() => {
    if (id) {
      dispatch(cleanStates())
        .then(() => {
          dispatch(
            getTestResults({
              id: id,
            })
          );
          dispatch(getProctoringAPI({ test_session_id: id })).then((res) => {
            if (res?.status === 200) {
              const resultArray = Object.keys(res?.data?.violation_counts).map((key) => ({
                key,
                value: res?.data?.violation_counts[key],
                display: labelMapping[key] || key,
              }));
              setEvidenceData(resultArray);
            }
          })
        })
        .then(() => {
          setCandidateLoader(false);
          setResultsLoader(true);
        });
    }
  }, [id]);

  useEffect(() => {
    if (partially_correct?.length > 0 || correct?.length > 0 || incorrect?.length > 0) {
      setLoader(false);
      setBarData({
        series: [
          {
            name: "Correct",
            data: correct,
          },
          {
            name: "Incorrect",
            data: incorrect,
          },
          {
            name: "Partially Correct",
            data: partially_correct,
          },
        ],
        options: {
          chart: {
            type: "bar",
            // height: 350,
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
              barHeight: "50%",
            },
          },
          // xaxis: {
          //   categories: ["IS-IS","Test"]
          // },
          xaxis: {
            categories: Object.keys(sortedObj),
          },
          fill: {
            opacity: 1,
          },
          colors: ["#47d59f", "#e23531", "#fdd365"],
          legend: {
            position: "top",
            horizontalAlign: "left",
          },
        },
      });
    }
  }, [partially_correct, correct, incorrect]);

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

  const navigate = useNavigate();
  return (
    <>
      <div className="results-container">
        {(loader && !resultsLoader) && <Loader />}
        {(candidateLoader) && <Loader />}
        {!props?.job && <div className="create-surveys-layout-container">
          <div className="create-survey-layout-header-container view-your-response-layout-header-container">
            <div
              id='back_arrow'
              className="results-back-image-container"
              onClick={() => navigate("/attempted_test")}
            >
              <img
                className="results-back-image"
                src={leftArrow}
                alt="back"
              />
            </div>
            <div className="breadcrumb-open-sans" id='attempted_test'>
              Home / Test / Attempted Tests /{" "}
              <span className="results-colored-text">{testResult?.name}</span>
            </div>
          </div>
        </div>}
        <div className="results-main-wrapper">
          <div className="results-wrapper">
            <div className="results-wrapper-left-container">
              <h1 className="header-1" id='candidate_details'>Candidate Details</h1>
              <div className="take-survey-upper-container results-candidate-details-container">
                <div>
                  <div className="sidebar-header-container">
                    <div className="take-survey-user-details-container">
                      <img
                        id='profile_photo'
                        className="take-survey-user-image"
                        src={profile?.profile_photo || upload}
                        alt="avatar"
                      />
                      <h1 id='user_name' className="header-4 take-survey-user-details-username">
                        {profile?.first_name} {profile?.last_name}
                      </h1>
                      <p id='designation' className="text-3 take-survey-user-details-designation">
                        {profile?.designation}
                      </p>
                    </div>
                    <div className="take-survey-layout-divider"></div>
                  </div>
                </div>
                <div className="take-survey-layout-user-additional-details-container results-candidate-details-lower-wrapper">
                  <div className="take-survey-layout-user-company-details">
                    <div className="take-survey-layout-image-container">
                      <img
                        className="take-survey-company-image"
                        src={buildingImage}
                        alt=""
                      />
                    </div>
                    <div className="take-survey-company-wrapper">
                      <p id='company' className="text-very-tiny-bold take-survey-company-text">
                        Company
                      </p>
                      <p id='company_name' className="header-6 take-survey-company-name">
                        {profile?.company}
                      </p>
                    </div>
                  </div>
                  <div className="take-survey-layout-user-company-details">
                    <div className="take-survey-layout-image-container">
                      <img
                        id='date'
                        className="take-survey-company-image"
                        src={dateImage}
                        alt=""
                      />
                    </div>
                    <div className="take-survey-company-wrapper">
                      <p id='exp' className="text-very-tiny-bold take-survey-company-text">
                        Work Experience
                      </p>
                      <p id='total_exp' className="header-6 take-survey-company-name">
                        {profile?.exp
                          ? profile?.exp
                          : 0} years
                      </p>
                    </div>
                  </div>
                  <div className="take-survey-layout-user-company-details">
                    <div className="take-survey-layout-image-container">
                      <img
                        id='setting'
                        className="take-survey-company-image"
                        src={settingsImage}
                        alt="settings"
                      />
                    </div>
                    <div className="take-survey-company-wrapper">
                      <p
                        id='skills' className="text-very-tiny-bold take-survey-company-text test-result-company-text">
                        Skills
                      </p>
                      <div className="take-survey-skills-container">
                        {profile?.skills?.map((skill, index) => {
                          return (
                            <div
                              id={`skill_${index}`}
                              className="take-survey-skill-wrapper text-3"
                              key={index}
                            >
                              {skill.name}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="results-wrapper-right-container">
              <h1 className="header-1" id='test_details'>Test Detail</h1>
              <div className="take-survey-upper-container results-test-details-container">
                <div className="results-candidate-details-item">
                  <div className="results-candidate-details-image-wrapper">
                    <div className="results-candidate-details-image-container">
                      <img
                        className="results-candidate-details-image"
                        src={trophyCup}
                        alt="trophy"
                      />
                    </div>
                    <h1 className="text-1a results-candidate-text" id='test_result'>
                      Test Result
                    </h1>
                  </div>
                  <h1 className="text-bold results-candidate-text" id='test_result_vale'>
                    {(evidenceData === null || evidenceData?.length === 0) ? (props.cep ? cepTestResult?.result : testResult?.result) : "Fail"}
                  </h1>
                </div>
                {evidenceData?.length > 0 && <>
                  {evidenceData?.map((item) => <>
                    <div className="results-candidate-details-divider"></div>
                    <div className="results-candidate-details-item">
                      <div className="results-candidate-details-image-wrapper">
                        <div className="results-candidate-details-image-container4 results-candidate-details-image-container">
                          <img
                            className="results-candidate-details-image"
                            src={passingScore}
                            alt="star"
                          />
                        </div>
                        <h1 className="text-1a results-candidate-text" id='rank'>{item?.display}</h1>
                      </div>
                      <h1 className="text-bold results-candidate-text" id='rank_value'>
                        {item?.value}
                      </h1>
                    </div>
                  </>)}
                </>}
                <div className="results-candidate-details-divider"></div>
                <div className="results-candidate-details-item">
                  <div className="results-candidate-details-image-wrapper">
                    <div className="results-candidate-details-image-container1 results-candidate-details-image-container">
                      <img
                        className="results-candidate-details-image"
                        src={passingScore}
                        alt="passing"
                      />
                    </div>
                    <h1 className="text-1a results-candidate-text" id='passing_score'>
                      Passing Score
                    </h1>
                  </div>
                  <h1 className="text-bold results-candidate-text" id='passing_score_value'>
                    {props.cep
                      ? cepTestResult?.passingMarks
                      : testResult?.passingMarks}
                  </h1>
                </div>
                <div className="results-candidate-details-divider"></div>
                <div className="results-candidate-details-item">
                  <div className="results-candidate-details-image-wrapper">
                    <div className="results-candidate-details-image-container2 results-candidate-details-image-container">
                      <img
                        className="results-candidate-details-image"
                        src={percentage}
                        alt="percentage"
                      />
                    </div>
                    <h1 className="text-1a results-candidate-text" id='your_score'>
                      Your Score
                    </h1>
                  </div>
                  <h1 className="text-bold results-candidate-text" id='your_score_value'>
                    {props.cep
                      ? (cepTestResult?.marksObtained !== null ? cepTestResult?.marksObtained : "")
                      : (testResult?.marksObtained !== null ? testResult?.marksObtained : "")}
                  </h1>
                </div>
                <div className="results-candidate-details-divider"></div>
                <div className="results-candidate-details-item">
                  <div className="results-candidate-details-image-wrapper">
                    <div className="results-candidate-details-image-container3 results-candidate-details-image-container">
                      <img
                        className="results-candidate-details-image"
                        src={calendar}
                        alt="calendar"
                      />
                    </div>
                    <h1 className="text-1a results-candidate-text" id='date_time'>
                      Date and Time
                    </h1>
                  </div>
                  {/* {console.log("---ss---", testResult?.completedOn)}
                  {console.log("---ss-cep--", cepTestResult)
                  } */}
                  <h1 className="text-bold results-candidate-text" id='date_time_value'>
                    {/* {props.cep
                      ? (cepTestResult?.completedOn || "")
                      : (testResult?.completedOn || "")} */}
                    {(cepTestResult?.completedOn || testResult?.completedOn) ? (moment
                      .utc(
                        props.cep
                          ? cepTestResult?.completedOn
                          : testResult?.completedOn
                      )
                      .local()
                      .format("DD MMM YYYY hh:mm a") === 'Invalid date' ? "" : moment
                        .utc(
                          props.cep
                            ? cepTestResult?.completedOn
                            : testResult?.completedOn
                        )
                        .local()
                        .format("DD MMM YYYY hh:mm a")) : ""}
                  </h1>
                </div>
                {/* <div className="results-candidate-details-divider"></div>
                <div className="results-candidate-details-item">
                  <div className="results-candidate-details-image-wrapper">
                    <div className="results-candidate-details-image-container4 results-candidate-details-image-container">
                      <img
                        className="results-candidate-details-image"
                        src={whiteStar}
                        alt="star"
                      />
                    </div>
                    <h1 className="text-1a results-candidate-text" id='rank'>Rank</h1>
                  </div>
                  <h1 className="text-bold results-candidate-text" id='rank_value'>
                    {(cepTestResult?.rank || testResult?.rank) && <>
                      {props.cep
                        ? cepTestResult?.rank?.achieved
                        : testResult?.rank?.achieved}
                      /
                      {props.cep
                        ? cepTestResult?.rank?.from
                        : testResult?.rank?.from}
                    </>}
                  </h1>
                </div>
                <div className="results-candidate-details-divider"></div>
                <div className="results-candidate-details-item">
                  <div className="results-candidate-details-image-wrapper">
                    <div className="results-candidate-details-image-container5 results-candidate-details-image-container">
                      <img
                        className="results-candidate-details-image"
                        src={percentage}
                        alt="percent"
                      />
                    </div>
                    <h1 className="text-1a results-candidate-text" id='Percentile'>
                      Percentile
                    </h1>
                  </div>
                  <h1 className="text-bold results-candidate-text" id='Percentile_value'>
                    {(cepTestResult?.percentile || testResult?.percentile) && (props.cep
                      ? cepTestResult?.percentile
                      : testResult?.percentile) + "%"
                    }
                  </h1>
                </div> */}
                <div className="results-candidate-details-divider"></div>
                <div className="results-candidate-details-item">
                  <div className="results-candidate-details-image-wrapper">
                    <div className="results-candidate-details-image-container6 results-candidate-details-image-container">
                      <img
                        className="results-candidate-details-image"
                        src={passingScore}
                        alt="passing"
                      />
                    </div>
                    <h1 id='review_rating' className="text-1a results-candidate-text">
                      Review and Rating
                    </h1>
                  </div>
                  <div className="star-image-container">
                    <h1 className="text-bold results-candidate-text" id='review_rating_value'>
                      {props.cep
                        ? cepTestResult?.review?.review
                        : testResult?.review?.review}
                      ,{" "}
                      {props.cep
                        ? cepTestResult?.review?.rating
                        : testResult?.review?.rating}
                    </h1>
                    <img
                      className="results-candidate-star-image"
                      src={starImage}
                      alt="star"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <h1 className="header-1 results-sub-header" id='skill_wise_evalution'>
            Skill Wise Evaluation
          </h1>
          <div className="results-skill-evaluation-container">
            {!loader && (
              <ReactApexChart
                id='chart'
                options={barData?.options}
                series={barData?.series}
                type="bar"
                height={
                  props?.cep
                    ? Object.keys(sortedObj)?.length === 1
                      ? 200
                      : Object.keys(sortedObj)?.length * 100
                    : Object.keys(sortedObj)?.length === 1
                      ? 200
                      : Object.keys(sortedObj)?.length * 100
                }
              />
            )}
          </div>

          <div className="d-flex justify-content-between mt-3">
            <h4 className="section-heading mb-3">Recommended Trainings</h4>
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

          {/* <h1 className="header-1 results-sub-header" id='recommended_tests'>Recommended Tests</h1>
          <div className="recommended-test-container">
            {trainingData2.map((data, index) => {
              return (
                <TrainingsCard
                  key={index}
                  title={data?.title}
                  image={data?.image}
                  buttonText="Start Course"
                  coin
                  duration
                />
              );
            })}
          </div>

          <h1 className="header-1 results-sub-header" id='recommended_books'>Recommended Books</h1>
          <div className="recommended-test-container">
            {booksData.map((data, index) => {
              return <BooksCard key={index} image={data.image} />;
            })}
          </div> */}
        </div>
      </div>
      {/* {loader && !resultsLoader && candidateLoader ? (
        <Loader />
      ) : (
      )} */}
    </>
  );
}
