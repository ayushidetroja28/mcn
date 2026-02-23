import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import nextArrow from "../../../assets/images/survey/right-arrow.png";
import { Loader } from "../../../components";
import {
  ButtonSecondary
} from "../../../components/Buttons/Buttons";
import { getSingleTrainingApi, submitFeedbackByTrainingSectionApi } from "../../../services/slices/trainingSlice";
import "./FeedbackTraining.css";
import SectionFeedbackModal from "./SectionFeedbackModal";
import { Col, Row } from "reactstrap";

export default function SectionFeedbackTraining() {
  const [textResponse, setTextResponse] = useState("");
  const [sectionName, setSectionName] = useState("");
  const [subSectionName, setSubSectionName] = useState("");
  const [modal, setModal] = useState(false);
  const [checkValue, setCheckValue] = useState([]);

  const { id, sectionId, subSectionId } = useParams();

  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    if (id) {
      dispatch(getSingleTrainingApi({ id }));
    }
  }, [id])

  const { getSingleTrainingData, loading } = useSelector((state) => state.training);


  useEffect(() => {
    if (getSingleTrainingData?.cources) {
      JSON.parse(getSingleTrainingData?.cources)?.map((section, index) => section.subSection.map((subS, i) => {
        if (subS.id === subSectionId) {
          setSubSectionName(subS?.subSectionTitle);
          setSectionName(section?.sectionTitle);
          return;
        }
      }));

    }
  }, [getSingleTrainingData?.cources])

  const callAPI = () => {

    let payload = {
      "user_type": "candidate",
      "activity": "trainings",
      "feedback_userid": Number(localStorage.getItem("user_id")),
      "feedback_username": localStorage.getItem("user_name"),
      "feedback_for": "training",
      "training_id": Number(id),
      "feedback": {
        "sectionId": sectionId,
        "subSectionId": subSectionId,
        "sectionName": sectionName,
        "subSectionName": subSectionName,
        "textResponse": textResponse,
        "issues": checkValue
      }
    }
    dispatch(submitFeedbackByTrainingSectionApi(payload)).then((res) => {
      if (res?.data?.statusCode === 200) {
        setModal(true);
      } else {
        toast.error(res?.data?.error_message || "Error from api")
      }
    })
  }

  const onChangeValue = (value, checked) => {
    let oldValue = [...checkValue];
    if (checked) {
      oldValue.push(value);
    } else {
      oldValue = oldValue.filter(e => e !== value);
    }

    setCheckValue(oldValue);

  }

  console.log("------check------", checkValue);


  return (
    <div className="feedback-training-container">
      {loading && <Loader />}
      {modal && <SectionFeedbackModal modal={modal} setModal={setModal} />}
      <div>
        {/* <h1 className="text-tiny-semi-normal feedback-training-steps-text">
          Step {counter + 1}/5
        </h1> */}
        <h1 className="header-1 feedback-training-header-text">
          Please give your valuable feedback
        </h1>
        <div className="take-feedback-last-question-wrapper">
          <div className="take-feedback-input-container">
            <div className="d-flex flex-column">
              {sectionName && <div className="d-flex"><h1 className="title-6 me-1 my-auto fw-light text-secondary">Section Name: </h1><h1 className="title-5 my-auto">{sectionName || ""}</h1></div>}
              {subSectionName && <div className="d-flex mt-1 mb-2"><h1 className="title-6 me-1 my-auto fw-light text-secondary">Sub Section Name: </h1> <h1 className="title-5 my-auto">{subSectionName || ""}</h1></div>}
            </div>
            <Row className="mt-2">
              <Col sm="12" md="6" lg="4">
                <div className="d-flex mt-1">
                  <input type="checkbox" id="Incorrect Information" name="Incorrect Information" value="Incorrect Information" onChange={(e) => onChangeValue(e.target.value, e.target.checked)} />
                  <label className="cursor-pointer ms-1" for="Incorrect Information"> Incorrect Information</label>
                </div>
              </Col>
              <Col sm="12" md="6" lg="4">
                <div className="d-flex mt-1">
                  <input type="checkbox" id="Incorrect Diagram" name="Incorrect Diagram" value="Incorrect Diagram" onChange={(e) => onChangeValue(e.target.value, e.target.checked)} />
                  <label className="cursor-pointer ms-1" for="Incorrect Diagram"> Incorrect Diagram</label>
                </div>
              </Col>
              <Col sm="12" md="6" lg="4">
                <div className="d-flex mt-1">
                  <input type="checkbox" id="Lack of Practical Examples" name="Lack of Practical Examples" value="Lack of Practical Examples" onChange={(e) => onChangeValue(e.target.value, e.target.checked)} />
                  <label className="cursor-pointer ms-1" for="Lack of Practical Examples"> Lack of Practical Examples</label>
                </div>
              </Col>
              <Col sm="12" md="6" lg="4">
                <div className="d-flex mt-1">
                  <input type="checkbox" id="Lack of Depth" name="Lack of Depth" value="Lack of Depth" onChange={(e) => onChangeValue(e.target.value, e.target.checked)} />
                  <label className="cursor-pointer ms-1" for="Lack of Depth"> Lack of Depth</label>
                </div>
              </Col>
              <Col sm="12" md="6" lg="4">
                <div className="d-flex mt-1">
                  <input type="checkbox" id="Training not engaging" name="Training not engaging" value="Training not engaging" onChange={(e) => onChangeValue(e.target.value, e.target.checked)} />
                  <label className="cursor-pointer ms-1" for="Training not engaging"> Training not engaging</label>
                </div>
              </Col>
              <Col sm="12" md="6" lg="4">
                <div className="d-flex mt-1">
                  <input type="checkbox" id="Training not structured" name="Training not structured" value="Training not structured" onChange={(e) => onChangeValue(e.target.value, e.target.checked)} />
                  <label className="cursor-pointer ms-1" for="Training not structured"> Training not structured</label>
                </div>
              </Col>
              <Col sm="12" md="6" lg="4">
                <div className="d-flex mt-1">
                  <input type="checkbox" id="Training speed too fast" name="Training speed too fast" value="Training speed too fast" onChange={(e) => onChangeValue(e.target.value, e.target.checked)} />
                  <label className="cursor-pointer ms-1" for="Training speed too fast"> Training speed too fast</label>
                </div>
              </Col>
              <Col sm="12" md="6" lg="4">
                <div className="d-flex mt-1">
                  <input type="checkbox" id="Training speed too slow" name="Training speed too slow" value="Training speed too slow" onChange={(e) => onChangeValue(e.target.value, e.target.checked)} />
                  <label className="cursor-pointer ms-1" for="Training speed too slow"> Training speed too slow</label>
                </div>
              </Col>
              <Col sm="12" md="6" lg="4">
                <div className="d-flex mt-1">
                  <input type="checkbox" id="Audio Issues" name="Audio Issues" value="Audio Issues" onChange={(e) => onChangeValue(e.target.value, e.target.checked)} />
                  <label className="cursor-pointer ms-1" for="Audio Issues"> Audio Issues</label>
                </div>
              </Col>
              <Col sm="12" md="6" lg="4">
                <div className="d-flex mt-1">
                  <input type="checkbox" id="Video quality not good" name="Video quality not good" value="Video quality not good" onChange={(e) => onChangeValue(e.target.value, e.target.checked)} />
                  <label className="cursor-pointer ms-1" for="Video quality not good"> Video quality not good</label>
                </div>
              </Col>
            </Row>
            {/* <h1 className="text-3">Any suggestions for improving the course</h1> */}
            <textarea
              value={textResponse}
              className={`input-answer-textfield text-2b mt-3`}
              cols={70}
              rows={5}
              placeholder="Your Answer..."
              onChange={(e) => setTextResponse(e.target.value)}
            ></textarea>
          </div>
        </div>
      </div>
      <div className="survey-footer-container">
        <div className="survey-footer-lower-container">
          <div className="survey-footer-button-container feedback-training-footer-container">

            <ButtonSecondary
              disabled={!textResponse}
              title={'Submit'}
              backgroundColor="blue-blue"
              frontImage={nextArrow}
              onClick={() => callAPI()}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
