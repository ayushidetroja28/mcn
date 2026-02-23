import { useState } from "react";
import AnswerBlock from "../../components/AnswerBlock/AnswerBlock";
import rightArrow from "../../assets/images/survey/right-arrow.png";
import "../CEP/CEPCareerGoals/CEPCareerGoals.scss";
import {
  ButtonSecondary,
  ButtonSecondaryOutlined,
} from "../../components/Buttons/Buttons";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { postPersonalInfo } from "../../services/slices/personalInfoSlice";
import leftArrow from "../../assets/images/survey/left-arrow-blue.png";
import "./recommendedJobs.css";
import { setRelocate } from "../../services/slices/jobSlice";

export default function JobRelocate() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { ready_to_relocate } = useSelector((state) => state.job);

  useEffect(() => {
    dispatch(postPersonalInfo());
  }, []);

  const [options, setOptions] = useState(["Yes", "No"]);
  const [selectedOption, setSelectedOption] = useState(null);

  useEffect(() => {
    if (ready_to_relocate !== "") {
      setSelectedOption(ready_to_relocate ? 0 : 1);
    }
  }, [ready_to_relocate]);

  return (
    <div className="job-relocate-container">
      <div className="recommended-jobs-container recommended-job-change-container">
        <div>
          <h1 className="text-tiny-semi-normal cep-career-goals-step-text">
            STEP 2/7
          </h1>
          <h1 className="header-1">Ready to relocate?</h1>
          <div className="cep-career-goals-lower-container">
            <h1 className="text-2a cep-career-goal-question">
              Choose your answer
            </h1>
            <div className="cep-choose-short-term-goal-option-container">
              {options?.map((option, index) => {
                return (
                  <AnswerBlock
                    key={index}
                    index={index}
                    option={option}
                    onClick={(index) => setSelectedOption(index)}
                    selected={selectedOption === index}
                  />
                );
              })}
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
                onClick={() => navigate("/jobs_overview/job_change")}
              />
              <ButtonSecondary
                title="next"
                disabled={selectedOption === null ? true : false}
                backgroundColor="blue-blue"
                frontImage={rightArrow}
                onClick={() => {
                  dispatch(setRelocate(selectedOption ? false : true)).then(
                    () => {
                      navigate("/jobs_overview/notice_period");
                    }
                  );
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
