import React, { useState } from "react";
import * as Icon from "react-feather";
import { ButtonComponent } from "../../../components";
import FeedbackSlider from "../../../components/FeedbackSlider/FeedbackSlider";
import { useDispatch } from "react-redux";
import { submitSessionFeedbackAPI } from "../../../services/slices/sessionSlice";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const FeedbackStepForm = ({ data, question, id, getInterviewByIDData }) => {
  const [step, setStep] = useState(0);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const type = localStorage.getItem("user_type");
  const { candidateProfileData } = useSelector((state) => state.auth);

  const [value1, setValue1] = useState(1);
  const [value2, setValue2] = useState(1);
  const [value3, setValue3] = useState(1);
  const [value4, setValue4] = useState(1);
  const [value5, setValue5] = useState(1);

  const stepArray = [
    { "header": "Quality of questions asked" },
    { "header": data?.type === 'interview' ? "Interviewer's Soft Skills" : data?.type === 'mentor' ? "Mentor's soft Skills" : "Coach's soft Skills" },
    { "header": data?.type === 'interview' ? "Interviewer's technical Skills" : data?.type === 'mentor' ? "Mentor's technical Skills" : "Coach's technical Skills" },
    { "header": "Rate your overall experience of the interview" },
    { "header": "Overall feedback" },
  ]
  const isLastStep = step === stepArray.length - 1;

  console.log("------data?.type-----", data?.type);
  function handleSubmit() {
    if (isLastStep) {
      let payload = {};
      payload.user_type = type;
      if (data?.type === 'interview') {
        payload.activity = "interviewer";
        payload.feedback_receiver_id = getInterviewByIDData?.interviewer_id;
        payload.feedback_receiver_type = "interviewer";
      } else if (data?.type === 'mentor') {
        payload.activity = "mentor";
        payload.feedback_receiver_id = getInterviewByIDData?.mentor_id;
        payload.feedback_receiver_type = "mentor";
      } else if (data?.type === 'coach') {
        payload.activity = "coach";
        payload.feedback_receiver_id = getInterviewByIDData?.coach_id;
        payload.feedback_receiver_type = "coach";
      }
      payload.activity_details = {
        "id": id
      };
      payload.feedback = {
        "quality": value1,
        "soft_skills": value2,
        "technical_skills": value3,
        "expectations_met": value4,
        "optional": value5
      };
      dispatch(submitSessionFeedbackAPI({
        path: "/save_feedback_from_user", data: payload
      })).then((res) => {
        console.log("---sss-----", res);
        if (res.data.statusCode === 200) {
          if (data?.type === 'interview') {
            navigate("/interview/overview");
          } else if (data?.type === 'mentor') {
            navigate("/mentor/overview");
          } else if (data?.type === 'coach') {
            navigate("/coach/overview");
          }
        }
      })
    } else {
      setStep(step + 1);
    }
  }

  function handleBack() {
    setStep(step - 1);
  }

  return (<div>
    <div className="feedback-right-nav">
      <div>
        <div className="feedback-Sangeeta">{`Hey, ${candidateProfileData?.first_name ? candidateProfileData?.first_name : localStorage.getItem("user_name")}`}</div>
        <div className="How-good-was-the-Int TextSubheding3-14">
          {question}
        </div>
      </div>
      <div className='step-text'>STEP {step + 1}/5</div>
      <div className="feedback-slider-container-wrapper">
        {step === 0 && <div style={{ marginTop: "30px" }}>
          <FeedbackSlider setValue={setValue1} name={stepArray[step].header} defaultValue={value1} />
        </div>}
        {step === 1 && <div style={{ marginTop: "30px" }}>
          <FeedbackSlider setValue={setValue2} name={stepArray[step].header} defaultValue={value2} />
        </div>}
        {step === 2 && <div style={{ marginTop: "30px" }}>
          <FeedbackSlider setValue={setValue3} name={stepArray[step].header} defaultValue={value3} />
        </div>}
        {step === 3 && <div style={{ marginTop: "30px" }}>
          <FeedbackSlider setValue={setValue4} name={stepArray[step].header} defaultValue={value4} />
        </div>}
        {step === 4 && <div className="other-feedback-textarea">
          <textarea placeholder="Overall feedback" key="random1" name="displayName" className="other-feedback mt-2" onChange={(e) => setValue5(e.target.value)} />
        </div>}

      </div>

      <br />
      <br />
      <br />

      <div className="d-flex justify-content-between send-request-btn">
        <div className="">
          {step !== 0 && (
            <ButtonComponent
              className="me-4"
              name="BACK"
              onClick={handleBack}
              variant="outline-primary"
              iconBack={<Icon.ArrowLeft className="ficon me-2" size={16} />}
            />
          )}

          <ButtonComponent
            onClick={handleSubmit}
            disabled={isLastStep ? !value5 : false}
            type="submit"
            className={`rounded-1 px-3 py-2 enable`}
            name={isLastStep ? "SUBMIT FEEDBACK" : "NEXT"}
            iconFront={<Icon.ArrowRight className="ficon ms-5" size={16} />}
          />

        </div>
      </div>
    </div>
  </div>);
};

export default FeedbackStepForm;
