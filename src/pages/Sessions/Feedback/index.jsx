import moment from 'moment';
import React, { useEffect } from "react";
import { Col, Container, Row } from "react-bootstrap";
import { AiFillDollarCircle } from "react-icons/ai";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import adobe from "../../../../src/assets/images/icons/building-start.png";
import date from "../../../../src/assets/images/icons/date-start.png";
import level from "../../../../src/assets/images/icons/destination.png";
import name from "../../../../src/assets/images/icons/name1.png";
import { Header, Loader } from "../../../components";
import SessionHeader from "../../../components/Header/SessionHeader";
import { getInterviewByIDAPI } from "../../../services/slices/sessionSlice";
import "./Feedback.styles.scss";
import FeedbackInterviewer from "./FeedbackInterviewer";
import FeedbackStepForm from "./FeedbackStepForm";

const Feedback = ({ data }) => {
  const type = localStorage.getItem("user_type");
  let { id } = useParams();
  const dispatch = useDispatch();

  useEffect(() => {
    if (data?.api_main_route) {
      dispatch(getInterviewByIDAPI({ path: `${data?.api_main_route}?id=${id}&count=1&page=1` }))
    }
  }, [data]);

  const { getInterviewByIDData, loading } = useSelector((state) => state.session);
  const LeftSIDE = () => (<div className="left-side ms-4">
    <span className="interview-heading">{data?.head}</span>
    <hr />
    <div className="interview-date">
      <div>
        <h3>{getInterviewByIDData?.subject || ""}</h3>
        <img src={date} className="interview-img" />
        {data?.type === "interview" && <span className="int-date">{moment(getInterviewByIDData?.interview_date).format("DD MMM YYYY") + (getInterviewByIDData?.interview_time ? (' at ' + getInterviewByIDData?.interview_time) : '')}</span>}
        {data?.type === "mentor" && <span className="int-date">{moment(getInterviewByIDData?.mentoring_date).format("DD MMM YYYY") + (getInterviewByIDData?.mentoring_time ? (' at ' + getInterviewByIDData?.mentoring_time) : '')}</span>}
        {data?.type === "coach" && <span className="int-date">{moment(getInterviewByIDData?.coaching_date).format("DD MMM YYYY") + (getInterviewByIDData?.coaching_time ? (' at ' + getInterviewByIDData?.coaching_time) : '')}</span>}
      </div>
      <div>
        <span className="coins">
          <AiFillDollarCircle /> 200
        </span>
      </div>
    </div>

    <hr className="my-4" />

    <span className="interview-summary-heading">
      Summary
    </span>

    <div className="mt-3 interview-summary-div">
      <div className="inter-details">
        <span>
          <img
            src={name}
            className="interview-img"
            style={{
              border: "0px solid #cdcdcd",
              // background: "#000",
            }}
            height={16}
          />
          {data?.type === "interview" && <>{getInterviewByIDData?.interviewer_info?.designation || getInterviewByIDData?.current_designation || ""}</>}
          {data?.type === "mentor" && <>{getInterviewByIDData?.mentor_info?.designation || getInterviewByIDData?.current_designation || ""}</>}
          {data?.type === "coach" && <>{getInterviewByIDData?.coach_info?.designation || getInterviewByIDData?.current_designation || ""}</>}
        </span>


      </div>
      {type === "candidate" && <>
        <div>
          <span>
            <img src={adobe} height={16} className="interview-img" />
            {data?.type === "interview" && <>{getInterviewByIDData?.interviewer_info?.current_company || ""}</>}
            {data?.type === "mentor" && <>{getInterviewByIDData?.mentor_info?.current_company || ""}</>}
            {data?.type === "coach" && <>{getInterviewByIDData?.coach_info?.current_company || ""}</>}
          </span>
        </div>
        <div className="level-feedback">
          <span>
            <img src={level} height={16} className="interview-img" />
            {data?.type === "interview" && <>{getInterviewByIDData?.interviewer_info?.relevant_experience || "0"} years</>}
            {data?.type === "mentor" && <>{getInterviewByIDData?.mentor_info?.relevant_experience || "0"} years</>}
            {data?.type === "coach" && <>{getInterviewByIDData?.coach_info?.relevant_experience || "0"} years</>}
          </span>
        </div>
      </>}
    </div>
  </div>)
  return (
    <div className="main">
      {loading && <Loader />}
      {type === "candidate" ? <Header /> : <SessionHeader />}
      <br />
      <br />
      <div className="start-interview-layout">
        <div className="interview-details-div">
          {type === 'candidate' ? <>
            <div className="start-interview-layout">
              <div className="interview-details-div">
                <div className="interview-details-div-wrapper">
                  <LeftSIDE />
                  <div className="interview-details-div-inner-wrapper">
                    <FeedbackStepForm
                      data={data}
                      question={data?.head_question}
                      id={id}
                      getInterviewByIDData={getInterviewByIDData}
                    />

                  </div>
                </div>
              </div>
            </div>
          </> : <>
            <Row>
              <Col sm="12" md="6" lg="3" className='px-3 mt-2'>
                <LeftSIDE />
              </Col>
              <Col sm="12" md="6" lg="9" className="px-5 mt-2 interview-details-div-inner-wrapper">
                <FeedbackInterviewer
                  data={data}
                  question={data?.head_question}
                  id={id}
                  getInterviewByIDData={getInterviewByIDData}
                />

              </Col>
            </Row>

          </>}
        </div>
      </div>
    </div>
  );
};

export default Feedback;
