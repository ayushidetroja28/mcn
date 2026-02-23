import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import leftArrow from "../../assets/images/survey/left-arrow-blue.png";
import rightArrow from "../../assets/images/survey/right-arrow.png";
import {
  ButtonSecondary,
  ButtonSecondaryOutlined,
} from "../../components/Buttons/Buttons";
import { setCTC } from "../../services/slices/jobSlice";
import "../CEP/CEPCareerGoals/CEPCareerGoals.scss";
import "./recommendedJobs.css";

export default function JobCTC() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { current_ctc, expected_ctc } = useSelector((state) => state.job);
  const [current, setCurrent] = useState(current_ctc ? current_ctc : 200);
  const [expected, setExpected] = useState(expected_ctc ? expected_ctc : 200);

  const handleValueIput = (type, value) => {
    if (+value <= 10000000) {
      if (type === "current") {
        setCurrent(+value);
      } else {
        setExpected(+value);
      }
    }
  };

  return (
    <div className="job-ctc-container">
      <div className="recommended-jobs-container recommended-job-change-container">
        <div>
          <h1 className="text-tiny-semi-normal cep-career-goals-step-text">
            STEP 4/7
          </h1>
          <h1 className="header-1">Current and Expected CTC</h1>
          <div className="cep-career-goals-lower-container">
            <div className="">
              <h1 className="text-2a job-ctc-slider-text">Current CTC</h1>
              <div className="job-ctc-slider-container job-ctc-input-container">
                <span>₹</span>
                <input
                  type="number"
                  className="job-ctc-input"
                  value={current}
                  max={1000000}
                  min={0}
                  onChange={(e) =>
                    setCurrent((p) => {
                      if (+e.target.value <= 1000000) {
                        return e.target.value;
                      } else {
                        return p;
                      }
                    })
                  }
                />
              </div>
            </div>
            <div className="job-ctc-slider-container-2">
              <h1 className="text-2a job-ctc-slider-text">Expected CTC</h1>
              <div className="job-ctc-slider-container job-ctc-input-container">
                <span>₹</span>
                <input
                  type="number"
                  className="job-ctc-input"
                  value={expected}
                  max={1000000}
                  min={0}
                  onChange={(e) =>
                    setExpected((p) => {
                      if (+e.target.value <= 1000000) {
                        return e.target.value;
                      } else {
                        return p;
                      }
                    })
                  }
                />
              </div>
            </div>
          </div>
        </div>
        <div className="cep-career-goals-button-container">
          <div className="question-container-footer">
            <div className="question-next-button-container job-relocate-button-container">
              <ButtonSecondaryOutlined
                title="back"
                backgroundColor="blue-blue"
                backImage={leftArrow}
                onClick={() => navigate("/jobs_overview/notice_period")}
              />
              <ButtonSecondary
                title="next"
                backgroundColor="blue-blue"
                frontImage={rightArrow}
                onClick={() => {
                  dispatch(
                    setCTC({
                      current_ctc: current,
                      expected_ctc: expected,
                    })
                  );
                  navigate("/jobs_overview/reason_for_change");
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
