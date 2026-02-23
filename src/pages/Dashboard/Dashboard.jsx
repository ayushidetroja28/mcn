import { useEffect, useRef, useState } from "react";
import Card from "react-bootstrap/Card";
import Carousel from "react-bootstrap/Carousel";
import { BsArrowUp } from "react-icons/bs";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Progress } from "rsuite";
import {
  BADGE1,
  BADGE2,
  BADGE3,
  BADGE4,
  BADGE5,
  BADGE6,
  BADGE7,
} from "../../assets";
import madhuri from "../../assets/images/icons/group-5.png";
import training2 from "../../assets/images/Photoshop-1.webp";
import training3 from "../../assets/images/photoshop-3.jpg";
import training1 from "../../assets/images/photoshop.jpg";
import spider from "../../assets/images/spider-profile.png";
import graduate from "../../assets/images/survey/graduate.png";
import boardImage from "../../assets/images/survey/group-21@3x.png";
import nextArrow from "../../assets/images/survey/next-arrow.png";
import prevArrow from "../../assets/images/survey/previous-arrow.png";
import trainSession from "../../assets/images/survey/train-sess.png";
import carouselOne from "../../assets/images/survey/undraw-teacher-35-j-2-1@3x.png";
import { Charts, Header, Loader } from "../../components";
import ActivityListItem from "../../components/ActivityListItem/ActivityListItem";
import AttemptedTestCard from "../../components/AttemptedTestCard/AttemptedTestCard";
import {
  ButtonPrimary
} from "../../components/Buttons/Buttons";
import LeaderboardItem from "../../components/LeaderboardItem/LeaderboardItem";
import TrainingsCard from "../../components/TrainingsCard/TrainingsCard";
import {
  getAssignmentDetails,
  getAssignmentInstance,
} from "../../services/slices/assignmentSlice";
import {
  getCandidateProfileAPI,
  getCandidateRankCardAPI,
} from "../../services/slices/authSlice";
import {
  cleanCalendarStates,
  getEvents,
} from "../../services/slices/calendarSlice";
import {
  getLeaderboard,
  getPersonalInfo,
} from "../../services/slices/dashboardSlice";
import { getLedgerAPI } from "../../services/slices/gamificationSlice";
import {
  getProjectDetails,
  getProjectInstance,
  setProjectInstanceId,
} from "../../services/slices/projectSlice";
import { profileLevel, profileLevelImage, profileLevelImageText } from "../../utils/utils";
import "./Dashboard.css";
import WallActivity from "./WallActivity";
import { getRecommendationTrainingApi } from "../../services/slices/trainingSlice";

export default function Dashboard() {
  const dispatch = useDispatch();
  const [index, setIndex] = useState(0);
  const { candidateProfileData, candidateRankCardData } = useSelector(
    (state) => state.auth
  );
  const { dashboardEvents } = useSelector((state) => state.calendar);
  const { leaderboard, personalInfo } = useSelector((state) => state.dashboard);
  const ref = useRef();
  const trainingRef = useRef();
  const [loading, setLoading] = useState(true);
  const [bannerPrompt, setBannerPrompt] = useState(null);
  const navigate = useNavigate();

  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
  };

  useEffect(() => {
    dispatch(getLedgerAPI());
  }, []);

  const { getLedgerData } = useSelector((state) => state.gamification);
  const { getRecommendationTrainingData } = useSelector((state) => state.training);
  const [trainingData, setTrainingData] = useState([]);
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

  const icon = (index) => {
    return index === 0
      ? BADGE1
      : index === 1
        ? BADGE2
        : index === 2
          ? BADGE3
          : index === 3
            ? BADGE4
            : index === 4
              ? BADGE5
              : index === 5
                ? BADGE6
                : BADGE7;
  };

  const totalCount = (data) => {
    let count = 0;
    data?.map((item) => (count = count + item?.count));
    return count;
  };

  useEffect(() => {
    dispatch(getRecommendationTrainingApi({ activity: 'trainings' }));
    dispatch(
      getCandidateProfileAPI({
        candidate_ids: [Number(localStorage.getItem("user_id"))],
      })
    ).then((profile_res) => {
      dispatch(getCandidateRankCardAPI()).then(() => {
        dispatch(cleanCalendarStates()).then(() => {
          dispatch(getEvents())
            .then(() => {
              dispatch(
                getLeaderboard({
                  domain: profile_res?.data?.response?.[0]?.domain,
                  offset: 0,
                  count: 10,
                })
              );
            })
            .then(() => {
              setLoading(false);
            });
        });
      })
    })
  }, []);

  let data = [
    {
      name: "Adobe Illustrator",
      question: "10",
      marks: "20",
      mins: "60",
      date: "11 Mar 2020  3:00 pm",
    },
    {
      name: "Adobe Photoshop",
      question: "10",
      marks: "20",
      mins: "60",
      date: "11 Mar 2020  3:00 pm",
    },
    {
      name: "Adobe XD",
      question: "10",
      marks: "20",
      mins: "60",
      date: "11 Mar 2020  3:00 pm",
    },
    {
      name: "Adobe Illustrator",
      question: "10",
      marks: "20",
      mins: "60",
      date: "11 Mar 2020  3:00 pm",
    },
    {
      name: "Adobe Photoshop",
      question: "10",
      marks: "20",
      mins: "60",
      date: "11 Mar 2020  3:00 pm",
    },
    {
      name: "Adobe XD",
      question: "10",
      marks: "20",
      mins: "60",
      date: "11 Mar 2020  3:00 pm",
    },
    {
      name: "Adobe Illustrator",
      question: "10",
      marks: "20",
      mins: "60",
      date: "11 Mar 2020  3:00 pm",
    },
    {
      name: "Adobe Photoshop",
      question: "10",
      marks: "20",
      mins: "60",
      date: "11 Mar 2020  3:00 pm",
    },
    {
      name: "Adobe XD",
      question: "10",
      marks: "20",
      mins: "60",
      date: "11 Mar 2020  3:00 pm",
    },
  ];

  const handleTest = (id, testId, status) => {
    if (status === 'pending') {
      navigate("/test/test_instructions/" + testId + "/" + id);
    } else if (status === 'Processing') {
      toast.info("We are evaluating your test!")
      // navigate("/attempted_test")
    } else if (status === 'done') {
      navigate("/attempted_test/results/" + id);
    }
  };

  const handleProject = (id, projectId, status) => {
    setLoading(true);
    if (status === "pending" || status === "Assign") {
      dispatch(getProjectDetails(projectId)).then((res) => {
        dispatch(setProjectInstanceId(id)).then((res) => {
          if (projectId && id) {
            navigate(`/my_projects/view_project/${projectId}/${id}`);
          } else {
            toast.error("Project id or instance id missing!")
          }
        })
      });
    } else if (status === 'Ongoing') {
      dispatch(getProjectInstance(id)).then((res) => {
        if (projectId && id) {
          navigate(`/my_projects/view_project/submit/${projectId}/${id}`);
        } else {
          toast.error("Project id or instance id missing!")
        }
      });
    } else if (status === 'Done') {
      if (projectId && id) {
        navigate(`/my_projects/past_submitted_project/${id}`);
      } else {
        toast.error("Project id or instance id missing!")
      }
    }
  };
  const handleAssignment = (id, assignmentId, status) => {
    setLoading(true);
    if (status === "pending" || status === "Assign") {
      dispatch(getAssignmentDetails(assignmentId)).then((res) => {
        if (assignmentId && id) {
          navigate(`/my_assignments/view_assignment/${assignmentId}/${id}`);
        } else {
          toast.error("Assignment id or instance id missing!")
        }
      });
    } else if (status === 'Ongoing') {
      dispatch(getAssignmentInstance(id)).then((res) => {
        if (assignmentId && id) {
          navigate(`/my_assignments/view_assignment/submit/${assignmentId}/${id}`);
        } else {
          toast.error("Assignment id or instance id missing!")
        }
      });
    } else if (status === 'Done') {
      if (id) {
        navigate(`/my_assignments/past_submitted_assignment/${id}`);
      } else {
        toast.error("Assignment id or instance id missing!")
      }
    }
  };
  const handleInterview = (interviewId, interview_type, status) => {
    if (interview_type === "ai_interview") {
      if (status === 'done') {
        navigate(`/interview/past/details/${interviewId}`)
      } else if (status === 'accept') {
        navigate(`/interview/start-ai/${interviewId}`);
      } else {
        navigate(`/interview/overview`);
      }
    } else if (interview_type === "normal") {
      if (status === 'done') {
        navigate(`/interview/past/details/${interviewId}`)
      } else if (status === 'accept') {
        navigate(`/interview/start/${interviewId}`);
      } else {
        navigate(`/interview/overview`);
      }
    } else if (interview_type === "resume_evaluation") {
      if (status === 'done') {
        navigate(`/interview/past/details/${interviewId}`)
      } else if (status === 'accept') {
        navigate(`/resume_interview/instruction/${interviewId}`);
      } else {
        navigate(`/interview/overview`);
      }

    }
  };
  const handleMentoring = (mentoringId, status) => {
    if (status === 'done') {
      navigate(`/mentor/past/details/${mentoringId}`)
    } else if (status === 'accept') {
      navigate(`/mentor/start/${mentoringId}`);
    } else {
      navigate(`/mentor/overview`);
    }
  };
  const handleCoaching = (coachingId, status) => {
    if (status === 'done') {
      navigate(`/coach/past/details/${coachingId}`)
    } else if (status === 'accept') {
      navigate(`/coach/start/${coachingId}`);
    } else {
      navigate(`/coach/overview`);
    }
  };

  const onClick = (event) => {
    if (event.type === "trainings") {
      if (event.status === 'done') {
        navigate(`/completed_trainings`);
      } else if (event.status === 'pending') {
        event?.instance_id ? navigate(`/trainings_in_progress/resume?id=${event.instance_id}`) : navigate(`/training_overview/start?id=${event.id}`);
      } else if (event.status === 'ongoing') {
        navigate(`/trainings_in_progress/resume?id=${event.instance_id}`);
      } else {
        navigate(`/training_overview/trainings`);
      }
    }
    if (event.type === "interview") {
      let status = event.status;
      handleInterview(event.id, event.interview_type, status);
    }
    if (event.type === "test") {
      let id = event.instance_id;
      let testId = event.id;
      let status = event.status;
      handleTest(id, testId, status);
    }
    if (event.type === "mentoring") {
      let mentoringId = event.id;
      let status = event.status;
      handleMentoring(mentoringId, status);
    }
    if (event.type === "coaching") {
      let coachingId = event.id;
      let status = event.status;
      handleCoaching(coachingId, status);
    }
    if (event.type === "projects") {
      let id = event.instance_id;
      let projectId = event.id;
      let status = event.status;
      handleProject(id, projectId, status);
    }
    if (event.type === "assignment") {
      let id = event.instance_id;
      let assignmentId = event.id;
      let status = event.status;
      handleAssignment(id, assignmentId, status);
    }
  };

  const earnMap = {
    address: [
      "100",
      "/profileview/personalInfo/edit",
      "Earn 100 coins by adding your Address",
      "ADD ADDRESS",
    ],
    technicalSkills: [
      "200",
      "/profileview/technicalSkills",
      "Earn 200 coins by adding your Technical Skills",
      "ADD TECHNICAL SKILLS",
    ],
    awards: [
      "100",
      "/profileview/awards",
      "Earn 100 coins by adding your Awards",
      "ADD AWARDS",
    ],
    socialLinks: [
      "100",
      "/profileview/sociallinks",
      "Earn 100 coins by adding your Social Links",
      "ADD SOCIAL LINKS",
    ],
    test: [
      "200",
      "/test",
      "Earn 200 coins by getting a good score in a test",
      "GIVE TEST",
    ],
  };

  useEffect(() => {
    dispatch(getPersonalInfo());
  }, []);

  useEffect(() => {
    if (personalInfo) {
      if (!personalInfo.address) {
        setBannerPrompt(earnMap.address);
      } else if (!personalInfo.technicalSkills) {
        setBannerPrompt(earnMap.technicalSkills);
      } else if (!personalInfo.awards) {
        setBannerPrompt(earnMap.awards);
      } else if (!personalInfo.socialLinks) {
        setBannerPrompt(earnMap.socialLinks);
      } else {
        setBannerPrompt(earnMap.test);
      }
    }
  }, [personalInfo]);

  useEffect(() => {
    // console.log(bannerPrompt);
  }, [bannerPrompt]);

  return (
    <div className="dashboard-container">
      <Header />
      {loading ? (
        <Loader />
      ) : (
        <div className="dashboard-wrapper">
          <div className="dashboard-upper-container">
            <div className="dashboard-spideman-text-container">
              <div className="Bitmap">
                <Card.Img
                  className="dashboard-spider-img"
                  variant="top"
                  src={profileLevelImage(candidateRankCardData?.profile_score || 0) || spider}
                />
              </div>
              <div className="dashboard-user-text-container">
                <h1 className="header-2">
                  Hello {candidateProfileData?.first_name ? candidateProfileData?.first_name : localStorage.getItem("user_name")},
                </h1>
                <h1 className="text-tiny-normal">
                  Nice Job! Raise your goal & keep going
                </h1>
              </div>
            </div>
            <div className="dashboard-upper-container-right">
              <div className="dashboard-progress-circle-container">
                <Progress.Circle
                  style={{ width: 50 }}
                  percent={candidateProfileData?.complete_percentage || 0}
                  strokeColor="#1f6bd9"
                  showInfo={true}
                  strokeWidth={6}
                />
              </div>
              <div className="dashboard-progress-circle-text-container">
                <h4 className="date-1">
                  your profile is{" "}
                  {candidateProfileData?.complete_percentage || 0}
                  %<br />
                  complete.
                </h4>
              </div>
              <div className="dashboard-upper-container-divider"></div>
              <div className="dashboard-progress-extreme-right-container">
                <div className="dashboard-progress-extreme-right-container-text">
                  <h1 className="date-2">{bannerPrompt?.[2]}</h1>
                  <div
                    className="dashboard-address-container"
                    onClick={() => navigate(bannerPrompt?.[1])}
                  >
                    <h1 className="header-6 dashboard-address-text">
                      {bannerPrompt?.[3]}
                    </h1>
                    <img
                      src={nextArrow}
                      alt="arrow"
                      className="dashboard-address-arrow-image"
                    />
                  </div>
                </div>
                <img
                  src={madhuri}
                  alt="girl"
                  className="dashboard-madhuri-image"
                />
              </div>
            </div>
          </div>
          <div className="dashboard--middle-container">
            <div className="saved-jobs-right-container">
              <div className="saved-jobs-congrats-container saved-jobs-reach-container dashboard-reach-container">
                <h1 className="title-3">
                  You can anytime schedule a session with your coach
                </h1>
                <div className="saved-jobs-congrats-image-button-container saved-jobs-reach-image-button-container dashboard-reach-button-container">
                  <div className="saved-jobs-congrats-button-container saved-jobs-reach-button-container">
                    <ButtonPrimary
                      title="REACH YOUR COACH"
                      backgroundColor="blue-blue"
                      onClick={() => navigate("/coach/overview")}
                    />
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
                      <h1 className="title-3 dashboard-slider-image-header">
                        Get right guidance with Mentoring Sessions
                      </h1>
                      <h1 className="text-medium-normal saved-jobs-slider-small-text-container-1 dashboard-slider-description">
                        Mentors help you achieve your career goal.
                      </h1>
                      <div className="saved-jobs-congrats-image-button-container saved-jobs-reach-image-button-container">
                        <div className="saved-jobs-congrats-button-container saved-jobs-reach-button-container">
                          <ButtonPrimary
                            title="Start"
                            backgroundColor="blue-blue"
                            onClick={() => navigate("/mentor/overview")}
                          />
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
                      <h1 className="title-3 dashboard-slider-image-header">Evaluate your skills</h1>
                      <h1 className="text-medium-normal saved-jobs-slider-small-text-container-1 dashboard-slider-description">
                        Evaluate your priorities and identify the areas where
                        your goals align.
                      </h1>
                      <div className="saved-jobs-congrats-image-button-container saved-jobs-reach-image-button-container">
                        <div className="saved-jobs-congrats-button-container saved-jobs-reach-button-container dashboard-slider-button-container">
                          <ButtonPrimary
                            title="Start"
                            backgroundColor="blue-blue"
                            onClick={() => navigate("/test")}
                          />
                        </div>
                        <img
                          src={graduate}
                          alt="congrats"
                          className="saved-jobs-congrats-image saved-jobs-reach-image saved-jobs-carousel-1-image"
                        />
                      </div>
                    </div>
                  </Carousel.Item>
                  <Carousel.Item>
                    <div className="saved-jobs-congrats-container saved-jobs-reach-container saved-jobs-slider-container-1">
                      <h1 className="title-3 dashboard-slider-image-header">
                        Upgrade your skills with Trainings
                      </h1>
                      <h1 className="text-medium-normal saved-jobs-slider-small-text-container-1 dashboard-slider-description">
                        Elevate your expertise with our training programs.
                      </h1>
                      <div className="saved-jobs-congrats-image-button-container saved-jobs-reach-image-button-container">
                        <div className="saved-jobs-congrats-button-container saved-jobs-reach-button-container">
                          <ButtonPrimary
                            title="Start"
                            backgroundColor="blue-blue"
                            onClick={() => navigate("/training_overview")}
                          />
                        </div>
                        <img
                          src={trainSession}
                          alt="congrats"
                          className="saved-jobs-congrats-image saved-jobs-reach-image saved-jobs-carousel-1-image"
                        />
                      </div>
                    </div>
                  </Carousel.Item>
                </Carousel>
              </div>
            </div>
            <div className="dashboard-line-chart-container">
              <WallActivity />

              {/* {!hideGraph ? (
                <>
                  <div className="dashboard-line-chart-header-container">
                    <h1 className="header-2">Your Progress</h1>
                    <div className="dashboard-line-chart-button-container">
                      <ButtonPrimaryOutlined
                        title="Career Enhancement Plan"
                        backgroundColor="blue-blue"
                        onClick={() => navigate("/cep_overview")}
                      />
                      <ButtonPrimaryOutlined
                        title="Activity Calendar"
                        backgroundColor="blue-blue"
                        onClick={() => navigate("/activity_calendar")}
                      />
                    </div>
                  </div>
                  <LineChart dashboard period={"WEEKS"} />
                </>
              ) : (
                <div className="dashboard-line-chart-no-cep-container">
                  <h1 className="header-2">
                    Career Enhancement plan not created yet!
                  </h1>
                </div>
              )} */}
            </div>
            <div className="dashboard-activity-wrapper">
              <h1 className="header-5 dashboard-activity-wrapper-header">
                Upcoming activities
              </h1>
              <div className="dashboard-activity-list-container">
                {dashboardEvents?.map((activity, index) => {
                  return (
                    <ActivityListItem
                      key={index}
                      type={activity.type}
                      title={activity.title}
                      date={activity.date}
                      onClick={() => onClick(activity)}
                    />
                  );
                })}
              </div>
            </div>
          </div>
          <div className="dashboard-lower-container">
            <div className="dashboard-leaderboard-container">
              <h1 className="header-5 dashboard-activity-wrapper-header">
                Leaderboard
              </h1>
              <div className="leader-board-item-header-container">
                <h1 className="btn-text-1 leader-board-item-header-text">
                  RANK
                </h1>
                <h1 className="btn-text-1 leader-board-item-header-text">
                  PROFILE SCORE
                </h1>
              </div>
              <div className="leader-board-item-list-container">
                {leaderboard?.map((item, index) => {
                  return (
                    <LeaderboardItem
                      key={index}
                      rank={item.rank}
                      first_name={item.first_name}
                      last_name={item.last_name}
                      profile_score={item.profile_score}
                      profile_photo={item.profile_photo}
                    />
                  );
                })}
              </div>
            </div>
            <div className="dashboard-leaderboard-test-slider-main-container">
              {/* <div className="dashboard-test-slider-container">
                <div className="dashboard-test-slider-header-container">
                  <h1 className="header-4">Get Evaluated</h1>
                  <div className="dashboard-test-slider-images-container">
                    <div className="dashboard-test-slider-image-container">
                      <img
                        src={prevArrow}
                        alt=""
                        className="dashboard-test-slider-nav-image"
                        onClick={() => (ref.current.scrollLeft += -200)}
                      />
                    </div>
                    <div className="dashboard-test-slider-image-container">
                      <img
                        src={nextArrow}
                        alt=""
                        className="dashboard-test-slider-nav-image"
                        onClick={() => (ref.current.scrollLeft += 200)}
                      />
                    </div>
                  </div>
                </div>
                <div
                  className="attempted-test-cards-main-container attempted-test-dashboard-test-slider-container"
                  ref={ref}
                >
                  {data.map((item, index) => {
                    return (
                      <AttemptedTestCard
                        key={index}
                        header={item.name}
                        question={item.question}
                        marks={item.marks}
                        mins={item.mins}
                        date={item.date}
                        btnText={"View"}
                      //   onClick={() => navigate("/attempted_test/results")}
                      />
                    );
                  })}
                </div>
              </div> */}
              <div className="dashboard-test-slider-container">
                <div className="dashboard-test-slider-header-container">
                  <h1 className="header-4">Continue Learning</h1>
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
              </div>
            </div>
            <div className="dashboard-spider-man-right-container">
              <Card className="graph-div">
                <div className="Polygon-Copy-4">
                  <div className="Bitmap">
                    <Card.Img
                      className="spider-img"
                      variant="top"
                      src={profileLevelImage(candidateRankCardData?.profile_score || 0) || spider}
                    />
                  </div>
                </div>
                <Card.Body>
                  <Card.Title>{profileLevel(candidateRankCardData?.profile_score || 0)?.levelText || "-"}</Card.Title>
                  <Card.Text>{profileLevelImageText((candidateRankCardData?.profile_score || 0))}</Card.Text>
                  <div className="d-flex justify-content-between graph-text profile-score">
                    <div className="">
                      <h4>{candidateRankCardData?.profile_score || 0}</h4>
                      <p>PROFILE SCORE</p>
                    </div>
                    <div className="boder-divider">
                      <h4>{profileLevel(candidateRankCardData?.profile_score || 0)?.level || 0}</h4>
                      <p>LEVEL</p>
                    </div>
                    <div>
                      <h4>
                        {candidateRankCardData?.mcn_profile_rank || 0}/
                        {candidateRankCardData?.total_candidates || 0}
                      </h4>
                      <p>RANK</p>
                    </div>
                  </div>
                  <div className="chart">
                    <h6>Graph of evolvement</h6>
                    <div className="d-flex flex-column flex-xs-column flex-sm-row flex-lg-row flex-xl-row align-items-center justify-content-between">
                      {candidateRankCardData?.profile_score_progress_data
                        ?.length > 0 ? (
                        <Charts
                          data={
                            candidateRankCardData?.profile_score_progress_data
                          }
                        />
                      ) : (
                        <div
                          className="shadow-sm rounded-2 p-1 bg-white graph-box"
                          style={{ width: "170px" }}
                        >
                          <span className="graph-box-text">
                            Start your{" "}
                            <span className="graph-box-coin-count">MCN</span>{" "}
                            journey to grow in your career!!
                          </span>
                        </div>
                      )}
                      <div className="chart-lef-text">
                        <p>Score change by</p>
                        <h4>
                          {candidateRankCardData?.score_change
                            ? Number(
                              candidateRankCardData?.score_change || 0
                            ).toFixed(1)
                            : 0}
                          % <BsArrowUp />
                          {/* <BsArrowDown /> */}
                        </h4>
                      </div>
                    </div>
                  </div>
                  <div className="hexagon-wrapper">
                    {getLedgerData?.meta?.map((item, index) => (
                      <div className="position-relative">
                        <img src={icon(index)} width={48} height={48} />
                        <span
                          className="text-white position-absolute"
                          style={{ left: "42%", top: "21%" }}
                        >
                          {totalCount(item?.data)}
                        </span>
                      </div>
                    ))}
                    {/* <span className="hexagon brown">10</span>
                    <span className="hexagon silver">2</span>
                    <span className="hexagon turquoise">0</span>
                    <span className="hexagon red">0</span>
                    <span className="hexagon malachite">0</span>
                    <span className="hexagon blue">0</span>
                    <span className="hexagon yellow">0</span> */}
                  </div>
                </Card.Body>
              </Card>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
