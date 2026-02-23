import React, { useEffect, useState } from "react";
import * as Icon from "react-feather";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Input } from "reactstrap";
import { ButtonComponent } from "../../../components";
import { submitSessionFeedbackAPI } from "../../../services/slices/sessionSlice";
import Swot from "./Swot";
import SkillFillup from "./SkillFillup";
import Rating from "./Rating";
import Improvement from "./Improvement";
import Explanation from "./Explanation";
import { useSelector } from "react-redux";

const FeedbackInterviewer = ({ data, question, id, getInterviewByIDData }) => {
  const [step, setStep] = useState(0);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [stepArray, setStepArray] = useState([]);

  const [swotData, setSwotData] = useState([{ name: "Strength", data: [] }, { name: "Weakness", data: [] }, { name: "Opportunity", data: [] }, { name: "Threats", data: [] }]);
  const [improvementData, setImprovementData] = useState([]);
  const { candidateProfileData } = useSelector((state) => state.auth);

  const [value1, setValue1] = useState();
  const [value2, setValue2] = useState();
  const [value3, setValue3] = useState();
  const [value4, setValue4] = useState();
  const [value5, setValue5] = useState();
  const [value6, setValue6] = useState();
  const [value7, setValue7] = useState();
  const [question_asked, setQAsked] = useState();
  const [question_answered, setQAnswered] = useState();
  const [ts_explanation, setTSExplanation] = useState("");
  const [ra_explanation, setRAExplanation] = useState("");
  const [score_explaination, setScoreExplanation] = useState("");
  const [tf_explaination, setTFExplanation] = useState("");
  const [cs_explaination, setCSExplanation] = useState("");
  const [ps_explaination, setPSExplanation] = useState("");
  const [confidence_explaination, setConfidenceExplanation] = useState("");

  useEffect(() => {
    if (getInterviewByIDData?.skills_and_level) {
      let a = [];
      JSON.parse(getInterviewByIDData?.skills_and_level).map((item) => a.push({ id: item.id, skill: item.name, score: 0, level: item.level }));
      setStepArray(a);
    }
  }, [getInterviewByIDData])

  function handleSubmit() {
    if (step === 4) {
      let skillArray = [];
      stepArray?.map((item) => {
        skillArray.push({ "skill": item?.skill, "score": item?.score })
      })

      console.log("----skillArray------", skillArray);

      let payload = {};
      if (data?.type === 'interview') {
        payload.user_type = "interviewer";
        payload.activity = "interviewer";
      } else if (data?.type === 'mentor') {
        payload.user_type = "mentor";
        payload.activity = "mentor";
      } else if (data?.type === 'coach') {
        payload.user_type = "coach";
        payload.activity = "coach";
      }
      payload.feedback_receiver_id = getInterviewByIDData?.user_id;
      payload.feedback_receiver_type = "candidate";
      payload.activity_details = {
        "id": id,
        "feedback": {
          "swot": {
            "strength": swotData[0].data,
            "weakness": swotData[1].data,
            "opportunity": swotData[2].data,
            "threats": swotData[3].data
          },
          "skills_data": skillArray,
          "ratings": {
            "communication_skills": value1,
            "technical_skills": value3,
            "confidence": value4, //out of 5 
            "soft_skills": value7, //out of 5 
          },
          "text": [value5],
          "problem_solving": value2, // out of 5  
          "scores_data": [
            {
              "soft_skills_score": 50, //out of 100  
              "answered_questions": Number(question_answered),
              "total_question_asked": Number(question_asked)
            }
          ],
          "technical_proficiency": value6, //0-5 
          "improvements": improvementData,
          "explanations": {
            "ts_explanation": ts_explanation,
            "ra_explanation": ra_explanation,
            "score_explaination": score_explaination,
            "tf_explaination": tf_explaination,
            "cs_explaination": cs_explaination,
            "ps_explaination": ps_explaination,
            "confidence_explaination": confidence_explaination
          },
        }
      }

      dispatch(submitSessionFeedbackAPI({
        path: "/updated_get_system_feedback_for_user", data: payload
      })).then((res) => {
        if (res.data.status === 200) {
          if (data?.type === 'interview') {
            navigate("/pro/interview/past");
          } else if (data?.type === 'mentor') {
            navigate("/pro/mentor/past");
          } else if (data?.type === 'coach') {
            navigate("/pro/coach/past");
          }

        }
      })
    } else {
      setStep(step + 1);
    }

  }

  function nullValue(e) {
    return stepArray.some(function (el) {
      return el.score === e;
    });
  }

  const buttonDisable = () => {
    let a = true;
    if (step === 0) {
      if (swotData[0]?.data?.length > 0 && swotData[1]?.data?.length > 0 && swotData[2]?.data?.length > 0 && swotData[3]?.data?.length > 0) {
        a = false;
      }
    } else if (step === 1) {
      a = false;
    } else if (step === 2) {
      a = false;
    } else if (step === 3) {
      a = nullValue(0);
    } else if (step === 4) {
      if (value1 && value2 && value3 && value4 && value5 && value6 && value7 && question_asked && question_answered) {
        a = false;
      }
    }
    return a;
  }


  return (<div>
    <div className="feedback-right-nav">
      <div className="right-side">
        <div className="user-name">{`Hey, ${candidateProfileData?.first_name ? candidateProfileData?.first_name : localStorage.getItem("user_name")}`}</div>
        <div className="How-good-was-the-Int TextSubheding3-14">
          How good was the Candidate?
        </div>
      </div>
      <div className='step-text'>STEP {step + 1}/{5}</div>
      <div>
        {step === 0 && <Swot swotData={swotData} setSwotData={setSwotData} />}
        {step === 1 && <Improvement improvementData={improvementData} setImprovementData={setImprovementData} />}
        {step === 2 && <Explanation setTSExplanation={setTSExplanation} setRAExplanation={setRAExplanation} setScoreExplanation={setScoreExplanation} setTFExplanation={setTFExplanation} setCSExplanation={setCSExplanation} setPSExplanation={setPSExplanation} setConfidenceExplanation={setConfidenceExplanation} />}
        {step === 3 && <SkillFillup stepArray={stepArray} setStepArray={setStepArray} />}
        {step === 4 && <Rating data={data} setValue1={setValue1} setValue2={setValue2} setValue3={setValue3} setValue4={setValue4} setValue5={setValue5} setValue6={setValue6} setValue7={setValue7} setQAsked={setQAsked} setQAnswered={setQAnswered} />}

      </div>

      <br />
      <br />
      <br />

      <div className="d-flex justify-content-between send-request-btn">
        <div className="">
          <ButtonComponent
            onClick={handleSubmit}
            disabled={buttonDisable()}
            className={`rounded-1 px-3 py-2 enable`}
            name={step === 4 ? "SUBMIT FEEDBACK" : "NEXT"}
            iconFront={<Icon.ArrowRight className="ficon ms-5" size={16} />}
          />

        </div>
      </div>
    </div>
  </div>);
};

export default FeedbackInterviewer;
