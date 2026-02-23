import { ButtonPrimary } from "../../../components/Buttons/Buttons";
import TrainingCrumbs from "../../../components/TrainingCrumbs/TrainingCrumbs";
import trainingImage from "../../../assets/images/photoshop.jpg";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import "bootstrap/dist/css/bootstrap.min.css";
import "./AboutTraining.scss";
import { useEffect, useState } from "react";
import TrainingAbout from "../../../components/TrainingAbout/TrainingAbout";
import TrainingOutline from "../../../components/TrainingOutline/TrainingOutline";
import TrainingFeedback from "../../../components/TrainingFeedback/TrainingFeedback";
import CourseStructure from "../../../components/CourseStructure/CourseStructure";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { getFeedbackByTrainingIDApi, getSingleTrainingApi } from "../../../services/slices/trainingSlice";
import { useSelector } from "react-redux";
import { Loader } from "../../../components";
import NoData from "../../../components/NoData/NoData";
import { Col, Row } from "reactstrap";

export default function AboutTraining() {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [key, setKey] = useState("about");
  const [section, setSection] = useState([]);
  let id = location.search.replaceAll("?id=", "");


  useEffect(() => {
    if (id) {
      dispatch(getSingleTrainingApi({ id }));
      dispatch(getFeedbackByTrainingIDApi({ id }));
    }
  }, [id])

  const { getSingleTrainingData, getFeedbackByTrainingIDData, loading } = useSelector((state) => state.training);


  const [trainingFeedback, setTrainingFeedback] = useState([]);
  console.log("-----trainingFeedback------", trainingFeedback);

  let trainingAbout = {
    description: getSingleTrainingData?.training_description || "-",
    includes: [],
  };

  useEffect(() => {
    if (getSingleTrainingData?.cources) {
      setSection(JSON.parse(getSingleTrainingData?.cources))
    }
  }, [getSingleTrainingData?.cources])

  useEffect(() => {
    if (getFeedbackByTrainingIDData?.length > 0) {
      let a = [];
      getFeedbackByTrainingIDData?.map((item, index) => {
        a.push({
          username: (item?.first_name || "-") + " " + (item?.last_name || ""),
          feedback: JSON.parse(item?.feedback),
          date: item?.feedback_given_on,
        })
      })
      setTrainingFeedback(a);
    }
  }, [getFeedbackByTrainingIDData])

  const onClickStart = () => {
    if (localStorage.getItem('token')) {
      navigate((location.pathname === "/training_overview/training" || "/explore-extend/training") ? `/training_overview/start${location.search}` : "/recommended_trainings/start")
    } else {
      localStorage.setItem("last_path", `/training_overview/training?id=${id}`);
      // localStorage.setItem("user_type", "candidate");
      navigate("/signin");
    }
  }

  return (
    <div className="about-training-container">
      {loading && <Loader />}
      {!location.pathname.includes("explore-extend") && <TrainingCrumbs name={getSingleTrainingData?.training_name || "Training"} />}

      {/* {getSingleTrainingData?.training_type === JSON.stringify("Beta") && <div className="beta-version">
        <h1 className="title-5 text-primary mb-0">This course is a 'Beta' version, and we are actively working on updates. We would appreciate your feedback to help us enhance the course.</h1>
      </div>} */}
      <div className={`${getSingleTrainingData?.training_type === JSON.stringify("Beta") ? 'about-training-wrapper-2' : 'about-training-wrapper'}`}>
        <h1 className="header-1">
          {getSingleTrainingData?.training_name || "Training"}
        </h1>
        <div className="about-training-sub-wrapper">
          <Row className="m-0 w-100">
            <Col md="8" sm="12">
              <div
                className="training-banner-container"
                style={{ backgroundImage: `url(${getSingleTrainingData?.thumbnail || trainingImage})` }}
              >

                <div className="training-banner-footer">
                  <ButtonPrimary
                    backgroundColor="blue-blue"
                    title="start training"
                    onClick={() => onClickStart()}
                  />
                </div>
              </div>
            </Col>
            <Col md="4" sm="12" className="p-0">
              <div className="">
                <CourseStructure getSingleTrainingData={getSingleTrainingData} />
              </div>
            </Col>
          </Row>

        </div>
        <div className="training-tabs-container">
          <Tabs
            defaultActiveKey="profile"
            id="justify-tab-example"
            className="mb-3 training-tabs-button-container d-flex flex-nowrap overflow-y-scroll"
            variant="underline"
            activeKey={key}
            onSelect={(k) => setKey(k)}
          >
            <Tab eventKey="about" title="About the Training">
              <TrainingAbout
                description={trainingAbout.description}
                includes={trainingAbout.includes}
              />
            </Tab>
            <Tab eventKey="outline" title="Training Outline">
              <TrainingOutline data={section} />
            </Tab>
            <Tab eventKey="feedback" title="Feedback">
              {getFeedbackByTrainingIDData?.length === 0 ? <> <NoData message="No feedback available" /> </> : <TrainingFeedback data={trainingFeedback} />}
            </Tab>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
